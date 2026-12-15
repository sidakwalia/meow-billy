import { Paw } from "@/components/brand";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Leaf,
  Sofa,
  Sprout,
} from "lucide-react";

export function Benefits() {
  return (
    <section className="benefits" aria-label="Why Meow Billy">
      <div className="wrap grid grid-cols-2 md:grid-cols-4">
        {(
          [
            [Leaf, "Planet friendly", "Biodegradable & recyclable"],
            [Heart, "Made in India", "Crafted with care"],
            [Sofa, "Furniture friendly", "Helps protect your sofa"],
            [Sprout, "Catnip included", "100% natural catnip"],
          ] as const
        ).map(([Icon, title, subtitle]) => (
          <div className="benefit" key={title}>
            <Icon aria-hidden size={37} strokeWidth={1.55} />
            <div>
              <strong>{title}</strong>
              <span>{subtitle}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Story({ full = false }: { full?: boolean }) {
  const Title = full ? "h1" : "h2";
  return (
    <section className="story">
      <div className="wrap story-content">
        <img
          src="/cat-story.webp"
          srcSet="/cat-story-small.webp 720w, /cat-story.webp 1280w"
          sizes="(max-width:767px) 90vw, 48vw"
          alt="Ginger tabby rolling over with paws curled up"
          width="1280"
          height="852"
          loading={full ? "eager" : "lazy"}
        />
        <div>
          <p className="eyebrow">
            <Paw />
            Our story
          </p>
          <Title>
            Made in India,
            <br />
            <em>for cats.</em>
          </Title>
          <p className="copy">
            Every cat owner knows the appeal of an empty cardboard box. At Meow
            Billy, we draw on decades of packaging experience to turn that
            familiar material into a place to scratch, play and sleep.
          </p>
          <p className="copy">
            In Sonipat, Haryana, we design and make scratchers under one roof.
            We combine precision cutting with hand finishing, source materials
            locally and recycle our offcuts.
          </p>
          {!full && (
            <Link className="text-link" href="/about">
              More about us <ArrowRight size={18} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function Wholesale() {
  return (
    <section className="wholesale">
      <img
        alt=""
        className="trade-cat"
        src="/wholesale.webp"
        srcSet="/wholesale-small.webp 820w, /wholesale.webp 1800w"
        sizes="(max-width:767px) 106vw, 71vw"
        width="1800"
        height="684"
        loading="lazy"
      />
      <div className="wrap">
        <div>
          <h2>Stock Meow Billy</h2>
          <p>Bring our collection to your pet shop or retail range.</p>
        </div>
        <Link href="/contact-us?type=wholesale" className="btn light">
          Wholesale Enquiry <ArrowUpRight size={19} />
        </Link>
      </div>
    </section>
  );
}
