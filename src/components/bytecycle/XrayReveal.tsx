"use client";

import Image from "next/image";
import { useState } from "react";

/* A real rebuilt part. Hover, focus or tap to X-ray it — the same scanner language as the hero. */
export default function XrayReveal({
  base,
  alt,
  ratio = "4 / 3",
  pad = "p-5",
}: {
  base: string;
  alt: string;
  ratio?: string;
  pad?: string;
}) {
  const [on, setOn] = useState(false);
  const sizes = "(max-width:640px) 88vw, (max-width:1024px) 44vw, 340px";
  return (
    <div
      className={`xray lift ${on ? "on" : ""}`}
      style={{ aspectRatio: ratio, background: "var(--surface)", cursor: "pointer" }}
      role="button"
      tabIndex={0}
      aria-pressed={on}
      aria-label={`${alt} — show X-ray`}
      onClick={() => setOn((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOn((v) => !v);
        }
      }}
    >
      <Image src={`/bytecycle/${base}.webp`} alt={alt} fill sizes={sizes} className={`object-contain ${pad}`} />
      <div className="xr">
        <Image src={`/bytecycle/${base}-x.webp`} alt="" fill sizes={sizes} className={`object-contain ${pad}`} />
      </div>
      <span className="xray-tag" aria-hidden="true">
        X-ray
      </span>
    </div>
  );
}
