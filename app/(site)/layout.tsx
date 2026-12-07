import SiteNav from "./_kit/SiteNav";
import SiteFooter from "./_kit/SiteFooter";
import KitScripts from "./_kit/KitScripts";

/* type: product (a physical product, site-kind other)
   deal: hero product, nav nav-split, close close-type, footer footer-dark, rhythm dark-band,
         buttons block, mark: the client's neon logo, grounds none
   moments: word-highlight (#about), photo-chapters (#events)
   palette: the client's own (start.mjs brand): Midnight Black ground, Soft White ink,
            Electric Blue action, Neon Pink second accent; type: Hanken Grotesk */

// The kit stylesheets, in the order the kit needs; React hoists them into <head>.
const CSS = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/brand/site.css",
];

const HEAD_SCRIPT =
  "document.documentElement.classList.add('m-enter','mo-js');" +
  "setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&display=swap"
        precedence="kit"
      />
      {CSS.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="kit" />
      ))}
      <link rel="modulepreload" href="/assets/moments/moments.js" />
      <link rel="modulepreload" href="/assets/moments/lib.js" />
      <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      <link rel="modulepreload" href="/assets/moments/photo-chapters/moment.js" />
      {/* hero entrance and moment guards, before the first paint */}
      <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      <SiteNav />
      <main id="top">{children}</main>
      <SiteFooter />
      <KitScripts />
    </>
  );
}
