import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, CheckCircle2, Lock } from "lucide-react";
import { createRazorpayOrder, submitOrderToSheet, RAZORPAY_KEY_ID } from "../services/api";

export default function CartCheckoutDrawer({ isOpen, onClose, cart, onRemove, onClearCart }) {
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "", address: "" });
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmedOrderId, setConfirmedOrderId] = useState(null);

  const total = cart.reduce((sum, item) => sum + Number(item.price) * item.qty, 0);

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

      // 2. Create a real Razorpay order on the backend
      const rzpOrder = await createRazorpayOrder(total);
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
        name: "Velzo Estate Reserve", // Change to "Velzo" if you prefer the shorter brand name
        description: `Order for ${cart.length} item(s)`,
        image: `${window.location.origin}/velzo-logo.png`,
        order_id: orderId,
        prefill: {
          name: customer.name.trim(),
          email: customer.email.trim(),
          contact: customer.phone.replace(/\D/g, ""),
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
              <button onClick={onClose} className="p-2 text-[#FAF7F0]/70 hover:text-[#F3D688] cursor-pointer">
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
                    cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 p-3 rounded-xl bg-[#071A13]/70 border border-[#D4AF37]/15"
                      >
                        <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                        <div className="flex-1">
                          <h4 className="font-serif text-sm text-[#F3D688]">{item.name}</h4>
                          <p className="text-xs text-[#FAF7F0]/60">
                            ₹{item.price} × {item.qty}
                          </p>
                        </div>
                        <button onClick={() => onRemove(item.id)} className="text-red-400/80 hover:text-red-300 cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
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
                      <span className="text-sm text-[#FAF7F0]/70">Total Payable</span>
                      <span className="font-serif text-2xl text-[#F3D688]">₹{total}</span>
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
