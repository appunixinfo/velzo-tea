import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ShoppingBag, Sparkles, Coffee, Leaf, Flame } from "lucide-react";

const PRODUCT_CATEGORIES = [
  { name: "Tea", desc: "Assam CTC Broken, Fannings & Dust", icon: Leaf },
  { name: "Coffee", desc: "Chikmagalur Soluble & Chicory Blends", icon: Coffee },
  { name: "Premixes", desc: "Instant Royal Chai & Café Premixes", icon: Flame },
  { name: "Flavours", desc: "Saffron Elaichi & Artisanal Infusions", icon: Sparkles },
];

export default function Navbar({ cartCount, onOpenCart }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#071A13]/85 backdrop-blur-xl border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Velzo Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="velzo-logo.png"
            alt="Velzo Logo"
            className="w-12 h-12 rounded-full object-cover ring-1 ring-[#D4AF37]/60 group-hover:scale-105 transition-transform"
          />
          <div>
            <span className="font-serif text-2xl tracking-[0.18em] gold-gradient-text font-bold block leading-none">
              VELZO
            </span>
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#F3D688]/70">
              Estate Reserve
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-10 text-sm tracking-widest uppercase">
          <Link to="/" className="text-[#FAF7F0]/80 hover:text-[#F3D688] transition-colors">
            Home
          </Link>

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              onClick={() => setDropdownOpen((o) => !o)}
              className="flex items-center gap-1.5 text-[#FAF7F0]/80 hover:text-[#F3D688] transition-colors py-2 cursor-pointer"
            >
              <span>Products</span>
              <ChevronDown
                className={`w-4 h-4 text-[#D4AF37] transition-transform duration-300 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-80"
                >
                  <div className="bg-[#0B241B]/95 backdrop-blur-2xl border border-[#D4AF37]/30 rounded-2xl p-3 shadow-2xl shadow-black/60">
                    {PRODUCT_CATEGORIES.map(({ name, desc, icon: Icon }) => (
                      <button
                        key={name}
                        onClick={() => {
                          setDropdownOpen(false);
                          navigate(`/products?category=${encodeURIComponent(name)}`);
                        }}
                        className="w-full text-left flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#123C2B]/80 transition-colors group cursor-pointer"
                      >
                        <div className="p-2 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#071A13] transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-serif text-sm text-[#F3D688] tracking-wider">
                            {name}
                          </div>
                          <div className="text-[11px] normal-case tracking-normal text-[#FAF7F0]/60">
                            {desc}
                          </div>
                        </div>
                      </button>
                    ))}
                    <div className="border-t border-[#D4AF37]/20 mt-2 pt-2">
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          navigate("/products");
                        }}
                        className="w-full text-center text-xs tracking-widest text-[#D4AF37] hover:text-[#F3D688] py-1.5 cursor-pointer"
                      >
                        VIEW ALL COLLECTIONS →
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/products?category=Tea" className="text-[#FAF7F0]/80 hover:text-[#F3D688] transition-colors">
            Wholesale
          </Link>
        </nav>

        {/* Cart Button */}
        <button
          onClick={onOpenCart}
          className="relative flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#D4AF37]/40 bg-[#123C2B]/50 hover:bg-[#D4AF37] hover:text-[#071A13] text-[#F3D688] transition-all duration-300 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="text-xs font-semibold tracking-widest uppercase">Bag</span>
          {cartCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-[#071A13] text-[11px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
