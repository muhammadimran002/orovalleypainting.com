import type { Config, Context } from "https://edge.netlify.com";

const DOMAIN = "https://orovalleypainting.com";
const BRAND = "Oro Valley Painting";
const OG_IMAGE = "/ORO.png";
const PHONE = "(469) 585-9780";

interface SEOData {
  title: string;
  description: string;
}

function getSEOData(path: string): SEOData {
  const p = path.replace(/\/$/, "") || "/";

  const staticRoutes: Record<string, SEOData> = {
    "/": {
      title: `Mesquite Painting Services | ${BRAND}`,
      description: `Premium interior and exterior painting in Mesquite with drywall repair, carpentry, fence work, and pressure washing. Call ${PHONE} for a free estimate.`,
    },
    "/about": {
      title: `About Our Painting Team | ${BRAND}`,
      description: `Learn how Oro Valley Painting delivers detail-focused craftsmanship, premium finishes, and dependable service across Mesquite and North Texas.`,
    },
    "/services": {
      title: `Interior Exterior Painting | ${BRAND}`,
      description: `Explore interior painting, exterior painting, drywall repair, carpentry repair, fence painting, and pressure washing from Oro Valley Painting.`,
    },
    "/locations": {
      title: `Service Areas in North Texas | ${BRAND}`,
      description: `Oro Valley Painting serves Mesquite, Dallas, Fort Worth, Frisco, Richardson, Allen, McKinney, Melissa, and nearby communities.`,
    },
    "/gallery": {
      title: `Painting Project Gallery | ${BRAND}`,
      description: `View recent painting and repair photos and videos from Oro Valley Painting projects completed across Mesquite and surrounding areas.`,
    },
    "/blog": {
      title: `Painting Tips and Blog | ${BRAND}`,
      description: `Read practical painting and maintenance tips from Oro Valley Painting to protect and improve your home's interior and exterior finishes.`,
    },
  };

  if (staticRoutes[p]) return staticRoutes[p];

  const serviceMap: Record<string, SEOData> = {
    "interior-painting": { title: `Interior Painting Experts | ${BRAND}`, description: `Professional interior painting in Mesquite with clean prep, detailed finishes, and long-lasting coatings from Oro Valley Painting.` },
    "exterior-painting": { title: `Exterior Painting Services | ${BRAND}`, description: `Protect and refresh your property with premium exterior painting designed for North Texas weather and durability.` },
    "wood-repair-exterior": { title: `Exterior Wood Repair Service | ${BRAND}`, description: `Repair damaged exterior wood before painting to improve durability, curb appeal, and long-term coating performance.` },
    "drywall-repair": { title: `Drywall Repair Specialists | ${BRAND}`, description: `Restore cracks, holes, and damaged sheetrock with professional drywall repair and paint-ready finishing in Mesquite.` },
    "drywall-textures": { title: `Drywall Texture Matching | ${BRAND}`, description: `Get seamless drywall texture matching and custom finishes that blend repairs and improve final paint results.` },
    "carpentry-repair": { title: `Carpentry Repair Services | ${BRAND}`, description: `Interior and exterior carpentry repair for trim, framing details, and paint-ready surfaces throughout North Texas.` },
    "fence-painting-repair": { title: `Fence Painting and Repair | ${BRAND}`, description: `Fence repair, staining, and painting services that improve appearance and extend outdoor wood protection.` },
    "pressure-washing": { title: `Pressure Washing Service | ${BRAND}`, description: `Deep-clean exterior surfaces before painting with professional pressure washing from Oro Valley Painting.` },
  };

  const serviceMatch = p.match(/^\/services\/(.+)$/);
  if (serviceMatch && serviceMap[serviceMatch[1]]) return serviceMap[serviceMatch[1]];

  const locationMap: Record<string, SEOData> = {
    "mesquite": { title: `Mesquite Painting Company | ${BRAND}`, description: `Oro Valley Painting provides premium interior and exterior painting services in Mesquite with free estimates.` },
    "dallas": { title: `Dallas Painting Services | ${BRAND}`, description: `Trusted painting and repair services for Dallas homes and properties by Oro Valley Painting.` },
    "fort-worth": { title: `Fort Worth Painting Pros | ${BRAND}`, description: `Premium painting, drywall, and fence repair services in Fort Worth from Oro Valley Painting.` },
    "frisco": { title: `Frisco Home Painting Experts | ${BRAND}`, description: `Luxury-level painting services in Frisco with premium prep, clean execution, and long-lasting finish quality.` },
    "richardson": { title: `Richardson Painters Near You | ${BRAND}`, description: `Professional interior and exterior painting services in Richardson, including drywall and carpentry repairs.` },
    "allen": { title: `Allen Painting Services | ${BRAND}`, description: `Reliable painting and restoration solutions in Allen for interiors, exteriors, fences, and more.` },
    "mckinney": { title: `McKinney Painting Company | ${BRAND}`, description: `High-quality painting and repair services in McKinney with clear quotes and detail-focused workmanship.` },
  };

  const locationMatch = p.match(/^\/locations\/(.+)$/);
  if (locationMatch && locationMap[locationMatch[1]]) return locationMap[locationMatch[1]];

  const blogMap: Record<string, SEOData> = {
    "how-to-choose-interior-paint-finish": { title: `Choose Interior Paint Finish | ${BRAND}`, description: `Learn how to pick the best interior paint finish by room type, durability needs, and lighting conditions.` },
    "best-time-for-exterior-painting-texas": { title: `Best Exterior Painting Season | ${BRAND}`, description: `Discover the best time for exterior painting in Texas based on weather, humidity, and coating performance.` },
    "drywall-repair-before-painting": { title: `Drywall Prep Before Painting | ${BRAND}`, description: `Understand why drywall repair and texture matching are essential for smooth, premium paint results.` },
  };

  const blogMatch = p.match(/^\/blog\/(.+)$/);
  if (blogMatch && blogMap[blogMatch[1]]) return blogMap[blogMatch[1]];

  return {
    title: `North Texas Painting Experts | ${BRAND}`,
    description: `Oro Valley Painting delivers premium painting and repair services across Mesquite and nearby North Texas communities.`,
  };
}

export default async function handler(req: Request, context: Context) {
  const url = new URL(req.url);
  const response = await context.next();
  const contentType = response.headers.get("content-type") || "";

  if (!contentType.includes("text/html")) return response;

  const seo = getSEOData(url.pathname);
  const origin = url.origin;
  const ogImage = `${origin}${OG_IMAGE}`;
  const canonicalUrl = `${DOMAIN}${url.pathname.replace(/\/$/, "") || "/"}`;

  const metaTags = `
    <title>${seo.title}</title>
    <meta name="description" content="${seo.description}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${seo.title}" />
    <meta property="og:description" content="${seo.description}" />
    <meta property="og:image" content="${ogImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${seo.title}" />
    <meta name="twitter:description" content="${seo.description}" />
    <meta name="twitter:image" content="${ogImage}" />
  `;

  let html = await response.text();
  html = html.replace(/<title>.*?<\/title>/g, "");
  html = html.replace(/<meta\s+name="description"[^>]*>/g, "");
  html = html.replace(/<meta\s+property="og:[^"]*"[^>]*>/g, "");
  html = html.replace(/<meta\s+name="twitter:[^"]*"[^>]*>/g, "");
  html = html.replace(/<link\s+rel="canonical"[^>]*>/g, "");
  html = html.replace("</head>", `${metaTags}\n</head>`);

  return new Response(html, { status: response.status, headers: response.headers });
}

export const config = { path: "/*" };