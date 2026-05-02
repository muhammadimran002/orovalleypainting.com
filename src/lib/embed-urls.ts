import { businessData } from "@/lib/business-data";

/**
 * Appends primary/button color hints to LeadConnector / reputation embed URLs.
 * If buttons stay blue, set the same hex in the dashboards:
 * Form: Style → Primary Color → enable “Map Primary color to Button color”.
 * Review widget: Reputation → Widgets → Appearance → Custom → Button.
 */
export function embedUrlWithButtonColor(url: string): string {
  const hex = businessData.embedButtonColorHex.replace(/^#/, "");
  if (!hex) return url;
  try {
    const u = new URL(url);
    if (!u.searchParams.has("primaryColor")) u.searchParams.set("primaryColor", hex);
    if (!u.searchParams.has("buttonColor")) u.searchParams.set("buttonColor", hex);
    return u.toString();
  } catch {
    const joiner = url.includes("?") ? "&" : "?";
    return `${url}${joiner}primaryColor=${encodeURIComponent(hex)}&buttonColor=${encodeURIComponent(hex)}`;
  }
}
