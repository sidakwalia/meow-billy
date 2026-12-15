import { products, productUrl } from "@/lib/catalog";
import { site } from "@/lib/contact";
export default function sitemap() {
  return [
    "/",
    "/products",
    "/about",
    "/contact-us",
    ...products.map(productUrl),
  ].map((path) => ({ url: site + path }));
}
