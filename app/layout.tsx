import type { Metadata } from "next";
import Link from "next/link";
import { Logo, pages } from "@/components/brand";
import { Header } from "@/components/header";
import { site, number, email } from "@/lib/contact";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: "Meow Billy | Cat Scratchers & Loungers Made in India",
    template: "%s | Meow Billy",
  },
  description:
    "Explore recyclable cardboard cat scratchers, beds and loungers from Meow Billy. Made in Sonipat, India, for cat owners and retailers.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <div className="footer-row">
              <Logo />
              <nav aria-label="Footer">
                {pages.map(([title, url]) => (
                  <Link key={url} href={url}>
                    {title}
                  </Link>
                ))}
              </nav>
              <div className="grid gap-1">
                <a href={"mailto:" + email}>{email}</a>
                <a href={"tel:+" + number}>+91 98100 10764</a>
              </div>
            </div>
            <div className="copyright">
              © {new Date().getFullYear()} Meow Billy. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
