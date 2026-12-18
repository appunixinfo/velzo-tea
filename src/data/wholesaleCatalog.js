export const GRADE_DETAILS = {
  DUST: {
    fullName: "Fine Tea Dust",
    description: "Ultra-fine tea particles engineered for instant colour, rapid infusion, and strong cup strength.",
    image: "https://pub-55fabb18e49c478184f58021f0a54bf4.r2.dev/products/dust-wholesale.png",
  },
  PD: {
    fullName: "Pekoe Dust",
    description: "Fine dust grade processed for quick-releasing colour and a rich, robust brew.",
    image: "https://pub-55fabb18e49c478184f58021f0a54bf4.r2.dev/products/pd-wholesale.png",
  },
  OF: {
    fullName: "Orange Fannings",
    description: "Smaller particle grade delivering fast infusion, bright colour, and strong liquor—ideal for catering and retail packs.",
    image: "https://pub-55fabb18e49c478184f58021f0a54bf4.r2.dev/products/of-wholesale.png",
  },
  BP: {
    fullName: "Broken Pekoe",
    description: "Classic granular CTC grade suited for everyday chai, packet blends, and bulk wholesale supply.",
    image: "https://pub-55fabb18e49c478184f58021f0a54bf4.r2.dev/products/bp-wholesale.png",
  },
  BOPSM: {
    fullName: "Broken Orange Pekoe Smaller",
    description: "Smaller broken granules crafted for rich body, deep colour, and standout strength in milk tea.",
    image: "https://pub-55fabb18e49c478184f58021f0a54bf4.r2.dev/products/bopsm-wholesale.png",
  },
  // MIX: {
  //   fullName: "Estate Blend Mix",
  //   description: "Balanced multi-grade estate blend formulated for consistent taste, body, and cup colour.",
  //   image: "/products/bop-wholesale.png",
  // },
  // "Aromatic Premium Mix": {
  //   fullName: "Aromatic Premium Estate Mix",
  //   description: "Select aromatic estate blend crafted for heightened fragrance, rich liquor, and premium retail positioning.",
  //   image: "/products/bopl-wholesale.png",
  // },
};

export const WHOLESALE_GARDENS = [
  {
    id: "nathbari",
    name: "Nathbari",
    tier: "Velzo Signature Estate",
    summary: "Consistent year-round estate tea with balanced aroma and bold liquor. Home of our signature OF grade.",
    // grades: ["DUST", "PD", "OF", "BP", "BOPSM"],
    grades: ["DUST", "PD", "OF", "BP", "BOPSM"],
  },
  // {
  //   id: "sundarnagar",
  //   name: "Sundarnagar",
  //   tier: "Value Estate",
  //   summary: "Dependable everyday estate tea offering steady taste and colour across all 12 months.",
  //   grades: ["MIX"],
  // },
  {
    id: "chay-depot",
    name: "Chay Depot",
    tier: "Value Estate",
    summary: "High-turnover catering and tea-service grades built for fast infusion and strong colour.",
    // grades: ["OF"],
    grades: ["OF"],
  },
  {
    id: "tamanna-guri",
    name: "Tamanna Guri",
    tier: "Classic Estate",
    summary: "Full-spectrum CTC garden delivering clean, crisp cup character across dust, fannings, and broken grades.",
    // grades: ["DUST", "PD", "OF", "BP", "BOPSM"],
    grades: ["DUST", "PD", "OF", "BP", "BOPSM"],
  },
  {
    id: "vishwasbari",
    name: "Vishwasbari",
    tier: "Classic Estate",
    summary: "Rich-liquoring garden suited for regional packet blenders and high-strength milk tea markets.",
    // grades: ["DUST", "PD", "OF", "BP", "BOPSM"],
    grades: ["DUST", "PD", "OF", "BP", "BOPSM"],
  },
  {
    id: "pk-dekhobari",
    name: "PK Dekhobari",
    tier: "Select Estate",
    summary: "Refined estate grades crafted for deeper cup colour, fuller mouthfeel, and aromatic finish.",
    // grades: ["PD", "OF", "BP", "BOPSM"],
    grades: ["PD", "OF", "BP", "BOPSM"],
  },
  {
    id: "51-no",
    name: "51 No.",
    tier: "Select Estate",
    summary: "Distinctive garden selection prized by blenders for consistency, strength, and smooth finish.",
    // grades: ["PD", "OF", "BP", "BOPSM"],
    grades: ["PD", "OF", "BP", "BOPSM"],
  },
  {
    id: "jhakaas",
    name: "Jhakaas",
    tier: "Premium Estate",
    summary: "Bold, punchy estate grades designed for vibrant colour and robust everyday chai.",
    grades: ["PD", "OF", "BP", "BOPSM"],
  },
  {
    id: "malaawjaan",
    name: "Malaawjaan",
    tier: "Premium Estate",
    summary: "Rich, malty upper-tier estate tea offering strong liquor and lingering aroma.",
    grades: ["PD", "OF", "BP", "BOPSM"],
  },
  {
    id: "chita-gold",
    name: "Chita Gold",
    tier: "Gold Reserve",
    summary: "High-strength golden-liquor grades tailored for premium retail packs and discerning buyers.",
    grades: ["PD", "OF", "BP", "BOPSM"],
  },
  {
    id: "shoolinbari",
    name: "Shoolinbari",
    tier: "Grand Reserve",
    summary: "Top-tier estate offering unmatched brightness, full body, and signature aroma year-round.",
    grades: ["PD", "OF", "BP", "BOPSM"],
  },
];

// Flattened catalogue matching your Products page card structure (no prices)
export const WHOLESALE_PRODUCTS = WHOLESALE_GARDENS.flatMap((garden) =>
  garden.grades.map((grade) => {
    const meta = GRADE_DETAILS[grade] || {
      fullName: grade,
      description: "Direct estate tea grade available for bulk and wholesale supply.",
      image: `/products/${grade.toLowerCase()}-wholesale.png`,
    };

    return {
      id: `${garden.id}-${grade.toLowerCase().replace(/\s+/g, "-")}`,
      gardenId: garden.id,
      gardenName: garden.name,
      tier: garden.tier,
      grade,
      name: `${garden.name} — ${grade}`,
      subtitle: meta.fullName,
      description: meta.description,
      image: meta.image,
      isFeaturedRetail: garden.id === "nathbari" && grade === "OF",
    };
  })
);
