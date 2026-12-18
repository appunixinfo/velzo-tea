import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, ShieldCheck, Sparkles } from "lucide-react";

const COLLECTIONS = [
  { title: "Estate Tea", category: "Tea", subtitle: "BOPL, BPS, BOP, BOPSM, Fannings & Dust", img: "https://pub-55fabb18e49c478184f58021f0a54bf4.r2.dev/products/bopl.png" },
  { title: "Soluble Coffee", category: "Coffee", subtitle: "Chikmagalur 100% Pure & Chicory Blends", img: "https://pub-55fabb18e49c478184f58021f0a54bf4.r2.dev/products/coffee-100.png" },
  { title: "Instant Premixes", category: "Premixes", subtitle: "Royal Masala Chai & Velvet Cappuccino", img: "https://pub-55fabb18e49c478184f58021f0a54bf4.r2.dev/products/bopsm.png" },
  { title: "Signature Flavours", category: "Flavours", subtitle: "Saffron Elaichi & Roasted Hazelnut", img: "https://pub-55fabb18e49c478184f58021f0a54bf4.r2.dev/products/coffee-80-20.png" },
];

export default function Home() {
  return (
    <div className="pt-8">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] md-h-[80vh] flex items-center overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(212,175,55,0.16),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(18,60,43,0.65),transparent_60%)]" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#123C2B]/60 text-[#F3D688] text-xs tracking-[0.22em] uppercase mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Crafted for Connoisseurs
            </div>

            <h1 className="font-serif text-5xl md:text-6xl leading-[1.08] tracking-wide mb-6">
              The Royal Art of <br />
              <span className="gold-gradient-text">Velzo Tea & Coffee</span>
            </h1>

            <p className="text-[#FAF7F0]/75 text-lg max-w-xl leading-relaxed mb-10">
              From bold Assam CTC broken grades to rich Chikmagalur agglomerated coffee,
              every harvest is precision-graded for unmatched aroma, colour, and strength.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/products?category=Tea"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D688] text-[#071A13] font-semibold tracking-widest uppercase text-xs hover:shadow-[0_0_30px_rgba(212,175,55,0.45)] transition-all"
              >
                Explore Tea Collection <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products?category=Coffee"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-[#D4AF37]/50 text-[#F3D688] font-semibold tracking-widest uppercase text-xs hover:bg-[#123C2B] transition-all"
              >
                Discover Coffee
              </Link>
            </div>
          </motion.div>

          {/* Animated Velzo Emblem Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative p-4 rounded-full border border-[#D4AF37]/30 bg-[#123C2B]/40 shadow-[0_0_90px_rgba(212,175,55,0.22)]"
            >
              <img
                src="https://pub-55fabb18e49c478184f58021f0a54bf4.r2.dev/products/velzo-logo.png"
                alt="Velzo Royal Emblem"
                className="w-72 h-72 md:w-96 md:h-96 rounded-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* COLLECTIONS GRID */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-3">Curated Portfolio</p>
          <h2 className="font-serif text-3xl md:text-5xl text-[#FAF7F0]">Signature Collections</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS.map((col, idx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link
                to={`/products?category=${col.category}`}
                className="group block relative h-80 rounded-2xl overflow-hidden border border-[#D4AF37]/25 bg-[#0D2B20]"
              >
                <img
                  src={col.img}
                  alt={col.title}
                  className="w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A13] via-[#071A13]/40 to-transparent" />
                <div className="absolute bottom-6 inset-x-6">
                  <h3 className="font-serif text-2xl text-[#F3D688] mb-1">{col.title}</h3>
                  <p className="text-xs text-[#FAF7F0]/75">{col.subtitle}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* LUXURY TRUST BAR */}
      <section className="border-y border-[#D4AF37]/20 bg-[#0B241B]/60 py-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-2">
            <Award className="w-6 h-6 text-[#D4AF37]" />
            <h4 className="font-serif text-lg text-[#F3D688]">Precision Graded</h4>
            <p className="text-xs text-[#FAF7F0]/65">Exact leaf & granule consistency across every lot.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#D4AF37]" />
            <h4 className="font-serif text-lg text-[#F3D688]">Direct Origin</h4>
            <p className="text-xs text-[#FAF7F0]/65">Sourced from premier Assam & Chikmagalur estates.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
            <h4 className="font-serif text-lg text-[#F3D688]">Secure Razorpay Checkout</h4>
            <p className="text-xs text-[#FAF7F0]/65">Instant UPI, Cards & Netbanking with live order tracking.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
