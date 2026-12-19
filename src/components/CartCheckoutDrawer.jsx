import { useState,useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, CheckCircle2, Lock, Plus, Minus } from "lucide-react";
import { createRazorpayOrder, submitOrderToSheet, RAZORPAY_KEY_ID } from "../services/api";

function formatIndianPhone(rawPhone) {
  const digits = String(rawPhone || "").replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `+91${digits.slice(1)}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  return digits ? `+${digits}` : "";
}

export default function CartCheckoutDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  onClearCart,
  user,
}) {
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "", address: "" });
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmedOrderId, setConfirmedOrderId] = useState(null);

  const total = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0);
  const totalItems = cart.reduce((sum, item) => sum + Number(item.qty), 0);

  const handleRazorpayPayment = async (e) => {
    e.preventDefault();
    if (!cart.length || processing) return;

    setErrorMsg("");
    setProcessing(true);

    try {
      // 1. Guard checks before calling the backend
      if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_ID.startsWith("rzp_")) {
        throw new Error(`Invalid or missing Razorpay Key ID (got: ${String(RAZORPAY_KEY_ID)}).`);
      }

      if (typeof window.Razorpay !== "function") {
        throw new Error("Razorpay checkout.js failed to load. Check index.html or disable ad blockers.");
      }

      if (!Number.isFinite(total) || total < 1) {
        throw new Error("Order total must be at least ₹1.");
      }

      const trimmedName = customer.name.trim();
      const trimmedEmail = customer.email.trim();
      const trimmedAddress = customer.address.trim();
      const formattedPhone = formatIndianPhone(customer.phone);
      const orderDescription = `Order for ${totalItems} item(s)`;
      const itemsSummary = cart
        .map((item) => `${item.name} x${item.qty}`)
        .join(", ")
        .slice(0, 256);

      // 2. Create a real Razorpay order on the backend
      const rzpOrder = await createRazorpayOrder(total, {
        customer: {
          name: trimmedName,
          email: trimmedEmail,
          contact: formattedPhone,
          address: trimmedAddress,
        },
        description: orderDescription,
        itemsSummary,
      });

      const orderId = rzpOrder?.id || rzpOrder?.order_id;

      if (!orderId || !String(orderId).startsWith("order_")) {
        console.error("Invalid order payload from createRazorpayOrder:", rzpOrder);
        throw new Error(
          rzpOrder?.error || "Backend did not return a valid Razorpay order_id (starts with order_)."
        );
      }

      const amountInPaise =
        Number.isFinite(Number(rzpOrder?.amount)) && Number(rzpOrder.amount) > 0
          ? Number(rzpOrder.amount)
          : Math.round(total * 100);

      const options = {
        key: RAZORPAY_KEY_ID,
        amount: amountInPaise,
        currency: rzpOrder?.currency || "INR",
        name: "Velzo Brews & Blends",
        description: orderDescription,
        image: "https://velzo-tea.vercel.app/velzo-logo.png",
        order_id: orderId,
        ...(rzpOrder?.customer_id ? { customer_id: rzpOrder.customer_id } : {}),
        prefill: {
          name: trimmedName,
          email: trimmedEmail,
          contact: formattedPhone,
        },
        notes: {
          description: orderDescription.slice(0, 256),
          items: itemsSummary,
          customer_name: trimmedName.slice(0, 256),
          customer_email: trimmedEmail.slice(0, 256),
          customer_phone: formattedPhone,
          shipping_address: trimmedAddress.slice(0, 256),
        },
        theme: { color: "#123C2B" },
        modal: {
          ondismiss: () => setProcessing(false),
        },
        handler: async (response) => {
          try {
            // 3. Payment succeeded -> Log order (and pass order_id + signature for verification)
            const saved = await submitOrderToSheet({
              customer,
              items: cart,
              totalAmount: total,
              paymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              signature: response.razorpay_signature,
            });
            setConfirmedOrderId(saved?.orderId || response.razorpay_payment_id);
          } catch (sheetErr) {
            // Payment already succeeded on Razorpay—still show the payment ID to the customer
            console.error("Order logging failed after payment:", sheetErr);
            setConfirmedOrderId(response.razorpay_payment_id);
          } finally {
            onClearCart();
            setProcessing(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (resp) => {
        console.error("Razorpay payment failed:", resp.error);
        setErrorMsg(resp.error?.description || "Payment failed. Please try again.");
        setProcessing(false);
      });
      rzp.open();
    } catch (err) {
      console.error("Razorpay initiation error:", err);
      setErrorMsg(err?.message || "Unable to initiate payment.");
      setProcessing(false);
    }
  };

  useEffect(() => {
  if (!user) return;
  setCustomer((prev) => ({
    ...prev,
    name: prev.name || user.name || "",
    phone: prev.phone || user.mobile || "",
  }));
}, [user]);


  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0B241B] border-l border-[#D4AF37]/30 z-50 flex flex-col p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/20">
              <h2 className="font-serif text-2xl text-[#F3D688]">Your Velzo Bag</h2>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-[#FAF7F0]/70 hover:text-[#F3D688] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {confirmedOrderId ? (
              <div className="my-auto text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-[#D4AF37] mx-auto mb-4" />
                <h3 className="font-serif text-2xl text-[#F3D688] mb-2">Order Confirmed</h3>
                <p className="text-sm text-[#FAF7F0]/75 mb-4">
                  Thank you for choosing Velzo. Your Order ID is:
                </p>
                <div className="inline-block px-4 py-2 rounded-lg bg-[#071A13] border border-[#D4AF37]/40 font-mono text-[#F3D688]">
                  {confirmedOrderId}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrderId(null);
                    setErrorMsg("");
                    onClose();
                  }}
                  className="block mx-auto mt-8 px-6 py-2.5 rounded-full bg-[#D4AF37] text-[#071A13] text-xs font-bold uppercase tracking-widest cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 py-4 space-y-4">
                  {cart.length === 0 ? (
                    <p className="text-center text-[#FAF7F0]/50 py-12 text-sm">
                      Your luxury bag is empty.
                    </p>
                  ) : (
                    cart.map((item) => {
                      const qty = Number(item.qty) || 1;
                      const unitPrice = Number(item.price) || 0;
                      const lineTotal = unitPrice * qty;

                      return (
                        <div
                          key={item.id}
                          className="flex items-start gap-3.5 p-3 rounded-xl bg-[#071A13]/70 border border-[#D4AF37]/15"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-lg object-cover shrink-0"
                          />

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h4 className="font-serif text-sm leading-snug text-[#F3D688]">
                                  {item.name}
                                </h4>
                                <p className="text-xs text-[#FAF7F0]/60 mt-0.5">
                                  ₹{unitPrice.toLocaleString("en-IN")} each
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemove(item.id)}
                                disabled={processing}
                                aria-label={`Remove ${item.name}`}
                                className="p-1 text-red-400/80 hover:text-red-300 cursor-pointer shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="flex items-center justify-between mt-3">
                              {/* + / - Quantity Stepper */}
                              <div className="inline-flex items-center rounded-full bg-[#0B241B] border border-[#D4AF37]/30 overflow-hidden">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty?.(item.id, qty - 1)}
                                  disabled={processing || qty <= 1}
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="p-1.5 text-[#F3D688] hover:bg-[#D4AF37]/15 transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="min-w-[28px] text-center text-xs font-semibold text-[#FAF7F0] tabular-nums select-none">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty?.(item.id, qty + 1)}
                                  disabled={processing}
                                  aria-label={`Increase quantity of ${item.name}`}
                                  className="p-1.5 text-[#F3D688] hover:bg-[#D4AF37]/15 transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              {/* Item Subtotal */}
                              <span className="font-serif text-sm text-[#F3D688] tabular-nums">
                                ₹{lineTotal.toLocaleString("en-IN")}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {cart.length > 0 && (
                  <form onSubmit={handleRazorpayPayment} className="pt-4 border-t border-[#D4AF37]/20 space-y-3">
                    <input
                      required
                      placeholder="Full Name"
                      value={customer.name}
                      onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#071A13] border border-[#D4AF37]/25 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        required
                        type="email"
                        placeholder="Email"
                        value={customer.email}
                        onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-[#071A13] border border-[#D4AF37]/25 text-sm focus:outline-none focus:border-[#D4AF37]"
                      />
                      <input
                        required
                        type="tel"
                        placeholder="Phone"
                        value={customer.phone}
                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-[#071A13] border border-[#D4AF37]/25 text-sm focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <textarea
                      required
                      rows={2}
                      placeholder="Shipping Address & Pincode"
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#071A13] border border-[#D4AF37]/25 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />

                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-[#FAF7F0]/70">
                        Total Payable{" "}
                        <span className="text-xs text-[#FAF7F0]/50">
                          ({totalItems} {totalItems === 1 ? "item" : "items"})
                        </span>
                      </span>
                      <span className="font-serif text-2xl text-[#F3D688] tabular-nums">
                        ₹{total.toLocaleString("en-IN")}
                      </span>
                    </div>

                    {errorMsg && (
                      <p className="text-xs text-red-300 bg-red-950/50 border border-red-400/30 rounded-lg px-3 py-2">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={processing}
                      className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D688] text-[#071A13] font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover:opacity-95 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <Lock className="w-4 h-4" />
                      {processing ? "Opening Razorpay..." : "Pay Securely with Razorpay"}
                    </button>
                  </form>
                )}
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
