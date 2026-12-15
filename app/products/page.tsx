import { Wholesale } from "@/components/sections";
import Catalog from "./catalog";

export const metadata = { title: "Cat Scratchers, Loungers & Beds" };
export default function Products() {
  return (
    <>
      <section className="wrap block-space catalog">
        <h1>
          Our <em>collection</em>
        </h1>
        <Catalog />
      </section>
      <Wholesale />
    </>
  );
}
