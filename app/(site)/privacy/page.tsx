import { EMAIL } from "../_kit/products";

export const metadata = {
  title: "Privacy policy",
  description: "How the SUMIMASEN website handles your information.",
};

// Plain statement of what this site does; no tracking script is loaded on it.
export default function Privacy() {
  return (
    <section className="section legal" id="privacy" aria-labelledby="privacy-h" style={{ "--h": 2 } as React.CSSProperties}>
      <div className="wrap grid">
        <div className="span-8 stack-5">
          <h1 id="privacy-h">Privacy policy</h1>
          <p className="t-lead">This website shows the SUMIMASEN condoms and how to reach PT Sumimasen Tetrajaya Indonesia. It sells nothing and has no shop, basket or customer account.</p>
          <h2>What we collect</h2>
          <p>The site has no forms. When you press a WhatsApp or email button, your own app opens and you decide what to send. Messages you send reach us through WhatsApp or email and are handled under those services&rsquo; own policies.</p>
          <h2>How we use your messages</h2>
          <p>We use what you send only to answer you, for example a product question or a distribution enquiry. We do not sell or share your messages.</p>
          <h2>Hosting and fonts</h2>
          <p>The site is hosted on Vercel, which keeps standard server logs. The typeface loads from Google Fonts, which receives your IP address when the page loads.</p>
          <h2>Links to other sites</h2>
          <p>Links to Instagram, TikTok, X, Shopee and Lazada open those services, which have their own privacy policies.</p>
          <h2>Contact</h2>
          <p>To ask about your information or have a message deleted, <a className="link" href={`mailto:${EMAIL}?subject=Privacy`}>email us</a>.</p>
          <p className="muted t-small">This website is for adults aged 18 and over. Last updated December 2026.</p>
        </div>
      </div>
    </section>
  );
}
