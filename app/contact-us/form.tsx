"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { products } from "@/lib/catalog";
import { enquiry } from "@/lib/contact";
import { WhatsApp } from "@/components/brand";
import { Mail } from "lucide-react";

export default function EnquiryForm() {
  const params = useSearchParams();
  return (
    <Composer
      key={params.toString()}
      bulk={params.get("type") === "wholesale"}
      initial={params.get("model") || ""}
    />
  );
}

function Composer({ bulk, initial }: { bulk: boolean; initial: string }) {
  const [wholesale, setWholesale] = useState(bulk);
  const [code, setCode] = useState(initial);
  const [note, setNote] = useState("");
  const product = products.find((p) => p.code === code);
  const links = enquiry(wholesale, product, note);
  return (
    <div className="enquiry">
      <h2>{wholesale ? "Wholesale enquiry" : "Product enquiry"}</h2>
      <div className="filters-list" role="group" aria-label="Enquiry type">
        <button aria-pressed={!wholesale} onClick={() => setWholesale(false)}>
          Individual
        </button>
        <button aria-pressed={wholesale} onClick={() => setWholesale(true)}>
          Wholesale
        </button>
      </div>
      <label>
        Product
        <select
          value={product?.code || ""}
          onChange={(e) => setCode(e.target.value)}
        >
          <option value="">General enquiry</option>
          {products.map((p) => (
            <option key={p.id} value={p.code}>
              {p.name} · {p.code}
            </option>
          ))}
        </select>
      </label>
      <label>
        Message (optional)
        <textarea
          rows={4}
          value={note}
          maxLength={450}
          onChange={(e) => setNote(e.target.value)}
          placeholder={
            wholesale
              ? "Tell us about your store, location and quantities…"
              : "What would you like to know?"
          }
        />
      </label>
      <p className="text-sm my-5">
        Review and send your enquiry in WhatsApp or your email app.
      </p>
      <div className="actions">
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn primary"
        >
          <WhatsApp />
          WhatsApp
        </a>
        <a href={links.mail} className="btn outline">
          <Mail size={18} />
          Email
        </a>
      </div>
    </div>
  );
}
