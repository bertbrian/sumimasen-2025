export const metadata = {
  title: "Fun Walk, World AIDS Day 2024",
  description:
    "Photographs of the World AIDS Day 2024 Fun Walk in Jakarta: the walk, the stage and the SUMIMASEN booth with Mas Sumi.",
};

// Web-sized copies in public/brand/funwalk; the originals stay in public/funwalk.
const PHOTOS = [
  "1.jpg", "2.webp", "3.jpg", "4.jpg", "5.webp", "6.webp",
  "7.jpg", "8.jpg", "9.jpg", "10.webp", "11.jpg",
].map((f, i) => ({
  src: `/brand/funwalk/${f}`,
  alt: `World AIDS Day 2024 Fun Walk in Jakarta, photograph set ${i + 1}: walkers, the stage and the SUMIMASEN booth`,
}));

export default function FunWalk() {
  return (
    <>
      <section className="hero hero--product" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text hero__in">
            <div className="hero__head">
              <div>
                <h1 id="hero-h">Fun Walk for World AIDS Day 2024, Jakarta</h1>
                <p className="hero__lead">One morning on the street under the line &ldquo;Cinta dengan aman, hidup tanpa HIV&rdquo;: love safely, live without HIV.</p>
              </div>
              <div className="btn-row">
                <a className="btn btn--primary" href="#photos">See the photographs</a>
                <a className="btn btn--secondary" href="/#products">Explore our products</a>
              </div>
            </div>
            <div className="hero__stage">
              <img src="/brand/walk.jpg" alt="Walkers in Fun Walk shirts carrying Cegah HIV and Be a Responsible Player signs down a Jakarta street" width="1800" height="750" fetchPriority="high" style={{ "--ly-pos": "50% 40%" } as React.CSSProperties} />
            </div>
          </div>
        </div>
      </section>

      <section className="section g2" id="photos" aria-labelledby="photos-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="photos-h">Eleven sets of photographs from the day</h2>
            <p>Open any set to see it full size.</p>
          </div>
          <ul className="grid gallery">
            {PHOTOS.map((p) => (
              <li key={p.src} className="span-3">
                <a className="tile" href={p.src} target="_blank" rel="noopener noreferrer" style={{ "--tile-ratio": "4 / 5" } as React.CSSProperties}>
                  <div className="tile__media"><img src={p.src} alt={p.alt} loading="lazy" /></div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
