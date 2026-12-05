"use client";

import { useState } from "react";

export function PrototypeFrame({ url, title }: { url: string; title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="proto">
      <div className="proto-bar">
        <p className="label" style={{ margin: 0 }}>
          Interactive prototype · not a deployed application
        </p>
        <button className="text-link" type="button" onClick={() => setOpen(true)}>
          Load prototype
        </button>
      </div>
      {open ? (
        <iframe title={`${title} prototype`} src={url} loading="lazy" />
      ) : (
        <div style={{ padding: "2rem 1rem", minHeight: "12rem" }}>
          <p style={{ maxWidth: "36rem" }}>
            The prototype stays unloaded until you ask for it. If the frame is blocked, the external link above opens it
            directly.
          </p>
        </div>
      )}
    </div>
  );
}
