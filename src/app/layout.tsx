import type { Metadata, Viewport } from "next";
import { Cinzel, Chakra_Petch } from "next/font/google";
import "./globals.css";
import { DESCRIPTION, OG_IMAGE, SITE_NAME, SITE_URL, TITLE, jsonLd } from "@/lib/site";

const display = Cinzel({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display", display: "swap" });
const body = Chakra_Petch({
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

export const viewport: Viewport = { themeColor: "#050407", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-ink font-body text-bone antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* A refresh starts at the top: no restored scroll, no leftover #section. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('js');history.scrollRestoration='manual';var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'){history.replaceState(history.state,'',location.pathname+location.search);scrollTo(0,0)}function r(){d.classList.add('fonts-ready')}function g(){requestAnimationFrame(function(){requestAnimationFrame(function(){document.fonts?document.fonts.ready.then(r):r()})})}document.readyState==='loading'?document.addEventListener('DOMContentLoaded',g):g()})()",
          }}
        />
        {/* Upright phones draw the page 640px wide and scale it down, as the XPR site does.
            html.phone (the `phone:` class prefix) goes with this. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var q=matchMedia('(orientation: portrait)');function f(){var p=q.matches&&Math.min(screen.width,screen.height)<640,c=p?'width=640':'width=device-width, initial-scale=1';document.documentElement.classList.toggle('phone',p);document.querySelectorAll('meta[name=viewport]').forEach(function(m){if(m.content!==c)m.content=c})}f();q.addEventListener('change',f);new MutationObserver(f).observe(document.head,{childList:true})})()",
          }}
        />
        {children}
      </body>
    </html>
  );
}
