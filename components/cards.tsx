import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Product, productUrl } from "@/lib/catalog";

export function Cards({
  items,
  priority = false,
}: {
  items: Product[];
  priority?: boolean;
}) {
  return (
    <div className="cards grid grid-cols-2 lg:grid-cols-4">
      {items.map((p, index) => (
        <Link key={p.id} className="product" href={productUrl(p)}>
          <div className="product-frame">
            <img
              loading={priority && index < 4 ? "eager" : "lazy"}
              fetchPriority={priority && index === 0 ? "high" : "auto"}
              src={"/products/" + p.id + "-320.webp"}
              srcSet={`/products/${p.id}-320.webp 320w, /products/${p.id}-640.webp 640w`}
              sizes="(max-width:1023px) 37vw, (max-width:1600px) 18vw, 280px"
              alt=""
              width="500"
              height="360"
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
