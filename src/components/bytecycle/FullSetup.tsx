import { Section, Eyebrow, H2, Lead } from "./ui";
import XrayReveal from "./XrayReveal";

/* The goal, stated plainly: not a bare tower, but a complete, ready-to-use computer. */

const PARTS = [
  {
    base: "gpu",
    name: "Graphics card",
    p: "Runs games, video and design work, and drives the display. We fit the best working card a build can support.",
  },
  {
    base: "drive",
    name: "Storage",
    p: "A solid-state drive, so the machine boots in seconds. Wiped clean, then a fresh operating system goes on.",
  },
  {
    base: "psu",
    name: "Power supply",
    p: "Tested for safe, steady power. A bad one can take a whole build down with it, so this is never skipped.",
  },
  {
    base: "keyboard",
    name: "Keyboard",
    p: "A full keyboard, cleaned and checked key by key. Wired, so there is nothing to charge or pair.",
  },
  {
    base: "monitor",
    name: "Monitor",
    p: "A screen to see it all on. We match a working, tested monitor to every tower we hand out.",
  },
  {
    base: "router",
    name: "Internet",
    p: "If someone needs to get online, a wiped, working router goes in the box too.",
  },
];

function Glyph({ d }: { d: "monitor" | "mouse" | "sound" | "os" }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
      {d === "monitor" && (
        <>
          <rect x="6" y="8" width="28" height="18" rx="2" {...common} />
          <path d="M16 31h8M20 26v5" {...common} />
          <path d="M10 12h12" stroke="var(--orange)" strokeWidth={2.2} strokeLinecap="round" fill="none" />
        </>
      )}
      {d === "mouse" && (
        <>
          <rect x="13" y="8" width="14" height="24" rx="7" {...common} />
          <path d="M20 9v8" {...common} />
          <circle cx="20" cy="14" r="1.6" fill="var(--orange)" stroke="none" />
        </>
      )}
      {d === "sound" && (
        <>
          <rect x="9" y="7" width="14" height="26" rx="2" {...common} />
          <circle cx="16" cy="24" r="4.5" {...common} />
          <circle cx="16" cy="12" r="1.6" fill="var(--orange)" stroke="none" />
          <path d="M28 15c2 3 2 7 0 10M31 12c3.5 5 3.5 11 0 16" stroke="var(--orange)" strokeWidth={1.6} fill="none" strokeLinecap="round" />
        </>
      )}
      {d === "os" && (
        <>
          <rect x="6" y="8" width="28" height="24" rx="2" {...common} />
          <path d="M6 15h28" {...common} />
          <path d="M10 11.5h.01M13 11.5h.01" stroke="var(--ink)" strokeWidth={2} strokeLinecap="round" />
          <path d="M14 24l4 3 7-7" stroke="var(--orange)" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

const EXTRAS = [
  { d: "mouse" as const, name: "Mouse", p: "Tracks cleanly. Small thing, but the setup needs it." },
  { d: "sound" as const, name: "Sound", p: "Speakers or a tested headset for calls, class and music." },
  { d: "os" as const, name: "Set up and ready", p: "Signed in, updated, basics installed before it ships." },
];

export default function FullSetup() {
  return (
    <Section id="setup" tone="paper" scatter="board">
      <div className="max-w-[46rem]">
        <Eyebrow>What we build</Eyebrow>
        <H2 className="mt-3">A full setup, not just a box</H2>
        <Lead>
          A tower on its own is no use to anyone. Every machine we give away is a complete computer — the right
          parts inside, and everything around it to turn on and start working the same day.
        </Lead>
      </div>

      {/* Featured: the tower, X-rayed */}
      <div className="mt-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <XrayReveal base="tower" alt="A rebuilt desktop tower" ratio="16 / 15" pad="p-6 sm:p-10" />
        <div>
          <h3 className="display text-2xl sm:text-3xl">The computer itself</h3>
          <p className="mt-4 text-[1.05rem]" style={{ color: "var(--note)" }}>
            Behind the panel: a motherboard tying it together, a processor and memory to run everything, a graphics
            card, a fast SSD, a tested power supply, and cooling to keep it quiet. Every part is pulled from donated
            machines, wiped, tested, and only used if it passes.
          </p>
          <p className="mt-3 text-sm" style={{ color: "var(--note)" }}>
            Hover or tap any part to see inside it.
          </p>
        </div>
      </div>

      {/* The real parts */}
      <div className="mt-14 grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {PARTS.map((part) => (
          <article key={part.base}>
            <XrayReveal base={part.base} alt={`A rebuilt ${part.name.toLowerCase()}`} />
            <h3 className="mt-4 display text-xl">{part.name}</h3>
            <p className="mt-2 text-[0.95rem]" style={{ color: "var(--note)" }}>
              {part.p}
            </p>
          </article>
        ))}
      </div>

      {/* Everything around it */}
      <div className="mt-14 pt-10" style={{ borderTop: "1px solid var(--line)" }}>
        <h3 className="display text-xl sm:text-2xl">And everything around it</h3>
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {EXTRAS.map((e) => (
            <div
              key={e.name}
              className="lift flex gap-4 items-start p-5"
              style={{ background: "var(--core, #0e1230)", borderRadius: "var(--r-card)", color: "#eef1f5" }}
            >
              <span className="shrink-0" style={{ color: "#eef1f5" }}>
                <Glyph d={e.d} />
              </span>
              <div>
                <h4 className="font-bold" style={{ color: "#fff" }}>
                  {e.name}
                </h4>
                <p className="mt-1 text-sm" style={{ color: "rgba(223,227,234,.72)" }}>
                  {e.p}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
