import type { Product } from "./catalog";
export const email = "info@hsmpkg.in";
export const number = "919810010764";
export const site = "https://www.meowbilly.com";
export function enquiry(wholesale = false, product?: Product, note = "") {
  const item = product
    ? product.name + " (" + product.code + ")"
    : "your cat furniture";
  const subject =
    (wholesale ? "Wholesale enquiry" : "Product enquiry") +
    (product ? " - " + product.code : "");
  const body =
    "Hello Meow Billy, I’m interested in " +
    item +
    ". " +
    (wholesale
      ? "Could you share wholesale pricing, minimum order quantities and lead times?"
      : "Could you share pricing, dimensions and availability?") +
    (note.trim() ? "\n\n" + note.trim() : "");
  return {
    whatsapp: "https://wa.me/" + number + "?text=" + encodeURIComponent(body),
    mail:
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body),
  };
}
