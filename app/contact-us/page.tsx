import { Mail, MapPin, Phone } from "lucide-react";
import { email, number } from "@/lib/contact";
import { Suspense } from "react";
import EnquiryForm from "./form";
export const metadata = { title: "Contact Us" };
export default function Contact() {
  return (
    <section className="wrap block-space contact grid md:grid-cols-2">
      <div>
        <h1>
          Get in <em>touch</em>
        </h1>
        <p className="copy">
          Choosing a scratcher for your cat or sourcing a collection for your
          store? We can help with sizes, prices and ordering.
        </p>
        <address className="grid gap-5 not-italic">
          <a href={"tel:+" + number}>
            <Phone />
            +91 98100 10764
          </a>
          <a href={"mailto:" + email}>
            <Mail />
            {email}
          </a>
          <p>
            <MapPin />
            1998, HSIIDC Rai Industrial Estate, Phase-2,
            <br />
            Sonipat, Haryana 131029, India
          </p>
        </address>
      </div>
      <Suspense fallback={<p>Loading enquiry options…</p>}>
        <EnquiryForm />
      </Suspense>
    </section>
  );
}
