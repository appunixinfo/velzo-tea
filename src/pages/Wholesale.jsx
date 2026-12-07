import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Sparkles, Building2 } from "lucide-react";
import { WHOLESALE_GARDENS, WHOLESALE_PRODUCTS, GRADE_DETAILS } from "../data/wholesaleCatalog";
import WholesaleEnquiryModal from "../components/WholesaleEnquiryModal";


const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "918951782307";
const ALL_GRADES = ["All", ...Object.keys(GRADE_DETAILS)];

export default function Wholesale() {
    const [selectedGarden, setSelectedGarden] = useState("all");
    const [selectedGrade, setSelectedGrade] = useState("All");
    const [enquiryItem, setEnquiryItem] = useState(null);


    const filteredProducts = WHOLESALE_PRODUCTS.filter((item) => {
        const matchGarden = selectedGarden === "all" || item.gardenId === selectedGarden;
        const matchGrade = selectedGrade === "All" || item.grade === selectedGrade;
        return matchGarden && matchGrade;
    });

    const activeGardenObj = WHOLESALE_GARDENS.find((g) => g.id === selectedGarden);

    // const getEnquiryUrl = (item) => {
    //     const msg = encodeURIComponent(
    //         `Hello Velzo Wholesale Team, I would like to request wholesale pricing and samples for:\n\n• Garden: ${item.gardenName}\n• Grade: ${item.grade} (${item.subtitle})\n• Estimated Quantity (kg/bags): `
    //     );
    //     return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    // };

    return (
        <div className="pt-28 pb-24 max-w-7xl mx-auto px-6 min-h-screen">
            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#123C2B]/60 text-[#F3D688] text-xs tracking-[0.22em] uppercase mb-4">
                    <Building2 className="w-3.5 h-3.5" />
                    B2B & Bulk Trade
                </div>
                <h1 className="font-serif text-4xl md:text-5xl text-[#FAF7F0] mb-3">
                    Wholesale Estate Catalogue
                </h1>
                <p className="text-sm md:text-base text-[#FAF7F0]/70 max-w-2xl mx-auto">
                    12 Months Direct Estate Supply — Consistent Taste Year-Round. Select a garden or grade
                    below to send a wholesale enquiry for bulk rates and samples.
                </p>
            </div>

            {/* Garden Filter Pills */}
            <div className="mb-6">
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] text-center mb-3">
                    Filter by Garden
                </p>
                <div className="flex flex-wrap justify-center gap-2.5">
                    <button
                        onClick={() => setSelectedGarden("all")}
                        className={`px-5 py-2 rounded-full text-xs tracking-widest uppercase transition-all cursor-pointer ${selectedGarden === "all"
                            ? "bg-[#D4AF37] text-[#071A13] font-bold shadow-lg shadow-[#D4AF37]/25"
                            : "border border-[#D4AF37]/30 text-[#FAF7F0]/80 hover:border-[#D4AF37]"
                            }`}
                    >
                        All Gardens ({WHOLESALE_GARDENS.length})
                    </button>
                    {WHOLESALE_GARDENS.map((garden) => (
                        <button
                            key={garden.id}
                            onClick={() => setSelectedGarden(garden.id)}
                            className={`px-5 py-2 rounded-full text-xs tracking-widest uppercase transition-all cursor-pointer ${selectedGarden === garden.id
                                ? "bg-[#D4AF37] text-[#071A13] font-bold shadow-lg shadow-[#D4AF37]/25"
                                : "border border-[#D4AF37]/30 text-[#FAF7F0]/80 hover:border-[#D4AF37]"
                                }`}
                        >
                            {garden.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grade Filter Pills */}
            <div className="mb-12">
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37]/80 text-center mb-3">
                    Filter by Grade
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                    {ALL_GRADES.map((grade) => (
                        <button
                            key={grade}
                            onClick={() => setSelectedGrade(grade)}
                            className={`px-4 py-1.5 rounded-full text-[11px] tracking-wider uppercase transition-all cursor-pointer ${selectedGrade === grade
                                ? "bg-[#123C2B] border border-[#D4AF37] text-[#F3D688] font-semibold"
                                : "bg-[#0B241B]/60 border border-[#D4AF37]/20 text-[#FAF7F0]/70 hover:border-[#D4AF37]/50"
                                }`}
                        >
                            {grade}
                        </button>
                    ))}
                </div>
            </div>

            {/* Selected Garden Banner */}
            {activeGardenObj && (
                <div className="mb-10 p-6 rounded-2xl bg-[#0B241B]/80 border border-[#D4AF37]/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <span className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37]">
                            {activeGardenObj.tier}
                        </span>
                        <h2 className="font-serif text-2xl text-[#F3D688]">{activeGardenObj.name} Estate</h2>
                        <p className="text-sm text-[#FAF7F0]/75 mt-1">{activeGardenObj.summary}</p>
                    </div>
                    <span className="text-xs tracking-widest uppercase text-[#F3D688]/80 whitespace-nowrap">
                        {activeGardenObj.grades.length} Grades Available
                    </span>
                </div>
            )}

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
                <p className="text-center text-[#FAF7F0]/60 py-16">
                    No grades match this filter. Try selecting "All" grades.
                </p>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: Math.min(i * 0.03, 0.3) }}
                            className="group rounded-2xl overflow-hidden bg-[#0D2B20]/70 border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all flex flex-col"
                        >
                            <div className="relative h-52 overflow-hidden bg-[#071A13]">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#071A13]/85 border border-[#D4AF37]/40 text-[10px] tracking-widest uppercase text-[#F3D688]">
                                    {item.gardenName}
                                </span>
                                {item.isFeaturedRetail && (
                                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D4AF37] text-[#071A13] text-[10px] font-bold tracking-wider uppercase">
                                        <Sparkles className="w-3 h-3" /> Our Retail Bestseller
                                    </span>
                                )}
                            </div>

                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex justify-between items-start gap-2 mb-1">
                                    <h3 className="font-serif text-xl text-[#F3D688]">{item.grade}</h3>
                                    <span className="text-[11px] uppercase tracking-wider text-[#FAF7F0]/50">
                                        {item.tier}
                                    </span>
                                </div>
                                <p className="text-xs text-[#D4AF37]/80 uppercase tracking-wider mb-3">
                                    {item.subtitle}
                                </p>
                                <p className="text-sm text-[#FAF7F0]/70 leading-relaxed mb-6 flex-1">
                                    {item.description}
                                </p>

                                <div className="pt-4 border-t border-[#D4AF37]/15 flex items-center justify-between gap-3">
                                    <span className="text-xs uppercase tracking-widest text-[#FAF7F0]/60">
                                        Price on Enquiry
                                    </span>
                                    <button
                                        onClick={() => setEnquiryItem(item)}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D688] text-[#071A13] text-xs font-bold tracking-wider uppercase hover:opacity-95 transition-opacity cursor-pointer"
                                    >
                                        <MessageCircle className="w-4 h-4" /> Send Enquiry
                                    </button>

                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            <WholesaleEnquiryModal
                item={enquiryItem}
                onClose={() => setEnquiryItem(null)}
            />

        </div>
    );
}
