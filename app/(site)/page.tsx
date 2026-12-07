import { PRODUCTS, FEATURES, PARTNERS, REVIEWS, waLink, EMAIL, SOCIALS } from "./_kit/products";

const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const [ultraThin, cool, dotted, delay, ultraSafe] = PRODUCTS;

function ProductTile({ p, ratio }: { p: (typeof PRODUCTS)[number]; ratio: string }) {
  return (
    <a className="tile product-tile" href={`/products/${p.slug}`} style={{ "--tile-ratio": ratio } as React.CSSProperties}>
      <div className="tile__media"><img src={p.close} alt={`${p.name} box front, close up`} loading="lazy" width="960" height="960" /></div>
      <div className="tile__head">
        <h3>{p.name} condoms</h3>
        <span className="tile__price">{p.thickness}</span>
      </div>
      <p className="tile__facts">{p.category} · 3 in a box</p>
      <p>{p.description}</p>
    </a>
  );
}

const FAQ = [
  {
    q: "How do I put a condom on?",
    a: "Check the date and the wrapper, open it with your fingers, not teeth, then pinch the tip and roll it all the way down the erect penis before any contact. After, hold the rim as you pull out, then bin it: a new one every time.",
  },
  {
    q: "Can I add lubricant to a condom?",
    a: "Only water- or silicone-based lubricant. Oil, lotion and petroleum jelly weaken latex and can make it break.",
  },
  {
    q: "How should I store condoms?",
    a: "Somewhere cool and dry, out of the sun; a wallet or a hot car wears them out. Check the expiry date first.",
  },
  {
    q: "Do condoms protect against HIV?",
    a: "Used correctly every time, latex condoms greatly lower the risk of pregnancy, HIV and many other infections. No method removes every risk, so get tested regularly.",
  },
];

const TOPICS = [
  { name: "General questions", text: "Anything about SUMIMASEN, or about using condoms safely." },
  { name: "Product questions", text: "Which of the five suits you, or a detail about one of them." },
  { name: "Distribution and resellers", text: "Stock SUMIMASEN in your shop. Minimum order quantities are agreed over WhatsApp." },
];

export default function Home() {
  return (
    <>
      {/* HERO (product): the neon logo, the brand line, the five boxes in one row */}
      <section className="hero hero--product hero--neon" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text hero__in">
            <div className="hero__head">
              <div>
                <img className="logo-neon logo-neon--hero" src="/brand/logo-neon.png" alt="SUMIMASEN すみません" width="960" height="277" fetchPriority="high" />
                <h1 id="hero-h">Protection, with personality.</h1>
                <p className="hero__lead">Meet SUMIMASEN. A fresh take on everyday protection: five latex condoms, from 0.03 mm Ultra Thin to 0.08 mm Ultra Safe.</p>
              </div>
              <div className="btn-row">
                <a className="btn btn--primary" href="#products">Explore our products{arrow}</a>
                <a className="btn btn--secondary" href="#contact">Become a distributor</a>
              </div>
            </div>
            <ul className="hero__stage hero-packs" aria-label="The five SUMIMASEN condoms">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <a href={`/products/${p.slug}`} aria-label={p.name}>
                    <img src={p.img} alt={p.alt} width="1200" height="1200" fetchPriority="high" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PRODUCTS: two wide tiles for the extremes, three for the sensations */}
      <section className="section g2" id="products" aria-labelledby="products-h" style={{ "--hm": 2 } as React.CSSProperties}>
        <div className="wrap">
          <div className="group">
            <div className="section-head section-head--split">
              <div>
                <h2 id="products-h">Five latex condoms. <span className="muted">Three in every box, from 0.03 mm to 0.08 mm.</span></h2>
              </div>
            </div>
            <div className="grid products-row">
              <div className="span-6"><ProductTile p={ultraThin} ratio="16 / 10" /></div>
              <div className="span-6"><ProductTile p={ultraSafe} ratio="16 / 10" /></div>
            </div>
          </div>
          <div className="grid products-row">
            <div className="span-4"><ProductTile p={cool} ratio="1 / 1" /></div>
            <div className="span-4"><ProductTile p={dotted} ratio="1 / 1" /></div>
            <div className="span-4"><ProductTile p={delay} ratio="1 / 1" /></div>
          </div>
        </div>
      </section>

      {/* REVIEWS: real five-star buyer reviews, shown as the screenshots they are */}
      <section className="section" id="reviews" aria-labelledby="reviews-h" style={{ "--hm": 2 } as React.CSSProperties}>
        <div className="wrap">
          <div className="section-head">
            <h2 id="reviews-h">What buyers say about SUMIMASEN</h2>
            <p>Five-star reviews from people who bought our condoms online, in their own words.</p>
          </div>
          <ul className="grid review-grid">
            {REVIEWS.map((r) => (
              <li className="span-4 review" key={r.src}>
                <img src={r.src} alt={r.alt} width={r.w} height={r.h} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABOUT: the name as a type moment, then Mas Sumi and the company beside him */}
      <section className="section about" id="about" data-moment="word-highlight" aria-labelledby="about-h">
        <div className="wrap">
          <p className="t-label">About us · すみません</p>
          <h2 id="about-h" className="mo-wh__text">Sumimasen is Japanese for &ldquo;excuse me&rdquo;. We named our condoms after <strong>asking first</strong>, because consent belongs in every choice two people make together.</h2>
          <div className="grid grid--top about__row">
            <div className="span-6 stack-4">
              <h3>Meet Mas Sumi, our guide to safer sex</h3>
              <p>Mas Sumi is a young Japanese character shaped like a condom, growing up in a positive way. With him we talk about sexual health in a friendly, fun voice, so a new generation stops treating contraception as taboo.</p>
              <p>PT Sumimasen Tetrajaya Indonesia imports and distributes condoms from Jakarta. Our mission: condoms that work, feel comfortable and stay affordable. The blue and pink of the brand stand for him and her; the neon comes from Shibuya at night.</p>
              <p className="hashtags"><span>#BeSafeOrBeSorry</span> <span>#ResponsiblePlayer</span></p>
            </div>
            <div className="span-6 start-7 mascot about__mascot">
              <img src="/brand/mascot-hi.png" alt="Mas Sumi, a blue condom-shaped character in a hood, waving hello" width="497" height="900" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* WHY: the one light band, the marks printed on every box, beside the box side that carries them */}
      <section className="section ground-inverse why" id="why" aria-labelledby="why-h">
        <div className="wrap grid grid--top">
          <div className="span-6 stack-5">
            <div className="section-head">
              <h2 id="why-h">Why SUMIMASEN condoms: five marks on every box</h2>
              <p>The side of every SUMIMASEN box carries the same promises. Here is what each one means.</p>
            </div>
            <ul className="rows">
              {FEATURES.map((f) => (
                <li key={f.name}><span className="rows__name">{f.name}</span><p>{f.text}</p></li>
              ))}
            </ul>
          </div>
          <div className="span-6 start-7 marks">
            <img src="/brand/why-box.jpg" alt="SUMIMASEN Ultra Thin box on a reflective floor, its side showing the certified, natural latex colour and extra safe marks, between pink neon lines" width="1200" height="1200" loading="lazy" />
          </div>
        </div>
      </section>

      {/* PARTNERS: the pharmacies and store that sell SUMIMASEN */}
      <section className="section" id="partners" aria-labelledby="partners-h" style={{ "--hm": 2 } as React.CSSProperties}>
        <div className="wrap">
          <div className="section-head">
            <h2 id="partners-h">Official partners selling SUMIMASEN</h2>
            <p>Find our condoms at partner pharmacies and stores, or on Tokopedia, Shopee and Lazada.</p>
          </div>
          <ul className="grid partner-grid">
            {PARTNERS.map((p) => (
              <li className="span-4" key={p.name}>
                <a className="card partner-card" href={p.href} target="_blank" rel="noopener noreferrer">
                  <span className="partner-card__logo"><img className={"padded" in p ? "is-padded" : undefined} src={p.logo} alt={`${p.name} logo`} width={p.w} height={p.h} loading="lazy" /></span>
                  <h3>{p.name}</h3>
                  <p>{p.kind}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* EVENTS: photo-chapters moment, the 2024 Fun Walk */}
      <section className="section" id="events" data-moment="photo-chapters" aria-labelledby="events-h">
        <div className="wrap mo-ph">
          <div className="mo-ph__head">
            <h2 id="events-h">On the street for World AIDS Day 2024</h2>
            <p>Love safely, live without HIV: the Fun Walk in Jakarta. <a className="link" href="/funwalk">All the photographs</a></p>
          </div>
          <ol className="mo-ph__list">
            <li className="mo-ph__ch">
              <figure className="mo-ph__pic"><img src="/brand/walk.jpg" alt="Walkers in Fun Walk World AIDS Day 2024 shirts carrying Cegah HIV and Be a Responsible Player signs down a Jakarta street" width="1800" height="750" /></figure>
              <h3>The Fun Walk route in Jakarta</h3>
              <p>Signs read Cegah HIV: prevent HIV, protect the future.</p>
            </li>
            <li className="mo-ph__ch">
              <figure className="mo-ph__pic"><img src="/brand/stage.jpg" alt="Hosts with microphones on the World AIDS Day 2024 stage under the line Cinta dengan aman, hidup tanpa HIV" width="1800" height="750" /></figure>
              <h3>The stage in Jakarta</h3>
              <p>Hosts in SUMIMASEN shirts took the microphone.</p>
            </li>
            <li className="mo-ph__ch">
              <figure className="mo-ph__pic"><img src="/brand/booth.jpg" alt="A Mas Sumi standee with a Be a Responsible Player sign at the SUMIMASEN booth" width="1800" height="750" /></figure>
              <h3>The booth in Jakarta</h3>
              <p>Mas Sumi, the five boxes and one message: play responsibly.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* WELLNESS: every answer open */}
      <section className="section" id="wellness" aria-labelledby="wellness-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="wellness-h">Using condoms well</h2>
            <p>Use, storage and safer sex. SUMIMASEN condoms are natural rubber latex: if either of you is allergic, do not use them. General information, not medical advice.</p>
          </div>
          <div className="grid grid--top">
            <div className="faq faq--tight span-6">
              {FAQ.map((f) => <div className="faq__item" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
            </div>
            <div className="span-6 start-7 mascot mascot--faq">
              <img src="/brand/mascot-strong.png" alt="Mas Sumi flexing both arms" width="497" height="900" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT: what to ask on the left, one WhatsApp card on the right, then the accounts */}
      <section className="section" id="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="contact-h">Contact SUMIMASEN in Jakarta</h2>
            <p>One WhatsApp chat for every question. Prefer email? That works too.</p>
          </div>
          <div className="grid grid--top contact-split">
            <ul className="rows span-6 contact-topics" aria-label="What to ask us">
              {TOPICS.map((t) => (
                <li key={t.name}><span className="rows__name">{t.name}</span><p>{t.text}</p></li>
              ))}
            </ul>
            <article className="card contact-card span-6 start-7">
              <img className="contact-card__icon" src="/assets/icons/whatsapp.svg" alt="" width="56" height="56" />
              <h3>Chat with SUMIMASEN on WhatsApp</h3>
              <p>Start with your topic and we reply in the same chat.</p>
              <div className="contact-card__actions">
                <a className="btn btn--primary" href={waLink("Hi SUMIMASEN, I have a question.")} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                <a className="link" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Question for SUMIMASEN")}`}>Send an email</a>
              </div>
            </article>
          </div>
          <ul className="socials-row" aria-label="SUMIMASEN online">
            {SOCIALS.map((s) => (
              <li key={s.name}><a className="social" href={s.href} target="_blank" rel="noopener noreferrer"><img src={s.icon} alt="" width="28" height="28" loading="lazy" />{s.name}</a></li>
            ))}
            <li><a className="social" href="/catalogue">Distributor catalogue</a></li>
          </ul>
        </div>
      </section>
    </>
  );
}
