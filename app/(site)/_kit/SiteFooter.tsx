import { PRODUCTS, SOCIALS } from "./products";

const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

// close-type over footer-dark: the main action once more, then the columns and the legal row.
export default function SiteFooter() {
  return (
    <footer className="footer closing footer--dark ground-inverse" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Five condoms, one for every night</h2>
            <p>Ultra Thin, Cool, Dotted, Delay and Ultra Safe, three in every box.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href="/#products">Explore our products{arrow}</a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="/" aria-label="SUMIMASEN home">
                <img className="logo-neon logo-neon--foot" src="/brand/logo-neon.png" alt="SUMIMASEN すみません" width="960" height="277" loading="lazy" />
              </a>
              <p className="footer__lede">PT Sumimasen Tetrajaya Indonesia imports and distributes SUMIMASEN latex condoms from Jakarta.</p>
            </div>
            <div className="span-2 footer__col">
              <h3>Products</h3>
              <ul>{PRODUCTS.map((p) => <li key={p.slug}><a href={`/products/${p.slug}`}>{p.name}</a></li>)}</ul>
            </div>
            <div className="span-2 footer__col">
              <h3>About</h3>
              <ul>
                <li><a href="/#about">About us</a></li>
                <li><a href="/#about">Mas Sumi</a></li>
                <li><a href="/#why">Why SUMIMASEN</a></li>
                <li><a href="/funwalk">Fun Walk 2024</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Help</h3>
              <ul>
                <li><a href="/#wellness">Using condoms</a></li>
                <li><a href="/#contact">Contact</a></li>
                <li><a href="/catalogue">Distributor catalogue</a></li>
                <li><a href="/privacy">Privacy policy</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Follow</h3>
              <ul>{SOCIALS.map((s) => <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a></li>)}</ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 PT Sumimasen Tetrajaya Indonesia &nbsp; <a href="/privacy">Privacy</a></span>
            <span className="footer__note">For adults 18 and over. Condoms lower, but do not remove, the risk of pregnancy and sexually transmitted infections.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
