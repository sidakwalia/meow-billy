"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { Logo, pages, WhatsApp } from "./brand";
import { findProducts, productUrl } from "@/lib/catalog";
import { enquiry } from "@/lib/contact";

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  const results = findProducts(query);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={scrolled || menu ? "site-head raised" : "site-head"}
      onKeyDown={(e) => {
        if (e.key === "Escape") setMenu(false);
      }}
    >
      <div
        className="wrap head-row"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) {
            setMenu(false);
            modal.current?.close();
          }
        }}
      >
        <Logo />
        <nav id="nav" className={menu ? "open" : ""} aria-label="Main">
          {pages.map(([title, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={
                path === url || (url !== "/" && path.startsWith(url + "/"))
                  ? "page"
                  : undefined
              }
            >
              {title}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-5">
          <button
            className="icon-btn"
            aria-label="Search products"
            onClick={() => {
              setMenu(false);
              setQuery("");
              modal.current?.showModal();
            }}
          >
            <Search size={23} />
          </button>
          <a
            href={enquiry().whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn primary whatsapp"
          >
            <WhatsApp />
            WhatsApp Us
          </a>
          <button
            className="icon-btn mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="nav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        <dialog
          aria-label="Search products"
          className="search-modal"
          ref={modal}
          onClick={(e) => {
            if (e.target === e.currentTarget) modal.current?.close();
          }}
        >
          <div className="p-5 sm:p-7">
            <div className="flex gap-3 items-center border-b border-black/15 pb-3">
              <Search size={21} />
              <input
                className="min-w-0 flex-1"
                type="search"
                autoFocus
                aria-label="Search by product or model"
                placeholder="Search by product or model"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                className="icon-btn"
                aria-label="Close search"
                onClick={() => modal.current?.close()}
              >
                <X />
              </button>
            </div>
            <p role="status" className="mt-5 mb-3 text-sm">
              {results.length
                ? results.length + " products"
                : "No products found. Try a different name or model."}
            </p>
            <div className="max-h-[54dvh] overflow-y-auto">
              {results.map((p) => (
                <Link key={p.id} href={productUrl(p)} className="search-item">
                  <img
                    alt=""
                    src={"/products/" + p.id + "-320.webp"}
                    width="68"
                    height="50"
                    loading="lazy"
                  />
                  <span className="flex-1">
                    {p.name}
                    <small className="block">{p.code}</small>
                  </span>
                  <ArrowUpRight size={18} />
                </Link>
              ))}
            </div>
          </div>
        </dialog>
      </div>
    </header>
  );
}
