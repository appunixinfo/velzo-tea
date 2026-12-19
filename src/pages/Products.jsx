import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { fetchProductsFromAPI } from "../services/api";
import { Plus, Loader2, MessageCircle } from "lucide-react";
import PremixOrderForm from "../components/PremixOrderForm";

// const TABS = ["All", "Tea", "Herbal Tea", "Coffee", "Premixes", "Flavours"];
const TABS = ["All", "Tea", "Herbal Tea", "Coffee", "Premixes"];
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "918951782307";

const getProductWhatsAppUrl = (product) => {
  const msg = encodeURIComponent(
    `Hello Velzo Team, I'm interested in *${product.name}* (${product.subtitle} - ${product.weight}, ₹${product.price}). Please share details.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
};

export default function Products({ onAddToCart, user, onAuthSuccess, onLogout }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";
  const activeTab =
    TABS.find((tab) => tab.toLowerCase() === activeCategory.toLowerCase()) ||
    activeCategory;
  const isPremixesTab = activeTab.toLowerCase() === "premixes";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchProductsFromAPI()
      .then((data) => {
        if (active) setProducts(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
        if (active) setProducts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered =
    activeTab === "All"
      ? products
      : products.filter(
        (p) => p.category?.toLowerCase() === activeTab.toLowerCase()
      );

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-6 min-h-screen">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl md:text-5xl text-[#FAF7F0]">
          {activeTab === "All"
            ? "All Luxury Collections"
            : `${activeTab} Collection`}
        </h1>
      </div>

      {/* Category Filter Tabs */}
      <div
        className={`flex flex-wrap justify-center gap-3 ${isPremixesTab ? "mb-6" : "mb-14"
          }`}
      >
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setSearchParams(tab === "All" ? {} : { category: tab })}
            className={`px-6 py-2.5 rounded-full text-xs tracking-widest uppercase transition-all cursor-pointer ${activeTab === tab
                ? "bg-[#D4AF37] text-[#071A13] font-bold shadow-lg shadow-[#D4AF37]/25"
                : "border border-[#D4AF37]/30 text-[#FAF7F0]/80 hover:border-[#D4AF37]"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {isPremixesTab ? (
        <PremixOrderForm
          embedded
          user={user}
          onAuthSuccess={onAuthSuccess}
          onLogout={onLogout}
        />
      ) : loading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center text-sm text-[#FAF7F0]/60 py-16">
          No products found in this category yet.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group rounded-2xl overflow-hidden bg-[#0D2B20]/70 border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-[#071A13]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#071A13]/85 border border-[#D4AF37]/40 text-[10px] tracking-widest uppercase text-[#F3D688]">
                  {product.grade}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h3 className="font-serif text-xl text-[#F3D688]">
                    {product.name}
                  </h3>
                  <span className="text-xs text-[#FAF7F0]/50">
                    {product.weight}
                  </span>
                </div>
                <p className="text-xs text-[#D4AF37]/80 uppercase tracking-wider mb-3">
                  {product.subtitle}
                </p>
                <p className="text-sm text-[#FAF7F0]/70 leading-relaxed mb-6 flex-1">
                  {product.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-[#D4AF37]/15">
                  <span className="font-serif text-2xl text-[#FAF7F0]">
                    ₹{product.price}
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={getProductWhatsAppUrl(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Enquire on WhatsApp"
                      className="p-2.5 rounded-full border border-[#D4AF37]/40 text-[#F3D688] hover:bg-[#123C2B] hover:border-[#D4AF37] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4AF37] text-[#071A13] text-xs font-bold tracking-wider uppercase hover:bg-[#F3D688] transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
