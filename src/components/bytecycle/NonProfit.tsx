import Link from "next/link";

const NAVY = "#1c2452";
const ORANGE = "#ffb24d";
const INK = "#13161c";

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
    <section id="how" className="scroll-mt-24 bg-white border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-950 max-w-[18ch]">
          What we do
        </h2>
        <p className="mt-5 text-neutral-600 text-lg max-w-[40rem]">
          Working electronics get thrown out every day. We take them in, test what&rsquo;s inside, and turn
          the good parts into computers for students, newcomers, and anyone who can&rsquo;t easily afford one.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-11">
          {STEPS.map((s) => (
            <div key={s.n} className="pt-5 border-t-[3px]" style={{ borderColor: INK }}>
              <div className="font-extrabold text-lg" style={{ color: NAVY }}>
                {s.n}
              </div>
              <h3 className="mt-2.5 mb-2 text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-950">
                {s.h}
              </h3>
              <p className="text-neutral-600">{s.p}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 pt-10 border-t border-border">
          <div>
            <h4 className="font-bold mb-1.5 text-neutral-950">What we take</h4>
            <ul className="text-neutral-600">
              <li className="py-1.5">Desktop towers and laptops</li>
              <li className="py-1.5">Graphics cards, memory, drives</li>
              <li className="py-1.5">Routers, keyboards, mice, cables</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-1.5 text-neutral-950">Please don&rsquo;t send</h4>
            <ul className="text-neutral-600">
              <li className="py-1.5">Swollen or leaking batteries</li>
              <li className="py-1.5">CRT screens, printers and toner</li>
              <li className="py-1.5">Fridges, microwaves, smoke detectors</li>
            </ul>
            <p className="mt-2 text-neutral-500 text-sm">Your local depot takes these safely.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProofBuilds() {
  return (
    <section id="builds" className="scroll-mt-24 bg-neutral-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-950">
          Our builders know PCs
        </h2>
        <p className="mt-4 text-neutral-600 max-w-[44rem]">
          The people behind Bytecycle build and test computers for real. These two weren&rsquo;t made from
          e-waste, but they show the kind of work that goes into every machine we give away.
        </p>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {BUILDS.map((b) => (
            <article
              key={b.title}
              className="bg-white rounded-2xl border border-border p-6 sm:p-8"
            >
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-950">
                {b.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-500">An example of our work</p>
              <p className="mt-3 text-neutral-600">{b.blurb}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {b.specs.map((sp) => (
                  <li
                    key={sp}
                    className="px-3 py-1.5 rounded-md text-sm font-semibold text-neutral-800 bg-neutral-100"
                  >
                    {sp}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WaysToHelp() {
  return (
    <section id="help" className="scroll-mt-24" style={{ background: NAVY, color: "#fff" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Ways to help</h2>
        <p className="mt-4 text-[#dfe3ea] max-w-[40rem]">
          Every machine we give away is paid for by people who pitch in. Here&rsquo;s how you can.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {WAYS.map((w) => (
            <div key={w.h} className="rounded p-6 sm:p-7" style={{ background: "rgba(255,255,255,.08)" }}>
              <h3 className="text-xl font-extrabold tracking-tight mb-2">{w.h}</h3>
              <p style={{ color: "rgba(223,227,234,.8)" }}>{w.p}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3.5 items-center">
          <Link
            href="/donate"
            className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full font-semibold"
            style={{ background: ORANGE, color: INK }}
          >
            Donate
          </Link>
          <Link
            href="/credits"
            className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full font-semibold"
            style={{ color: "#fff", boxShadow: "inset 0 0 0 2px rgba(255,255,255,.35)" }}
          >
            Get your supporter card
          </Link>
          <span className="text-sm max-w-[30rem]" style={{ color: "rgba(201,206,214,.7)" }}>
            Donations and pickups aren&rsquo;t connected through this page yet. It&rsquo;s a concept site while we get set up.
          </span>
        </div>
      </div>
    </section>
  );
}
