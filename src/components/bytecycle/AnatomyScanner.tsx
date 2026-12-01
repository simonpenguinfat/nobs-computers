"use client";

import { useEffect, useRef } from "react";
import "./anatomy.css";

/* A pile of dead machines at three depths — as it looks, opened up, and scanned — under a lens that
   follows the cursor. Ported from the old depth-plate page, re-skinned to the scanner look. */
export default function AnatomyScanner() {
  const plateRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pl = plateRef.current;
    const ring = ringRef.current;
    if (!pl || !ring) return;
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let W = 0, H = 0, x = 0, y = 0, gx = 0, gy = 0, raf = 0, entRaf = 0, last = 0, touched = false;
    const put = () => {
      const s = pl.style;
      s.setProperty("--cx", x.toFixed(1) + "px");
      s.setProperty("--cy", y.toFixed(1) + "px");
      s.setProperty("--px", x.toFixed(1) + "px");
      s.setProperty("--py", y.toFixed(1) + "px");
    };
    const clamp = (v: number, m: number) => Math.max(0, Math.min(m, v));
    const tick = (t: number) => {
      raf = 0;
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      const k = still ? 1 : 1 - Math.exp(-dt * 12);
      x += (gx - x) * k; y += (gy - y) * k;
      if (Math.abs(gx - x) + Math.abs(gy - y) < 0.4) { x = gx; y = gy; put(); return; }
      put();
      raf = requestAnimationFrame(tick);
    };
    const go = (a: number, b: number) => {
      gx = clamp(a, W); gy = clamp(b, H);
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };
    const rest = (): [number, number] =>
      innerWidth / innerHeight < 1 || innerWidth <= 820 ? [0.56, 0.44] : [0.71, 0.42];
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && !e.buttons) return;
      touched = true;
      const r = pl.getBoundingClientRect();
      go(e.clientX - r.left, e.clientY - r.top);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      touched = true;
      const r = pl.getBoundingClientRect();
      go(e.clientX - r.left, e.clientY - r.top);
    };
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, [number, number]> = {
        ArrowLeft: [-48, 0], ArrowRight: [48, 0], ArrowUp: [0, -48], ArrowDown: [0, 48],
      };
      const d = map[e.key];
      if (!d) return;
      e.preventDefault();
      touched = true;
      x = gx = clamp(gx + d[0], W); y = gy = clamp(gy + d[1], H);
      put();
    };
    pl.addEventListener("pointermove", onMove, { passive: true });
    pl.addEventListener("pointerdown", onDown);
    ring.addEventListener("keydown", onKey);
    const ro = new ResizeObserver(() => {
      const w = pl.clientWidth, h = pl.clientHeight;
      if (!touched) { const [a, b] = rest(); x = gx = w * a; y = gy = h * b; }
      else if (W) { x = gx = clamp((x / W) * w, w); y = gy = clamp((y / H) * h, h); }
      W = w; H = h; put();
    });
    ro.observe(pl);
    if (!still) {
      const t0 = performance.now(), dur = 2100, delay = 300;
      const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
      const ent = (t: number) => {
        if (touched) return;
        const p = Math.min(1, Math.max(0, (t - t0 - delay) / dur));
        const e = ease(p);
        const [a, b] = rest();
        x = gx = W * (0.14 + (a - 0.14) * e);
        y = gy = H * (b + 0.12 * Math.sin((1 - e) * 1.6));
        put();
        if (p < 1) entRaf = requestAnimationFrame(ent);
      };
      entRaf = requestAnimationFrame(ent);
    }
    return () => {
      pl.removeEventListener("pointermove", onMove);
      pl.removeEventListener("pointerdown", onDown);
      ring.removeEventListener("keydown", onKey);
      ro.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(entRaf);
    };
  }, []);

  const head = (
    <>
      <span>Looks dead.</span> <span>Full of</span> <span>good parts.</span>
    </>
  );
  const para =
    "Move the lens across the pile. Every machine here came in as e-waste — most are full of parts that still work.";

  return (
    <section className="anat" id="xray" aria-label="Scan the pile of dead machines">
      <div className="plate" ref={plateRef}>
        <div className="lay l1">
          <picture>
            <source media="(max-width:820px),(max-aspect-ratio:1/1)" srcSet="/bytecycle/skin-p.webp" />
            <img
              src="/bytecycle/skin-l.webp"
              width={2600}
              height={1625}
              alt="Old computers, a keyboard, a router and parts laid out on a bench."
            />
          </picture>
          <div className="copy">
            <h2 className="h">{head}</h2>
            <p>{para}</p>
          </div>
        </div>
        <div className="lay l2" aria-hidden="true">
          <picture>
            <source media="(max-width:820px),(max-aspect-ratio:1/1)" srcSet="/bytecycle/open-p.webp" />
            <img src="/bytecycle/open-l.webp" width={2600} height={1625} alt="" />
          </picture>
          <div className="copy">
            <div className="h">{head}</div>
            <p>{para}</p>
          </div>
        </div>
        <div className="lay l3" aria-hidden="true">
          <picture>
            <source media="(max-width:820px),(max-aspect-ratio:1/1)" srcSet="/bytecycle/copper-p.webp" />
            <img src="/bytecycle/copper-l.webp" width={2600} height={1625} alt="" />
          </picture>
          <div className="copy">
            <div className="h">{head}</div>
            <p>{para}</p>
          </div>
        </div>
        <div
          className="ring"
          ref={ringRef}
          role="group"
          tabIndex={0}
          aria-label="Lens. Use the arrow keys to move it over the machines and see inside them."
        />
        <div className="acts">
          <a className="btn" href="/donate">Donate parts</a>
          <a className="btn b" href="#setup">See a full build</a>
        </div>
      </div>
      <p className="sub in">{para}</p>
    </section>
  );
}
