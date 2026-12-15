import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Product, products, productUrl } from "@/lib/catalog";

export function Cards({
  items,
  priority = false,
}: {
  items: Product[];
  priority?: boolean;
}) {
  return (
    <div className="cards grid grid-cols-2 md:grid-cols-4">
      {items.map((p, index) => (
        <Link key={p.id} className="product" href={productUrl(p)}>
          <div
            className={
              items.length === products.length &&
              ["MBB07", "MBB08", "MBB09", "MBI01", "MBI02"].includes(p.code)
                ? "product-frame landscape"
                : "product-frame"
            }
          >
            <img
              loading={priority && index < 4 ? "eager" : "lazy"}
              fetchPriority={priority && index === 0 ? "high" : "auto"}
              src={"/collection/" + p.id + "-sm.webp"}
              srcSet={`/collection/${p.id}-sm.webp 320w, /collection/${p.id}.webp 640w`}
              sizes="(max-width:767px) 43vw, (max-width:1600px) 22vw, 350px"
              alt=""
              width="640"
              height="480"
            />
          </div>
          <div className="flex justify-between items-center gap-2 mt-4">
            <span className="card-title">{p.name}</span>
            <ArrowUpRight size={19} />
          </div>
          <small>{p.code}</small>
        </Link>
      ))}
    </div>
  );
}

export function Collection({
  items,
  title,
}: {
  items: Product[];
  title: string;
}) {
  return (
    <section className="wrap block-space">
      <div className="section-head">
        <h2>{title}</h2>
        <Link href="/products" className="text-link">
          View all products <ArrowRight size={19} />
        </Link>
      </div>
      <Cards items={items} />
    </section>
  );
}
