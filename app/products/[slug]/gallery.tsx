"use client";
import { useRef, useState } from "react";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import type { Product } from "@/lib/catalog";

export default function Gallery({ item }: { item: Product }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const original = "/products/" + item.id + "-original.webp";
  return (
    <>
      <button
        type="button"
        className="gallery"
        aria-label="Enlarge original image"
        onClick={() => {
          setZoom(false);
          dialog.current?.showModal();
        }}
      >
        <img
          src={"/products/" + item.id + ".webp"}
          alt={item.name}
          width="700"
          height="500"
        />
        <span className="icon-btn">
          <ZoomIn size={22} />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={item.name}
        className="zoom"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <button
          className="icon-btn"
          aria-label="Close photo"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <div className="photo-scroll">
          <button
            className={zoom ? "magnified" : ""}
            aria-label={zoom ? "Zoom out" : "Zoom in"}
            onClick={() => setZoom(!zoom)}
          >
            <img
              src={original}
              loading="lazy"
              alt={item.name + " " + item.code + " original product photo"}
            />
            <span className="icon-btn">{zoom ? <ZoomOut /> : <ZoomIn />}</span>
          </button>
        </div>
      </dialog>
    </>
  );
}
