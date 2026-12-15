import { products, productUrl } from "@/lib/catalog";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { enquiry } from "@/lib/contact";
import { WhatsApp } from "@/components/brand";
import { Collection } from "@/components/cards";
import Gallery from "./gallery";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.code.toLowerCase() }));
}
async function getProduct({ params }: Props) {
  const { slug } = await params;
  return products.find((p) => p.code.toLowerCase() === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await getProduct(props);
  return {
    title: p.name + " · " + p.code,
    description: p.description,
    alternates: { canonical: productUrl(p) },
    openGraph: { images: ["/products/" + p.id + "-original.webp"] },
  };
}
export default async function ProductPage(props: Props) {
  const p = await getProduct(props);
  const links = enquiry(false, p);
  const related = products
    .filter((item) => item.id !== p.id)
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    )
    .slice(0, 4);
  return (
    <>
      <section className="wrap details">
        <Link
          className="inline-flex items-center gap-2 text-sm font-medium mb-7"
          href="/products"
        >
          <ArrowLeft size={17} />
          All products
        </Link>
        <div className="detail-grid grid md:grid-cols-2 items-center">
          <Gallery item={p} />
          <div>
            <p className="eyebrow">
              {p.category} · {p.code}
            </p>
            <h1>{p.name}</h1>
            <p className="copy">{p.description}</p>
            <dl>
              {[
                ["Material", "Corrugated cardboard"],
                ["Made in", "India"],
                ["Includes", "Natural catnip"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-7 mb-4 text-sm">
              Ask about pricing, dimensions and availability.
            </p>
            <div className="actions">
              <a
                className="btn primary"
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsApp />
                WhatsApp Us
              </a>
              <a className="btn outline" href={links.mail}>
                <Mail size={18} />
                Email Us
              </a>
            </div>
            <Link
              className="text-link mt-5"
              href={"/contact-us?type=wholesale&model=" + p.code}
            >
              Wholesale enquiry <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <Collection title="You may also like" items={related} />
    </>
  );
}
