import type { Product } from "./products";

export default function ProductTile({ p, ratio }: { p: Product; ratio: string }) {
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
