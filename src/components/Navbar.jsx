import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ShoppingBag,
  Sparkles,
  Coffee,
  Leaf,
  Flame,
  Menu,
  X,
  User,
} from "lucide-react";

const PRODUCT_CATEGORIES = [
  { name: "Tea", desc: "Assam CTC Broken, Fannings & Dust", icon: Leaf },
  { name: "Coffee", desc: "Chikmagalur Soluble & Chicory Blends", icon: Coffee },
  { name: "Premixes", desc: "Instant Royal Chai & Café Premixes", icon: Flame },
  // { name: "Flavours", desc: "Saffron Elaichi & Artisanal Infusions", icon: Sparkles },
  { name: "Herbal Tea", desc: "Ayurvedic Green Tea & Botanical Infusions", icon: Leaf },
];

export default function Navbar({ cartCount, onOpenCart, user }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const navigate = useNavigate();

  const handleMobileNavigate = (path) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#071A13]/90 backdrop-blur-xl border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Velzo Logo */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 group"
        >
          <img
            src="/velzo-logo.png"
            alt="Velzo Logo"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover ring-1 ring-[#D4AF37]/60 group-hover:scale-105 transition-transform"
          />
          <div>
            <span className="font-serif text-xl sm:text-2xl tracking-[0.18em] gold-gradient-text font-bold block leading-none">
              VELZO
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-[#F3D688]/70">
              Brews & Blends
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-sm tracking-widest uppercase">
          <Link to="/" className="text-[#FAF7F0]/80 hover:text-[#F3D688] transition-colors">
            Home
          </Link>

          {/* Desktop Products Dropdown */}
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
                className={`w-4 h-4 text-[#D4AF37] transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""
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

          <Link
            to="/wholesale"
            className="text-[#FAF7F0]/80 hover:text-[#F3D688] transition-colors"
          >
            Wholesale
          </Link>

          <Link
            to="/business"
            className="text-[#FAF7F0]/80 hover:text-[#F3D688] transition-colors"
          >
            Business
          </Link>

          <Link
            to="/premix-order"
            className="text-xs tracking-widest uppercase text-[#FAF7F0]/90 hover:text-[#F3D688] transition-colors whitespace-nowrap"
          >
            Premix Order
          </Link>

          <Link
            to="/account"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#D4AF37]/45 text-xs tracking-widest uppercase text-[#F3D688] hover:bg-[#D4AF37] hover:text-[#071A13] transition-colors whitespace-nowrap"
          >
            <User className="w-3.5 h-3.5" />
            {user ? user.name.split(" ")[0] : "Login"}
          </Link>


        </nav>

        {/* Right Controls: Bag + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCart();
            }}
            className="relative flex items-center gap-2 px-3.5 sm:px-5 py-2.5 rounded-full border border-[#D4AF37]/40 bg-[#123C2B]/50 hover:bg-[#D4AF37] hover:text-[#071A13] text-[#F3D688] transition-all duration-300 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline text-xs font-semibold tracking-widest uppercase">
              Bag
            </span>
            {cartCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-[#071A13] text-[11px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2.5 rounded-full border border-[#D4AF37]/40 bg-[#123C2B]/50 text-[#F3D688] hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-[#0B241B]/98 backdrop-blur-2xl border-t border-[#D4AF37]/20"
          >
            <div className="px-5 py-5 space-y-2 max-h-[calc(100vh-5rem)] overflow-y-auto">
              <button
                onClick={() => handleMobileNavigate("/")}
                className="w-full text-left px-4 py-3 rounded-xl text-sm tracking-widest uppercase text-[#FAF7F0]/90 hover:bg-[#123C2B] hover:text-[#F3D688] transition-colors cursor-pointer"
              >
                Home
              </button>

              {/* Mobile Products Accordion */}
              <div className="rounded-xl border border-[#D4AF37]/20 bg-[#071A13]/50 overflow-hidden">
                <button
                  onClick={() => setMobileProductsOpen((o) => !o)}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm tracking-widest uppercase text-[#F3D688] cursor-pointer"
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#D4AF37] transition-transform duration-300 ${mobileProductsOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {mobileProductsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-2 pb-2 space-y-1 overflow-hidden"
                    >
                      {PRODUCT_CATEGORIES.map(({ name, desc, icon: Icon }) => (
                        <button
                          key={name}
                          onClick={() =>
                            handleMobileNavigate(`/products?category=${encodeURIComponent(name)}`)
                          }
                          className="w-full text-left flex items-center gap-3 p-2.5 rounded-lg hover:bg-[#123C2B]/80 transition-colors cursor-pointer"
                        >
                          <div className="p-2 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-serif text-sm text-[#F3D688]">{name}</div>
                            <div className="text-[11px] text-[#FAF7F0]/60">{desc}</div>
                          </div>
                        </button>
                      ))}

                      <button
                        onClick={() => handleMobileNavigate("/products")}
                        className="w-full text-center text-xs tracking-widest uppercase text-[#D4AF37] py-2.5 border-t border-[#D4AF37]/15 mt-1 cursor-pointer"
                      >
                        View All Collections →
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => handleMobileNavigate("/wholesale")}
                className="w-full text-left px-4 py-3 rounded-xl text-sm tracking-widest uppercase text-[#FAF7F0]/90 hover:bg-[#123C2B] hover:text-[#F3D688] transition-colors cursor-pointer"
              >
                Wholesale
              </button>

              <button
                onClick={() => handleMobileNavigate("/business")}
                className="w-full text-left px-4 py-3 rounded-xl text-sm tracking-widest uppercase text-[#FAF7F0]/90 hover:bg-[#123C2B] hover:text-[#F3D688] transition-colors cursor-pointer"
              >
                Business
              </button>


              <button
                type="button"
                onClick={() => handleMobileNavigate("/premix-order")}
                className="w-full text-left px-4 py-3 rounded-xl text-sm tracking-widest uppercase text-[#FAF7F0]/90 hover:bg-[#123C2B] hover:text-[#F3D688] transition-colors cursor-pointer"
              >
                Premix Order
              </button>

              <button
                type="button"
                onClick={() => handleMobileNavigate("/account")}
                className="w-full text-left px-4 py-3 rounded-xl text-sm tracking-widest uppercase text-[#F3D688] hover:bg-[#123C2B] transition-colors cursor-pointer flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                {user ? `My Orders (${user.name.split(" ")[0]})` : "Login / Register"}
              </button>


            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
