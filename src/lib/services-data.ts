export interface ServiceData {
  slug: string;
  title: string;
  subtitle: string;
  price: string;
  image: string;
  description: string;
  features: string[];
  process: { step: string; desc: string }[];
}

const serviceImages = [
  "/services/Interior%20Painting.jpg",
  "/services/Exterior%20Painting.jpg",
  "/services/Wood%20Repair%20%28Exterior%29.jpg",
  "/services/Drywall%20Repair.jpg",
  "/services/Drywall%20Textures.jpg",
  "/services/Carpentry%20Repair.jpg",
  "/services/Fence%20Painting%20%26%20Repair.jpg",
  "/services/Pressure%20Washing.jpg",
];

export const services: ServiceData[] = [
  {
    slug: "interior-painting",
    title: "Interior Painting",
    subtitle: "Luxury-grade interior finishes for homes",
    price: "Free Estimate",
    image: serviceImages[0],
    description:
      "Our interior painting service transforms walls, ceilings, trim, and accent areas with clean prep, precision cuts, and durable premium paint systems.",
    features: [
      "Detailed masking and floor protection",
      "Wall, ceiling, trim, and door painting",
      "Low-odor and family-safe paint options",
      "Color consultation guidance",
      "Final walkthrough and touch-up pass",
      "Clean, jobsite-respectful crews",
    ],
    process: [
      { step: "On-site consultation", desc: "We inspect surfaces, discuss color goals, and provide a clear estimate." },
      { step: "Surface preparation", desc: "We patch, sand, caulk, and prime to guarantee smooth, long-lasting results." },
      { step: "Precision painting", desc: "Our painters apply even coats with careful edge control and consistency." },
      { step: "Final quality check", desc: "We complete a full walkthrough and correct details before sign-off." },
    ],
  },
  {
    slug: "exterior-painting",
    title: "Exterior Painting",
    subtitle: "Weather-resistant curb appeal upgrades",
    price: "Free Estimate",
    image: serviceImages[1],
    description:
      "Protect and refresh your property with premium exterior painting engineered for Texas sun, rain, and temperature changes.",
    features: [
      "Full exterior prep and pressure cleaning",
      "Durable paints and UV-resistant products",
      "Stucco, siding, trim, and fascia coverage",
      "Crack sealing and caulking",
      "Professional masking and cleanup",
      "Warranty-backed workmanship",
    ],
    process: [
      { step: "Property assessment", desc: "We inspect coatings, damaged areas, and exposure zones." },
      { step: "Repairs and prep", desc: "We wash, scrape, sand, and prime before paint is applied." },
      { step: "Exterior application", desc: "We apply premium coats for rich color and durable adhesion." },
      { step: "Protection review", desc: "We verify full coverage and leave your exterior clean and protected." },
    ],
  },
  {
    slug: "wood-repair-exterior",
    title: "Wood Repair (Exterior)",
    subtitle: "Restore damaged wood before paint failure",
    price: "Free Estimate",
    image: serviceImages[2],
    description:
      "We repair exterior wood damage caused by moisture, sun, and age to stabilize your surfaces before repainting.",
    features: [
      "Rot and soft-wood replacement",
      "Trim and fascia repair",
      "Sealants and weatherproofing",
      "Paint-ready finishing",
      "Matching textures and profiles",
      "Integrated repair + paint workflow",
    ],
    process: [
      { step: "Damage mapping", desc: "We identify all weak, rotted, and cracked wood sections." },
      { step: "Repair execution", desc: "We replace or rebuild damaged areas with durable materials." },
      { step: "Surface finishing", desc: "We shape, sand, and prime for a seamless painted appearance." },
      { step: "Protection coat", desc: "We finish with coatings that help resist future moisture intrusion." },
    ],
  },
  {
    slug: "drywall-repair",
    title: "Drywall Repair",
    subtitle: "Flawless wall restoration before painting",
    price: "Free Estimate",
    image: serviceImages[3],
    description:
      "From minor holes to major sheetrock damage, we restore walls and ceilings for a smooth, paint-ready finish.",
    features: [
      "Crack and hole patching",
      "Joint and seam repairs",
      "Texture matching options",
      "Ceiling and corner repairs",
      "Dust-controlled sanding",
      "Ready-to-paint surfaces",
    ],
    process: [
      { step: "Evaluation", desc: "We inspect depth, spread, and cause of wall or ceiling damage." },
      { step: "Repair and tape", desc: "We patch, reinforce joints, and apply compound in clean layers." },
      { step: "Texture blending", desc: "We match texture profile when needed for invisible repairs." },
      { step: "Finish prep", desc: "We sand, clean, and prime to prepare for final paint." },
    ],
  },
  {
    slug: "drywall-textures",
    title: "Drywall Textures",
    subtitle: "Professional texture matching and finishing",
    price: "Free Estimate",
    image: serviceImages[4],
    description:
      "We apply and match drywall textures to blend repairs and elevate wall design with consistent finish quality.",
    features: ["Orange peel and knockdown", "Smooth wall finishing", "Texture blending", "Accent texture zones", "Spray and hand-applied techniques", "Paint-ready curing process"],
    process: [
      { step: "Texture planning", desc: "We identify the best texture style for your room and lighting." },
      { step: "Sample matching", desc: "We create a sample to match existing wall texture where required." },
      { step: "Application", desc: "We apply texture evenly across repaired or new surfaces." },
      { step: "Cure and prep", desc: "We complete drying and prep for final paint application." },
    ],
  },
  {
    slug: "carpentry-repair",
    title: "Carpentry Repair",
    subtitle: "Interior and exterior carpentry restoration",
    price: "Free Estimate",
    image: serviceImages[5],
    description:
      "Our carpentry repairs fix damaged trim, siding details, and interior framing elements to improve strength and finish quality.",
    features: ["Baseboard and trim repair", "Door and frame correction", "Exterior wood replacement", "Custom fit and alignment", "Paint-ready finishing", "Integrated repair estimates"],
    process: [
      { step: "Inspection", desc: "We identify structural and cosmetic carpentry issues." },
      { step: "Precision repair", desc: "We cut, replace, and reinforce damaged pieces." },
      { step: "Finish detailing", desc: "We caulk, sand, and prep for clean visual results." },
      { step: "Paint handoff", desc: "We coordinate with painting steps for seamless completion." },
    ],
  },
  {
    slug: "fence-painting-repair",
    title: "Fence Painting & Repair",
    subtitle: "Protective fence restoration and staining",
    price: "Free Estimate",
    image: serviceImages[6],
    description:
      "Bring your fence back to life with repairs, prep, and coatings that improve appearance and long-term durability.",
    features: ["Board and post repairs", "Fence cleaning and prep", "Paint and stain options", "UV and moisture protection", "Color consistency", "Clean perimeter finish"],
    process: [
      { step: "Fence condition check", desc: "We assess damaged boards, posts, and coating wear." },
      { step: "Repair and prep", desc: "We replace weak sections and clean all surfaces." },
      { step: "Coating application", desc: "We apply even coats for visual appeal and protection." },
      { step: "Final pass", desc: "We verify full coverage and leave the area clean." },
    ],
  },
  {
    slug: "pressure-washing",
    title: "Pressure Washing",
    subtitle: "Deep-clean exterior surfaces before finishing",
    price: "Free Estimate",
    image: serviceImages[7],
    description:
      "Our pressure washing service removes dirt, mildew, and buildup from driveways, siding, patios, and fences.",
    features: ["Driveway and sidewalk cleaning", "Exterior wall washing", "Fence and deck prep", "Low-pressure sensitive surface options", "Mold and grime removal", "Paint-prep ready results"],
    process: [
      { step: "Surface review", desc: "We select safe pressure levels by material type." },
      { step: "Pretreat and wash", desc: "We loosen buildup and deep-clean key areas." },
      { step: "Spot detailing", desc: "We target stubborn stains and corner sections." },
      { step: "Dry-down check", desc: "We inspect results and confirm readiness for next service." },
    ],
  },
];
