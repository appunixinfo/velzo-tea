import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, Loader2 } from "lucide-react";
import { submitWholesaleEnquiry } from "../services/api";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "919999999999";

const EXISTING_GRADES = [
  "OF (Orange Fannings)",
  "BP (Broken Pekoe)",
  "BOPSM (Broken Orange Pekoe Smaller)",
  "BOP (Broken Orange Pekoe)",
  "BOPL (Broken Orange Pekoe Larger)",
  "BPS (Broken Pekoe Souchong)",
  "PD (Pekoe Dust)",
  "DUST",
  "MIX / Custom Blend",
  "Other",
];

export default function WholesaleEnquiryModal({ item, onClose }) {
  const [form, setForm] = useState({
    name: "",
    businessName: "",
    phone: "",
    existingGrade: "OF (Orange Fannings)",
    existingPrice: "",
    requirement: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (item) {
      setForm((prev) => ({ ...prev, notes: "" }));
    }
  }, [item]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!item) return;
    setSubmitting(true);

    const payload = {
      ...form,
      requestedGarden: item.gardenName,
      requestedGrade: `${item.grade} (${item.subtitle})`,
    };

    try {
      // 1. Log lead to Google Sheets (non-blocking if sheet tab isn't ready yet)
      await submitWholesaleEnquiry(payload).catch((err) =>
        console.warn("Sheet logging skipped:", err)
      );

      // 2. Open WhatsApp with complete structured details
      const message = encodeURIComponent(
        `Hello Velzo Wholesale Team,\n\n` +
          `*Enquiry For:* ${item.gardenName} — ${item.grade} (${item.subtitle})\n` +
          `*Name:* ${form.name}${form.businessName ? ` (${form.businessName})` : ""}\n` +
          `*Phone:* ${form.phone}\n\n` +
          `*Current / Existing Tea Details:*\n` +
          `• Existing Grade: ${form.existingGrade}\n` +
          `• Current Price Paid: ₹${form.existingPrice}/kg\n` +
          `• Requirement: ${form.requirement}\n` +
          (form.notes ? `• Notes: ${form.notes}\n` : "") +
          `\nPlease share your best wholesale rate and sample availability.`
      );

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {item && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-lg rounded-2xl bg-[#0B241B] border border-[#D4AF37]/40 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
              {/* Header */}
              <div className="flex items-start justify-between p-6 border-b border-[#D4AF37]/20">
                <div>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37] mb-1">
                    Wholesale Enquiry
                  </p>
                  <h2 className="font-serif text-2xl text-[#F3D688]">
                    {item.gardenName} — {item.grade}
                  </h2>
                  <p className="text-xs text-[#FAF7F0]/60 mt-0.5">{item.subtitle}</p>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close modal"
                  className="p-2 text-[#FAF7F0]/70 hover:text-[#F3D688] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto no-scrollbar">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#F3D688]/80 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      required
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#F3D688]/80 mb-1.5">
                      Business / Shop Name
                    </label>
                    <input
                      placeholder="Company or Trading Name"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#F3D688]/80 mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="e.g. 9876543210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {/* Existing Grade & Current Price */}
                <div className="p-4 rounded-xl bg-[#071A13]/70 border border-[#D4AF37]/20 space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]">
                    Your Current Tea Benchmark
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#FAF7F0]/75 mb-1.5">
                        Existing Tea Grade *
                      </label>
                      <select
                        required
                        value={form.existingGrade}
                        onChange={(e) => setForm({ ...form, existingGrade: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B241B] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D4AF37]"
                      >
                        {EXISTING_GRADES.map((g) => (
                          <option key={g} value={g} className="bg-[#0B241B]">
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#FAF7F0]/75 mb-1.5">
                        Current Price (₹ / kg) *
                      </label>
                      <input
                        required
                        type="number"
                        min="1"
                        placeholder="e.g. 240"
                        value={form.existingPrice}
                        onChange={(e) => setForm({ ...form, existingPrice: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B241B] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>
                </div>

                {/* Requirement */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#F3D688]/80 mb-1.5">
                    Requirement / Quantity *
                  </label>
                  <input
                    required
                    placeholder="e.g. 100 kg/month or 5 bags trial order"
                    value={form.requirement}
                    onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#F3D688]/80 mb-1.5">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="City/delivery location, sample request, packaging preference..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D688] text-[#071A13] font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover:opacity-95 transition cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Sending Enquiry...
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4" /> Submit & Send on WhatsApp
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
