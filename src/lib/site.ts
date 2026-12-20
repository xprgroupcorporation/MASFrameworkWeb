/** Public address of the site. Set NEXT_PUBLIC_SITE_URL when a custom domain is connected. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://masframework.xprgroupcorporation.workers.dev").replace(/\/$/, "");

export const SITE_NAME = "MAS Framework";
export const TITLE = "MAS Framework | Modular Architecture Standard for Roblox";
export const DESCRIPTION =
  "A free starter kit for Roblox games. Saving, spawning and networking are built in, so you start on the fun part. By XPR Studio.";
export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "MAS Framework, Modular Architecture Standard for Roblox" };

/** Structured data for search engines. Brand rule: always "XPR Group Corporation", never "XPR Group" alone. */
export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "MAS Framework",
  alternateName: "Modular Architecture Standard",
  description: DESCRIPTION,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Roblox Studio",
  softwareVersion: "2.1.0",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  codeRepository: "https://github.com/xprgroupcorporation/MASFramework",
  sameAs: ["https://github.com/xprgroupcorporation/MASFramework"],
  author: { "@type": "Organization", name: "XPR Studio", url: "https://xpr.xprgroupcorporation.workers.dev" },
  publisher: {
    "@type": "Organization",
    name: "XPR Group Corporation",
    url: "https://xpr.xprgroupcorporation.workers.dev",
    sameAs: [
      "https://github.com/xprgroupcorporation",
      "https://discord.gg/YqbkxwRKgW",
      "https://www.roblox.com/communities/462498361/XPR-Studio-New",
      "https://www.youtube.com/@XPR_Studio",
      "https://www.instagram.com/__.xprstudio/",
    ],
  },
};
