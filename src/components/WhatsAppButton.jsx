import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "918951782307";

export default function WhatsAppButton() {
  const defaultMessage = encodeURIComponent(
    "Hello Velzo Team! I would like to enquire about your tea/coffee products."
  );

  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${defaultMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 px-4 py-3 rounded-full bg-[#0B241B]/95 backdrop-blur-md border border-[#D4AF37]/60 text-[#F3D688] shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:bg-[#D4AF37] hover:text-[#071A13] transition-colors duration-300"
    >
      <span className="relative flex items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-30 animate-ping" />
        <MessageCircle className="w-5 h-5 relative" />
      </span>

      <div className="hidden sm:block text-left leading-tight pr-1">
        <span className="block text-[11px] font-bold tracking-widest uppercase">
          WhatsApp Order
        </span>
        <span className="block text-[10px] opacity-75 group-hover:opacity-90">
          EN · मराठी · ಕನ್ನಡ · हिंदी
        </span>
      </div>
    </motion.a>
  );
}
