import type { Metadata } from "next";
import { PRODUCTS } from "../_kit/products";
import ProductTile from "../_kit/ProductTile";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "All five SUMIMASEN latex condoms: Ultra Thin 0.03 mm, Cool, Dotted, Delay and Ultra Safe 0.08 mm. Three condoms in every box.",
  alternates: { canonical: "/products" },
};

const [ultraThin, cool, dotted, delay, ultraSafe] = PRODUCTS;

export default function AllProducts() {
  return (
    <section className="section g2" id="products" aria-labelledby="products-h" style={{ "--hm": 2 } as React.CSSProperties}>
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <p className="t-label">All products</p>
            <h1 id="products-h">Five SUMIMASEN latex condoms. <span className="muted">Three in every box, from 0.03 mm to 0.08 mm.</span></h1>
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
  );
}
