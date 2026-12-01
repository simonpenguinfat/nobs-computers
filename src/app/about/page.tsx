import type { Metadata } from "next";
import NavbarAuth from "@/components/NavbarAuth";
import SiteFooter from "@/components/SiteFooter";
import { Section, Eyebrow, H2, Lead, Btn, PageHero } from "@/components/bytecycle/ui";
import XrayReveal from "@/components/bytecycle/XrayReveal";

export const metadata: Metadata = {
  title: "About — Bytecycle",
  description: "Bytecycle is a non-profit that collects dead electronics and rebuilds the good parts into computers for people who need one.",
};

export default function AboutPage() {
  return (
    <>
      <NavbarAuth />

      <PageHero eyebrow="About Bytecycle" title="We rebuild e-waste into computers, then give them away" scatter="mix">
        Bytecycle is a non-profit. We collect dead electronics, test what&rsquo;s inside, and build the good
        parts into working PCs for students, newcomers, and anyone who can&rsquo;t easily afford one.
      </PageHero>

      <Section tone="paper" scatter="board">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="max-w-[40rem]">
            <Eyebrow>Who we are</Eyebrow>
            <H2 className="mt-3">People who already build PCs, doing it for a reason</H2>
            <p className="mt-5 text-lg" style={{ color: "var(--note)" }}>
              The people behind Bytecycle have built and repaired computers for years. We take in machines that
              were headed for the bin, strip them down, wipe every drive, and test each part on the bench. The
              ones that pass get built into complete, ready-to-use computers.
            </p>
            <p className="mt-4 text-lg" style={{ color: "var(--note)" }}>
              Nothing is sold. Every finished machine goes to a person or a community program at no cost.
            </p>
          </div>
          <XrayReveal base="tower" alt="A rebuilt desktop tower" ratio="16 / 15" pad="p-6 sm:p-10" />
        </div>
      </Section>

      <Section tone="navy" scatter="net">
        <div className="max-w-[46rem]">
          <Eyebrow className="!text-[color:var(--orange)]">Why we do it</Eyebrow>
          <H2 className="mt-3">Working parts get thrown out every day</H2>
          <p className="mt-5 text-lg sm:text-xl" style={{ color: "#dfe3ea" }}>
            A cracked screen or a dead power supply sends a whole machine to landfill, even when the processor,
            memory and drive still work fine. At the same time, plenty of people can&rsquo;t afford a computer for
            school or work. Bytecycle sits in that gap: we keep good parts in use, and put the result in the hands
            of someone who needs it.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { h: "Collected", p: "Old towers, laptops and parts, dropped off or picked up." },
            { h: "Rebuilt", p: "Wiped, tested, and assembled into complete working PCs." },
            { h: "Given", p: "Handed to people and programs that need a computer." },
          ].map((s) => (
            <div key={s.h} className="p-6" style={{ background: "rgba(255,255,255,.08)", borderRadius: "var(--r-card)" }}>
              <h3 className="display text-xl mb-2">{s.h}</h3>
              <p style={{ color: "rgba(223,227,234,.82)" }}>{s.p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface" scatter="tower">
        <div className="max-w-[46rem]">
          <Eyebrow>Get involved</Eyebrow>
          <H2 className="mt-3">It runs on donated parts and donated time</H2>
          <Lead>
            Give your old electronics a second life, chip in to keep the benches running, or come build on a bench
            day. This is a concept site while we get set up, so donations and pickups aren&rsquo;t connected yet.
          </Lead>
        </div>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <Btn href="/donate">Donate parts</Btn>
          <Btn href="/impact" variant="ghost">Where the PCs go</Btn>
        </div>
      </Section>

      <SiteFooter />
    </>
  );
}
