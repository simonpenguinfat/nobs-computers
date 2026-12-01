import Link from "next/link";
import type { ReactNode, CSSProperties } from "react";

/* One design system for the whole site: navy / orange / grey, Anybody display + Hanken body,
   one button pair, one card, consistent section rhythm. */

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`} style={{ color: "var(--orange-ink)" }}>
      {children}
    </p>
  );
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`display text-[2rem] leading-[1.02] sm:text-5xl lg:text-[3.5rem] ${className}`}>{children}</h2>;
}

export function Lead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mt-5 text-xl sm:text-2xl max-w-[42rem] ${className}`} style={{ color: "var(--note)" }}>{children}</p>;
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  tone?: "dark" | "light";
  className?: string;
};

export function Btn({ href, children, variant = "solid", tone = "dark", className = "" }: BtnProps) {
  const base =
    "press inline-flex items-center justify-center min-h-[52px] px-7 font-semibold no-underline transition-colors";
  let style: CSSProperties;
  if (variant === "solid") {
    style = { background: "var(--orange)", color: "var(--ink)", borderRadius: "var(--r-btn)" };
  } else {
    const line = tone === "light" ? "rgba(255,255,255,.4)" : "var(--ink)";
    style = { color: tone === "light" ? "#fff" : "var(--ink)", borderRadius: "var(--r-btn)", boxShadow: `inset 0 0 0 2px ${line}` };
  }
  const external = href.startsWith("http");
  if (external) {
    return (
      <a href={href} className={`${base} ${className}`} style={style}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${className}`} style={style}>
      {children}
    </Link>
  );
}

export function Card({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
}) {
  return (
    <Tag
      className={`bg-white p-6 sm:p-7 ${className}`}
      style={{ border: "1px solid var(--line)", borderRadius: "var(--r-card)" }}
    >
      {children}
    </Tag>
  );
}

/* The scanner-bench page header — grey house ground + display type, like the hero. */
/* A faint, grayscale scatter of real salvaged parts behind a section — different arrangement each
   time, so no two grounds look the same. Decorative only; kept well clear of the text column. */
type Piece = { src: string; s: CSSProperties };
const SCATTERS: Record<string, Piece[]> = {
  tools: [
    { src: "keyboard", s: { right: "-7%", bottom: "-16%", width: "42%", transform: "rotate(-8deg)" } },
    { src: "drive", s: { right: "16%", top: "-10%", width: "13%", transform: "rotate(11deg)" } },
  ],
  board: [
    { src: "gpu", s: { right: "-5%", top: "6%", width: "40%", transform: "rotate(6deg)" } },
    { src: "psu", s: { right: "22%", bottom: "-18%", width: "24%", transform: "rotate(-7deg)" } },
  ],
  net: [
    { src: "router", s: { right: "5%", bottom: "-18%", width: "26%", transform: "rotate(8deg)" } },
    { src: "monitor", s: { right: "-8%", top: "-8%", width: "34%", transform: "rotate(-5deg)" } },
  ],
  tower: [
    { src: "tower", s: { right: "-6%", top: "-8%", width: "33%", transform: "rotate(6deg)" } },
    { src: "keyboard", s: { right: "12%", bottom: "-20%", width: "34%", transform: "rotate(-10deg)" } },
  ],
  mix: [
    { src: "laptop", s: { right: "-7%", bottom: "-14%", width: "40%", transform: "rotate(-6deg)" } },
    { src: "gpu", s: { right: "22%", top: "-12%", width: "20%", transform: "rotate(10deg)" } },
  ],
};

export type ScatterKey = keyof typeof SCATTERS;

export function Scatter({ v, on = "light" }: { v: ScatterKey; on?: "light" | "dark" }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{ zIndex: 0 }}>
      {SCATTERS[v].map((p, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={`/bytecycle/${p.src}.webp`}
          alt=""
          loading="lazy"
          className="absolute"
          style={{
            opacity: on === "dark" ? 0.07 : 0.12,
            filter: on === "dark" ? "grayscale(1) brightness(2.2)" : "grayscale(1) contrast(1.05)",
            ...p.s,
          }}
        />
      ))}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  children,
  tone = "house",
  scatter,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  tone?: "house" | "navy";
  scatter?: ScatterKey;
}) {
  const navy = tone === "navy";
  return (
    <section
      className="relative overflow-hidden"
      style={navy ? { background: "var(--navy)", color: "#fff" } : { background: "var(--house)", color: "var(--ink)" }}
    >
      {scatter ? <Scatter v={scatter} on={navy ? "dark" : "light"} /> : null}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-12 sm:pb-16">
        {eyebrow ? <Eyebrow className={navy ? "!text-[color:var(--orange)]" : ""}>{eyebrow}</Eyebrow> : null}
        <h1 className="display mt-3 text-[2.5rem] leading-[0.95] sm:text-6xl lg:text-7xl max-w-[16ch]">{title}</h1>
        {children ? (
          <div className="mt-6 max-w-[42rem] text-xl sm:text-2xl" style={{ color: navy ? "#dfe3ea" : "var(--note)" }}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}

const TONES: Record<string, CSSProperties> = {
  paper: { background: "var(--house)", color: "var(--ink)" },
  surface: { background: "var(--house2)", color: "var(--ink)" },
  navy: { background: "var(--navy)", color: "#fff" },
};

export function Section({
  children,
  id,
  tone = "paper",
  scatter,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  tone?: "paper" | "surface" | "navy";
  scatter?: ScatterKey;
  className?: string;
}) {
  return (
    <section id={id} className={`relative overflow-hidden scroll-mt-24 ${className}`} style={TONES[tone]}>
      {scatter ? <Scatter v={scatter} on={tone === "navy" ? "dark" : "light"} /> : null}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">{children}</div>
    </section>
  );
}
