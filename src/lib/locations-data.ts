export interface CityData {
  name: string;
  lat: number;
  lng: number;
}

export interface LocationData {
  slug: string;
  name: string;
  state: string;
  region: string;
  description: string;
  highlights: string[];
  content: string[];
  isPrimary: boolean;
  lat: number;
  lng: number;
  cities: CityData[];
}

export const locations: LocationData[] = [
  {
    slug: "mesquite",
    name: "Mesquite",
    state: "TX",
    region: "Dallas County",
    isPrimary: true,
    lat: 32.7668,
    lng: -96.5992,
    description:
      "Oro Valley Painting delivers premium interior and exterior painting services in Mesquite with reliable scheduling and detail-focused crews.",
    highlights: [
      "Interior and exterior painting specialists",
      "Drywall, carpentry, and fence repair",
      "Pressure washing and prep services",
      "Fast estimates with clear communication",
    ],
    content: [
      "From family homes to investment properties, Oro Valley Painting helps Mesquite clients protect and refresh their spaces with premium coatings and preparation methods.",
      "Every project starts with an on-site evaluation, clear scope, and workmanship standards designed for long-term durability and curb appeal.",
      "We proudly serve neighborhoods in and around Mesquite and nearby North Texas communities within our operating radius.",
    ],
    cities: [
      { name: "Dallas", lat: 32.7767, lng: -96.797 },
      { name: "Fort Worth", lat: 32.7555, lng: -97.3308 },
      { name: "Richardson", lat: 32.9483, lng: -96.7299 },
      { name: "Allen", lat: 33.1032, lng: -96.6706 },
      { name: "Frisco", lat: 33.1507, lng: -96.8236 },
      { name: "McKinney", lat: 33.1972, lng: -96.6398 },
      { name: "Melissa", lat: 33.2859, lng: -96.5725 },
      { name: "Greenville", lat: 33.1384, lng: -96.1108 },
    ],
  },
  {
    slug: "dallas",
    name: "Dallas",
    state: "TX",
    region: "Dallas County",
    isPrimary: false,
    lat: 32.7767,
    lng: -96.797,
    description: "Professional painting, drywall, and repair services for homes and businesses across Dallas.",
    highlights: ["Premium interior finishes", "Exterior weather-ready coatings", "Fast response and clean crews", "Free estimate consultations"],
    content: [
      "Oro Valley Painting serves Dallas clients with high-end results built around prep quality and long-lasting products.",
      "We support both residential and light commercial projects with flexible scheduling from Monday through Saturday.",
    ],
    cities: [],
  },
  {
    slug: "fort-worth",
    name: "Fort Worth",
    state: "TX",
    region: "Tarrant County",
    isPrimary: false,
    lat: 32.7555,
    lng: -97.3308,
    description: "Trusted painting and restoration work tailored for Fort Worth properties.",
    highlights: ["Interior and exterior painting", "Fence painting and repair", "Wood and drywall restoration", "Pressure washing prep"],
    content: [
      "In Fort Worth, we provide structured project management, transparent estimates, and premium workmanship.",
      "Our team focuses on clean execution, clear communication, and reliable completion timelines.",
    ],
    cities: [],
  },
  {
    slug: "frisco",
    name: "Frisco",
    state: "TX",
    region: "Collin County",
    isPrimary: false,
    lat: 33.1507,
    lng: -96.8236,
    description: "Luxury-level painting services for modern homes in Frisco.",
    highlights: ["Designer-quality finishes", "Detailed prep and masking", "Color consistency", "Premium product options"],
    content: [
      "Frisco homeowners trust Oro Valley Painting for refined finishes and careful craftsmanship.",
      "We align materials and techniques with each surface for long-term appearance and protection.",
    ],
    cities: [],
  },
  {
    slug: "richardson",
    name: "Richardson",
    state: "TX",
    region: "Dallas County",
    isPrimary: false,
    lat: 32.9483,
    lng: -96.7299,
    description: "Comprehensive painting and surface repair services in Richardson.",
    highlights: ["Drywall repair and textures", "Trim and carpentry fixes", "Exterior repainting", "Project walkthrough quality checks"],
    content: [
      "We help Richardson properties maintain value and appearance through top-tier prep and application standards.",
      "Every job includes a final review to ensure each surface meets our quality expectations.",
    ],
    cities: [],
  },
  {
    slug: "allen",
    name: "Allen",
    state: "TX",
    region: "Collin County",
    isPrimary: false,
    lat: 33.1032,
    lng: -96.6706,
    description: "Reliable painting and repair work for Allen homeowners and property managers.",
    highlights: ["Interior refresh projects", "Fence restoration", "Exterior repaint systems", "Consistent communication"],
    content: [
      "In Allen, we deliver clean and efficient painting workflows that minimize disruption and maximize finish quality.",
      "Our teams are trained for consistent detailing and respectful project-site care.",
    ],
    cities: [],
  },
  {
    slug: "mckinney",
    name: "McKinney",
    state: "TX",
    region: "Collin County",
    isPrimary: false,
    lat: 33.1972,
    lng: -96.6398,
    description: "High-quality interior and exterior painting services in McKinney.",
    highlights: ["Premium coatings", "Detail-focused execution", "Surface repair expertise", "Mon-Sat availability"],
    content: [
      "Oro Valley Painting supports McKinney properties with complete prep-to-finish painting and restoration.",
      "Our process is designed for long-term durability and visual consistency across all project scopes.",
    ],
    cities: [],
  },
];
