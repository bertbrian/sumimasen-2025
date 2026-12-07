import { waLink } from "../_kit/products";

export const metadata = {
  title: "Distributor catalogue",
  description:
    "The SUMIMASEN distributor catalogue: the five condoms, their specifications and the registration papers, as a PDF.",
};

const PDF = "/katalog-distributor-sumimasen.pdf";
// Page images rendered from the PDF; re-render them when the PDF changes.
const PAGES = Array.from({ length: 8 }, (_, i) => `/catalogue/page-${i + 1}.jpg`);

export default function Catalogue() {
  return (
    <>
      <section className="hero hero--split" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero-split">
            <div className="hero-copy span-6">
              <h1 id="hero-h">SUMIMASEN distributor catalogue</h1>
              <p className="t-lead">Eight pages in Indonesian: the five condoms, their thickness and box count, distributor terms and the registration papers.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href={PDF} download>Download the catalogue (PDF)</a>
                <a className="btn btn--secondary" href={waLink("Hai sumin, saya tertarik menjadi Reseller, apa saja syaratnya?")} target="_blank" rel="noopener noreferrer">Become a distributor</a>
              </div>
            </div>
            <div className="hero-visual frame frame--photo span-6 start-7 catalogue-cover">
              <img className="frame__img" src={PAGES[0]} alt="Cover of the SUMIMASEN distributor catalogue" width="1500" height="2122" fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="pages" aria-labelledby="pages-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="pages-h">Every page of the catalogue</h2>
            <p>Open a page to read it full size, or pinch to zoom on a phone.</p>
          </div>
          <ul className="grid catalogue-pages">
            {PAGES.map((src, i) => (
              <li key={src} className="span-3">
                <a className="tile" href={src} target="_blank" rel="noopener noreferrer" style={{ "--tile-ratio": "1500 / 2122" } as React.CSSProperties}>
                  <div className="tile__media"><img src={src} alt={`Catalogue page ${i + 1}`} width="1500" height="2122" loading="lazy" /></div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
