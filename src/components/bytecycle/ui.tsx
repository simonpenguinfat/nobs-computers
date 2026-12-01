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
  return <p className={`mt-5 text-lg sm:text-xl max-w-[42rem] ${className}`} style={{ color: "var(--note)" }}>{children}</p>;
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
export function PageHero({
  eyebrow,
  title,
  children,
  tone = "house",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  tone?: "house" | "navy";
}) {
  const navy = tone === "navy";
  return (
    <section style={navy ? { background: "var(--navy)", color: "#fff" } : { background: "var(--house)", color: "var(--ink)" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-12 sm:pb-16">
        {eyebrow ? <Eyebrow className={navy ? "!text-[color:var(--orange)]" : ""}>{eyebrow}</Eyebrow> : null}
        <h1 className="display mt-3 text-[2.5rem] leading-[0.95] sm:text-6xl lg:text-7xl max-w-[16ch]">{title}</h1>
        {children ? (
          <div className="mt-6 max-w-[42rem] text-lg sm:text-xl" style={{ color: navy ? "#dfe3ea" : "var(--note)" }}>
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
  className = "",
}: {
  children: ReactNode;
  id?: string;
  tone?: "paper" | "surface" | "navy";
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`} style={TONES[tone]}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">{children}</div>
    </section>
  );
}
