export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  cardImage: string;
  heroImage: string;
  images: string[];
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-choose-interior-paint-finish",
    title: "How to Choose the Right Interior Paint Finish",
    excerpt: "A practical guide to selecting flat, eggshell, satin, and semi-gloss finishes based on room use, durability, and cleaning needs.",
    date: "April 20, 2026",
    author: "Oro Valley Painting",
    cardImage: "/blogs/How%20to%20Choose%20the%20Right%20Interior%20Paint%20Finish.jpg",
    heroImage: "/blogs/How%20to%20Choose%20the%20Right%20Interior%20Paint%20Finish.jpg",
    images: ["/blogs/How%20to%20Choose%20the%20Right%20Interior%20Paint%20Finish.jpg"],
    content: [
      "Flat and matte finishes work well in low-traffic spaces like formal living rooms because they hide minor wall imperfections.",
      "Eggshell and satin are ideal for most family spaces because they balance softness with better washability.",
      "Semi-gloss is often best for trim, doors, and high-moisture zones where frequent cleaning is expected.",
      "Before selecting any sheen, test samples in natural daylight and evening lighting to verify color behavior.",
    ],
  },
  {
    slug: "best-time-for-exterior-painting-texas",
    title: "Best Time of Year for Exterior Painting in Texas",
    excerpt: "Learn when temperature, humidity, and sun exposure create the best conditions for long-lasting exterior paint performance.",
    date: "March 29, 2026",
    author: "Oro Valley Painting",
    cardImage: "/blogs/Best%20Time%20of%20Year%20for%20Exterior%20Painting%20in%20Texas.jpg",
    heroImage: "/blogs/Best%20Time%20of%20Year%20for%20Exterior%20Painting%20in%20Texas.jpg",
    images: ["/blogs/Best%20Time%20of%20Year%20for%20Exterior%20Painting%20in%20Texas.jpg"],
    content: [
      "Mild temperatures and lower humidity generally provide the most stable drying conditions for exterior coatings.",
      "In North Texas, spring and fall are often ideal windows for repainting homes and fences.",
      "Proper scheduling still depends on surface prep, shade exposure, and same-day weather changes.",
      "A professional crew can plan around local forecasts and use products matched to seasonal conditions.",
    ],
  },
  {
    slug: "drywall-repair-before-painting",
    title: "Why Drywall Repair Matters Before Painting",
    excerpt: "Understanding how proper patching, sanding, and texture matching can dramatically improve your final paint finish.",
    date: "February 14, 2026",
    author: "Oro Valley Painting",
    cardImage: "/blogs/Why%20Drywall%20Repair%20Matters%20Before%20Painting.jpg",
    heroImage: "/blogs/Why%20Drywall%20Repair%20Matters%20Before%20Painting.jpg",
    images: ["/blogs/Why%20Drywall%20Repair%20Matters%20Before%20Painting.jpg"],
    content: [
      "Paint cannot hide poor wall prep, and defects become more visible after fresh coats are applied.",
      "Professional drywall repair addresses cracks, holes, and uneven seams so the finish reads smooth under any light.",
      "Texture matching is essential when repairing isolated sections in existing walls.",
      "Investing in prep first helps paint last longer and keeps the overall result premium.",
    ],
  },
];
