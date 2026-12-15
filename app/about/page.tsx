import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Story, Benefits, Wholesale } from "@/components/sections";
export const metadata = { title: "About Us" };
export default function About() {
  return (
    <div className="about">
      <Story full />
      <Benefits />
      <section className="wrap block-space text-center max-w-2xl!">
        <h2>Follow their paws</h2>
        <p className="copy">
          Watch where your cat likes to scratch. A long flat board suits a
          carpet scratcher, while a ramp offers a stretch for the cat who
          reaches up the sofa. For a cat who settles down afterwards, try a
          curved lounger or a bed with a raised rim.
        </p>
        <Link className="btn primary" href="/products">
          Explore Collection <ArrowRight size={18} />
        </Link>
      </section>
      <Wholesale />
    </div>
  );
}
