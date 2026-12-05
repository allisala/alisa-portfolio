"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { Picture } from "@/data/types";

export function ImageLightbox({ image, onClose }: { image: Picture; onClose: () => void }) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={image.alt} onClick={onClose}>
      <button type="button" className="lightbox-close" onClick={onClose}>
        Close
      </button>
      <Image src={image.src} alt={image.alt} width={1800} height={1200} onClick={(event) => event.stopPropagation()} />
    </div>
  );
}
