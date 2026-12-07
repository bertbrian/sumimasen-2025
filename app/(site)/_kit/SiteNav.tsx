import { PRODUCTS } from "./products";

const chev = (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// nav-split: five links left, the neon logo on the centre line, the one action right.
// Plain <a> links: every page is a full load, so the kit's scripts start fresh on each.
export default function SiteNav() {
  const [first, ...rest] = PRODUCTS;
  const last = rest[rest.length - 1];
  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href="/" aria-label="SUMIMASEN home">
          <img className="logo-neon logo-neon--nav" src="/brand/logo-neon.png" alt="SUMIMASEN すみません" width="960" height="277" />
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item"><a className="nav__link" href="/">Home</a></div>
          <div className="nav__item">
            <a className="nav__link" href="/products">Our Products {chev}</a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-4">
                  <p className="t-label">Five condoms</p>
                  {PRODUCTS.map((p) => (
                    <a key={p.slug} href={`/products/${p.slug}`}>
                      {p.name}
                      <span>{p.category}, {p.thickness}</span>
                    </a>
                  ))}
                  <a href="/products">All products<span>See all five side by side</span></a>
                </div>
                {[first, last].map((p) => (
                  <a key={p.slug} className="menu-card span-4" href={`/products/${p.slug}`}>
                    <div className="panel"><img className="frame__img" src={p.img} alt={p.alt} loading="lazy" /></div>
                    <span className="t-card">{p.name}</span>
                    <span className="t-small muted">{p.tagline}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href="/funwalk">Fun Walk</a></div>
          <div className="nav__item"><a className="nav__link" href="/#about">About Us</a></div>
          <div className="nav__item"><a className="nav__link" href="/#contact">Contact</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="/#contact">Become a distributor</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}
