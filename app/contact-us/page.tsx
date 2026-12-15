import { Mail, MapPin, Phone } from "lucide-react";
import { email, number } from "@/lib/contact";
import { Suspense } from "react";
import EnquiryForm from "./form";
export const metadata = { title: "Contact Us" };
export default function Contact() {
  return (
    <section className="contact">
      <div className="wrap contact-content">
        <div className="contact-copy">
          <img
            alt=""
            src="/hello.webp"
            srcSet="/hello-small.webp 520w, /hello.webp 855w"
            sizes="(max-width:767px) 68vw, 31vw"
            className="peek"
            width="855"
            height="390"
          />
          <div>
            <h1>
              Get in <em>touch</em>
            </h1>
            <p className="copy">
              Choosing a scratcher for your cat or sourcing a collection for
              your store? We can help with sizes, prices and ordering.
            </p>
            <address className="grid not-italic">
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
                1998, HSIIDC Rai Industrial Estate, Phase‑2, <br />
                Sonipat, Haryana 131029, India
              </p>
            </address>
          </div>
        </div>
        <Suspense fallback={<p>Loading enquiry options…</p>}>
          <EnquiryForm />
        </Suspense>
      </div>
    </section>
  );
}
