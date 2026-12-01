import type { Metadata } from "next";
import Link from "next/link";
import NavbarAuth from "@/components/NavbarAuth";
import SiteFooter from "@/components/SiteFooter";

const NAVY = "#1c2452";
const ORANGE = "#ffb24d";
const INK = "#13161c";

export const metadata: Metadata = {
  title: "Donate parts — Bytecycle",
  description: "Give your old electronics a second life. What we take, how to donate, and what happens to it.",
};

const TAKE = [
  "Desktop towers and laptops (working or dead)",
  "Graphics cards, memory, and processors",
  "Hard drives and SSDs",
  "Power supplies, fans, and coolers",
  "Routers, keyboards, mice, and cables",
  "Monitors in working condition",
];

const SKIP = [
  "Swollen or leaking batteries",
  "CRT (tube) screens and TVs",
  "Printers and toner",
  "Fridges, microwaves, and large appliances",
  "Smoke detectors",
];

const JOURNEY = [
  { h: "Wiped", p: "Every drive is erased before anything else happens. Whatever was on it is gone." },
  { h: "Tested", p: "We check each part and keep the ones that still work." },
  { h: "Rebuilt", p: "Good parts from several machines become one working computer." },
  { h: "Given", p: "It goes to a student, a family, or a program that needs it, at no cost." },
  { h: "Recycled", p: "Anything we can’t reuse goes to a proper recycler." },
];

export default function DonatePage() {
  return (
    <>
      <NavbarAuth />

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#b26a00" }}>
            Donate parts
          </p>
          <h1 className="mt-4 text-4xl sm:text-6xl display font-extrabold tracking-tight text-neutral-950 max-w-[15ch]">
            Give your old tech a second life
          </h1>
          <p className="mt-5 text-neutral-600 text-lg max-w-[42rem]">
            That drawer of dead electronics is someone&rsquo;s next computer. Bring it in or book a pickup, and
            we&rsquo;ll do the rest. You can put your name on a supporter card when you&rsquo;re done.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#how-to"
              className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-[10px] font-semibold"
              style={{ background: ORANGE, color: INK }}
            >
              How to donate
            </a>
            <Link
              href="/credits"
              className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-[10px] font-semibold text-neutral-950"
              style={{ boxShadow: `inset 0 0 0 2px ${INK}` }}
            >
              Get your supporter card
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-neutral-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <div>
            <h2 className="text-2xl sm:text-3xl display font-extrabold tracking-tight text-neutral-950">What we take</h2>
            <ul className="mt-5">
              {TAKE.map((t) => (
                <li key={t} className="py-2.5 border-t border-border text-neutral-700">{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl display font-extrabold tracking-tight text-neutral-950">Please don&rsquo;t send</h2>
            <ul className="mt-5">
              {SKIP.map((t) => (
                <li key={t} className="py-2.5 border-t border-border text-neutral-600">{t}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-neutral-500">
              These need special handling. Your local depot or municipal e-waste program takes them safely.
            </p>
          </div>
        </div>
      </section>

      <section id="how-to" className="scroll-mt-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <h2 className="text-3xl sm:text-4xl display font-extrabold tracking-tight text-neutral-950">How to donate</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-border p-7">
              <h3 className="font-extrabold text-lg text-neutral-950">Drop it off</h3>
              <p className="mt-2 text-neutral-600">
                Small amounts are easiest to drop off. Leave the screws in and bring the cables if you still
                have them.
              </p>
            </div>
            <div className="rounded-2xl border border-border p-7">
              <h3 className="font-extrabold text-lg text-neutral-950">Book a pickup</h3>
              <p className="mt-2 text-neutral-600">
                Clearing out an office or a class set? We&rsquo;ll arrange to come and collect a larger batch.
              </p>
            </div>
          </div>

          <h2 className="mt-16 text-3xl sm:text-4xl display font-extrabold tracking-tight text-neutral-950">
            What happens to your donation
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {JOURNEY.map((s, i) => (
              <div key={s.h} className="pt-4 border-t-[3px]" style={{ borderColor: i === 4 ? ORANGE : INK }}>
                <div className="font-extrabold" style={{ color: NAVY }}>{i + 1}</div>
                <h3 className="mt-1.5 font-bold text-neutral-950">{s.h}</h3>
                <p className="mt-1 text-sm text-neutral-600">{s.p}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-neutral-500 max-w-[40rem]">
            Drop-off and pickup aren&rsquo;t booked through this page yet — it&rsquo;s a concept site while we get set
            up. Curious where the finished computers go? See{" "}
            <Link href="/impact" className="underline text-neutral-800">where your PC goes</Link>.
          </p>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
