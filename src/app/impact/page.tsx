import type { Metadata } from "next";
import Link from "next/link";
import NavbarAuth from "@/components/NavbarAuth";
import SiteFooter from "@/components/SiteFooter";

const NAVY = "#1c2452";
const ORANGE = "#ffb24d";
const INK = "#13161c";

export const metadata: Metadata = {
  title: "Where your PC goes — Bytecycle",
  description: "Who receives the computers we rebuild, and what we do beyond the build.",
};

const RECIPIENTS = [
  { h: "Schools and classrooms", p: "Students who share one computer at home, or have none, and need their own for schoolwork." },
  { h: "Seniors’ homes", p: "Residents staying in touch with family, joining video calls, and managing appointments." },
  { h: "Newcomer and settlement programs", p: "People rebuilding a life in a new country, where almost everything starts with a job search online." },
  { h: "Community centres and libraries", p: "Shared machines anyone can walk in and use." },
  { h: "Families on tight budgets", p: "A first computer for homework, bills, and staying connected." },
  { h: "Job-seekers and training programs", p: "Applications, résumés, and online courses that are hard to do on a phone." },
];

const BEYOND = [
  { h: "Pickup and collection", p: "We come to you for larger batches, or you drop off small ones." },
  { h: "Secure data wiping", p: "Every drive is wiped before anything is reused. Nobody sees what was on it." },
  { h: "Testing and repair", p: "We find what still works, replace what doesn’t, and run each machine under load." },
  { h: "A fresh start", p: "A clean operating system and the basics, so it’s ready the moment it’s handed over." },
  { h: "Delivery and setup", p: "We help get each computer plugged in and working where it’s going." },
  { h: "Getting-started help", p: "Simple, patient help for someone using a computer for the first time." },
  { h: "Responsible recycling", p: "Whatever we genuinely can’t reuse goes to a proper recycler, not a landfill." },
];

export default function ImpactPage() {
  return (
    <>
      <NavbarAuth />

      <section style={{ background: NAVY, color: "#fff" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: ORANGE }}>
            Where it goes
          </p>
          <h1 className="mt-4 text-4xl sm:text-6xl display font-extrabold tracking-tight max-w-[16ch]">
            A second-hand part becomes someone&rsquo;s computer
          </h1>
          <p className="mt-5 text-lg max-w-[42rem]" style={{ color: "#dfe3ea" }}>
            Every machine we rebuild is given away, not sold. Here&rsquo;s who receives them, and the parts of
            the work that happen before and after the build.
          </p>
        </div>
      </section>

      <section className="bg-[#c9ced6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <h2 className="text-3xl sm:text-4xl display font-extrabold tracking-tight text-neutral-950">
            Who receives them
          </h2>
          <p className="mt-3 text-neutral-600 max-w-[44rem]">
            These are the kinds of places and people our computers are built for. If you run a program that
            could use them, get in touch.
          </p>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RECIPIENTS.map((r) => (
              <div key={r.h} className="rounded-2xl border border-border p-6 bg-white">
                <h3 className="font-extrabold text-lg text-neutral-950">{r.h}</h3>
                <p className="mt-2 text-neutral-600 text-[.975rem]">{r.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#d7dadf]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <h2 className="text-3xl sm:text-4xl display font-extrabold tracking-tight text-neutral-950 max-w-[20ch]">
            Beyond the build
          </h2>
          <p className="mt-3 text-neutral-600 max-w-[44rem]">
            Building the computer is the middle of the job. Most of the work is on either side of it.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {BEYOND.map((b, i) => (
              <div
                key={b.h}
                className="flex gap-4 py-5 border-t border-border"
                style={i < 2 ? { borderColor: INK } : undefined}
              >
                <div
                  className="shrink-0 w-9 h-9 rounded-[10px] grid place-items-center font-extrabold text-sm"
                  style={{ background: ORANGE, color: INK }}
                >
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-bold text-neutral-950">{b.h}</h3>
                  <p className="mt-1 text-neutral-600 text-[.975rem]">{b.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#c9ced6] border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 flex flex-wrap items-center gap-4">
          <h2 className="text-2xl sm:text-3xl display font-extrabold tracking-tight text-neutral-950 mr-auto max-w-[22ch]">
            Got old electronics? They could be the next one.
          </h2>
          <Link
            href="/donate"
            className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-[10px] font-semibold"
            style={{ background: ORANGE, color: INK }}
          >
            Donate parts
          </Link>
          <Link
            href="/credits"
            className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-[10px] font-semibold text-neutral-950"
            style={{ boxShadow: `inset 0 0 0 2px ${INK}` }}
          >
            Get your supporter card
          </Link>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
