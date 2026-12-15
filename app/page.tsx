import Link from "next/link";
import { ArrowRight, PawPrint } from "lucide-react";
import { Collection } from "@/components/cards";
import { Benefits, Story, Wholesale } from "@/components/sections";
import { featured } from "@/lib/catalog";

export default function Home() {
  return (
    <>
      <section className="hero">
        <picture>
          <source media="(max-width: 700px)" srcSet="/nap-mobile.webp" />
          <img
            src="/nap.webp"
            alt="A grey tabby napping on a cardboard scratcher"
            fetchPriority="high"
            width="2304"
            height="1536"
          />
        </picture>
        <svg
          className="heart"
          viewBox="0 0 90 85"
          aria-hidden
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M33 68C28 57 9 39 13 25C17 12 32 23 36 40C43 25 64 17 66 30C69 44 43 57 33 68Z" />
          <path d="M64 12L71 4M75 21L86 16M77 31L84 32" />
        </svg>
        <div className="wrap hero-body">
          <p className="eyebrow">
            <PawPrint size={19} fill="currentColor" strokeWidth={1.3} />
            Sustainable cat furniture
          </p>
          <h1>
            Made for claws.
            <br />
            Designed for{" "}
            <em>
              comfort.
              <svg aria-hidden viewBox="0 0 270 19" preserveAspectRatio="none">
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
            <Link
              className="btn outline-white"
              href="/contact-us?type=wholesale"
            >
              Wholesale Enquiry
            </Link>
          </div>
        </div>
      </section>
      <Benefits />
      <Collection items={featured} title="Featured products" />
      <Story />
      <Wholesale />
    </>
  );
}
