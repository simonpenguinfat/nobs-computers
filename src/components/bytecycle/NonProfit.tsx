import { Section, Eyebrow, H2, Lead, Btn, Card } from "./ui";

const STEPS = [
  {
    n: "1",
    h: "Collect",
    p: "Drop off old electronics or book a pickup. Towers, laptops, graphics cards, drives, routers, keyboards and cables, working or dead.",
  },
  {
    n: "2",
    h: "Rebuild",
    p: "We strip each machine down, wipe every drive, test the parts, and build working computers from the ones that pass.",
  },
  {
    n: "3",
    h: "Give",
    p: "Finished machines go to people and community programs that need them, at no cost.",
  },
];

const BUILDS = [
  {
    title: "Ryzen 5 + RX 5600XT",
    specs: ["Ryzen 5", "RX 5600XT", "16GB DDR4", "512GB NVMe", "Fresh Win11 install"],
    blurb:
      "A clean, well-balanced build — smooth 1080p and solid 1440p. The kind of machine we put together from salvaged parts.",
  },
  {
    title: "Ryzen 5 2600 + RX 5600XT",
    specs: ["Ryzen 5 2600", "RX 5600XT", "16GB DDR4", "512GB NVMe", "Fresh Win11 install"],
    blurb:
      "Reliable everyday gaming and schoolwork. Tested and quiet, ready to hand to someone who needs it.",
  },
];

const WAYS = [
  {
    h: "Donate",
    p: "Money keeps the benches running: storage drives, thermal paste, operating-system licences and shipping. It all goes into machines.",
  },
  {
    h: "Give your electronics",
    p: "Clear out a closet. An old computer you’ll never use again becomes someone’s first PC.",
  },
  {
    h: "Volunteer",
    p: "Know your way around a PC, or want to learn? Come build, test, or sort on a bench day.",
  },
];

export function WhatWeDo() {
  return (
    <Section id="how" tone="paper" scatter="tools">
      <div className="max-w-[46rem]">
        <Eyebrow>What we do</Eyebrow>
        <H2 className="mt-3">Dead electronics in, working computers out</H2>
        <Lead>
          Working electronics get thrown out every day. We take them in, test what&rsquo;s inside, and turn the
          good parts into computers for students, newcomers, and anyone who can&rsquo;t easily afford one.
        </Lead>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-11">
        {STEPS.map((s) => (
          <div key={s.n} className="pt-5" style={{ borderTop: "3px solid var(--ink)" }}>
            <div className="display text-lg" style={{ color: "var(--navy)" }}>
              {s.n}
            </div>
            <h3 className="mt-2.5 mb-2 display text-2xl">{s.h}</h3>
            <p style={{ color: "var(--note)" }}>{s.p}</p>
          </div>
        ))}
      </div>
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 pt-10" style={{ borderTop: "1px solid var(--line)" }}>
        <div>
          <h4 className="font-bold mb-1.5" style={{ color: "var(--ink)" }}>What we take</h4>
          <ul style={{ color: "var(--note)" }}>
            <li className="py-1.5">Desktop towers and laptops</li>
            <li className="py-1.5">Graphics cards, memory, drives</li>
            <li className="py-1.5">Routers, keyboards, mice, cables</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-1.5" style={{ color: "var(--ink)" }}>Please don&rsquo;t send</h4>
          <ul style={{ color: "var(--note)" }}>
            <li className="py-1.5">Swollen or leaking batteries</li>
            <li className="py-1.5">CRT screens, printers and toner</li>
            <li className="py-1.5">Fridges, microwaves, smoke detectors</li>
          </ul>
          <p className="mt-2 text-sm" style={{ color: "var(--note)" }}>Your local depot takes these safely.</p>
        </div>
      </div>
    </Section>
  );
}

export function ProofBuilds() {
  return (
    <Section id="builds" tone="surface" scatter="tower">
      <div className="max-w-[46rem]">
        <Eyebrow>Proof</Eyebrow>
        <H2 className="mt-3">Our builders know PCs</H2>
        <Lead>
          The people behind Bytecycle build and test computers for real. These two weren&rsquo;t made from
          e-waste, but they show the kind of work that goes into every machine we give away.
        </Lead>
      </div>
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        {BUILDS.map((b) => (
          <Card key={b.title} as="article" className="lift">
            <h3 className="display text-2xl">{b.title}</h3>
            <p className="mt-1 text-sm" style={{ color: "var(--note)" }}>An example of our work</p>
            <p className="mt-3" style={{ color: "var(--note)" }}>{b.blurb}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {b.specs.map((sp) => (
                <li
                  key={sp}
                  className="px-3 py-1.5 text-sm font-semibold"
                  style={{ color: "var(--ink)", background: "var(--house2)", borderRadius: "8px" }}
                >
                  {sp}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function WaysToHelp() {
  return (
    <Section id="help" tone="navy" scatter="net">
      <div className="max-w-[46rem]">
        <Eyebrow>Get involved</Eyebrow>
        <H2 className="mt-3">Ways to help</H2>
        <p className="mt-5 text-lg sm:text-xl max-w-[42rem]" style={{ color: "#dfe3ea" }}>
          Every machine we give away is paid for by people who pitch in. Here&rsquo;s how you can.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
        {WAYS.map((w) => (
          <div key={w.h} className="p-6 sm:p-7" style={{ background: "rgba(255,255,255,.08)", borderRadius: "var(--r-card)" }}>
            <h3 className="display text-xl mb-2">{w.h}</h3>
            <p style={{ color: "rgba(223,227,234,.82)" }}>{w.p}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3.5 items-center">
        <Btn href="/donate">Donate</Btn>
        <Btn href="/credits" variant="ghost" tone="light">Get your supporter card</Btn>
        <span className="text-sm max-w-[30rem]" style={{ color: "rgba(201,206,214,.72)" }}>
          Donations and pickups aren&rsquo;t connected through this page yet. It&rsquo;s a concept site while we get set up.
        </span>
      </div>
    </Section>
  );
}
