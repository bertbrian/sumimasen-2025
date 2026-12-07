import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, FEATURES, productBySlug, shopLinks } from "../../_kit/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return {};
  const title = `${p.name} latex condoms, ${p.thickness}`;
  const description = `SUMIMASEN ${p.name}: ${p.description} Three condoms in a box.`;
  return {
    title,
    description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: `SUMIMASEN ${p.name}`, description, images: [{ url: p.img, width: 1200, height: 1200, alt: p.alt }] },
  };
}

export default async function ProductPage({ params }: Props) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const others = PRODUCTS.filter((o) => o.slug !== p.slug);

  return (
    <>
      <section className="hero hero--split" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero-split">
            <div className="hero-copy span-6">
              <p className="hero-notice"><a className="link link--back" href="/#products">All five condoms</a></p>
              <h1 id="hero-h">SUMIMASEN {p.name}</h1>
              <p className="t-lead">{p.description}</p>
              <div className="buy">
                <p className="buy__label">Buy {p.name} online</p>
                <ul className="buy__row">
                  {shopLinks(p.slug).map((m) => (
                    <li key={m.id}>
                      <a className="btn btn--primary btn--market" href={m.href} target="_blank" rel="noopener noreferrer">
                        <span className="btn--market__icon"><img src={m.icon} alt="" width="24" height="24" /></span>
                        Buy on {m.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="hero-facts">
                <div><dt>Thickness</dt><dd>{p.thickness}</dd></div>
                <div><dt>In the box</dt><dd>3 condoms</dd></div>
                <div><dt>Type</dt><dd>{p.category}</dd></div>
              </dl>
            </div>
            <div className="hero-visual frame frame--photo span-6 start-7">
              <img className="frame__img" src={p.img} alt={p.alt} width="1200" height="1200" fetchPriority="high" data-source="client" data-subject={`${p.name} box`} />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="details" aria-labelledby="details-h">
        <div className="wrap grid grid--middle">
          <div className="span-5 spec-big" aria-hidden="true">
            <span className="spec-big__num">{p.thickness.replace(" mm", "")}</span>
            <span className="spec-big__unit">mm</span>
          </div>
          <div className="span-6 start-7 stack-5">
            <div className="section-head">
              <h2 id="details-h">{p.name} details: <span className="muted">{p.tagline.toLowerCase()}.</span></h2>
            </div>
            <ul className="rows">
              <li><span className="rows__name">Thickness</span><span className="rows__value">{p.thickness}</span></li>
              <li><span className="rows__name">Condoms in a box</span><span className="rows__value">3</span></li>
              <li><span className="rows__name">Material</span><span className="rows__value">Natural rubber latex</span></li>
              <li><span className="rows__name">Registration</span><span className="rows__value">Indonesian Ministry of Health</span></li>
              {FEATURES.filter((f) => f.name !== "ISO & AKL certified").map((f) => (
                <li key={f.name}><span className="rows__name">{f.name}</span><p>{f.text}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="variants" aria-labelledby="variants-h">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div><h2 id="variants-h">The other four SUMIMASEN condoms</h2></div>
            <a className="link" href="/#wellness">How to use a condom</a>
          </div>
          <div className="grid">
            {others.map((o) => (
              <a key={o.slug} className="tile span-3" href={`/products/${o.slug}`} style={{ "--tile-ratio": "1 / 1" } as React.CSSProperties}>
                <div className="tile__media"><img src={o.img} alt={o.alt} width="1200" height="1200" loading="lazy" /></div>
                <div className="tile__head">
                  <h3>{o.name}</h3>
                  <span className="tile__price">{o.thickness}</span>
                </div>
                <p className="tile__facts">{o.category}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
