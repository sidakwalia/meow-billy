import { Paw } from "@/components/brand";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Collection } from "@/components/cards";
import { Benefits, Story, Wholesale } from "@/components/sections";
import { featured } from "@/lib/catalog";

export default function Home() {
  return (
    <>
      <div className="welcome">
        <section className="hero">
          <img
            className="hero-cat"
            src="/hero.webp"
            srcSet="/hero-small.webp 740w, /hero.webp 1400w"
            sizes="(max-width:767px) 92vw, 53vw"
            alt="Tabby resting on a cardboard scratcher"
            width={1400}
            height={1061}
            fetchPriority="high"
          />
          <div className="wrap hero-body">
            <p className="eyebrow">
              <Paw />
              Sustainable cat furniture
            </p>
            <h1>
              Made for claws.
              <br />
              Designed for{" "}
              <em>
                comfort.
                <svg
                  aria-hidden
                  viewBox="0 0 270 19"
                  preserveAspectRatio="none"
                >
                  <path
                    fill="currentColor"
                    d="M2 14Q114 -10 265 10Q270 11 266 14Q111 1 5 18Q0 18 2 14"
                  />
                </svg>
              </em>
            </h1>
            <p className="hero-text">
              Eco-friendly cat scratchers and loungers, crafted in India for
              stretching, scratching and snoozing.
            </p>
            <div className="actions">
              <Link className="btn accent" href="/products">
                Explore Collection <ArrowRight size={19} />
              </Link>
              <Link className="btn outline" href="/contact-us?type=wholesale">
                Wholesale Enquiry
              </Link>
            </div>
          </div>
        </section>
        <Benefits />
      </div>
      <Collection items={featured} title="Featured products" />
      <Story />
      <Wholesale />
    </>
  );
}
