import type { Metadata } from "next";
import NavbarAuth from "@/components/NavbarAuth";
import SiteFooter from "@/components/SiteFooter";
import { Section, Eyebrow, H2, Btn, PageHero } from "@/components/bytecycle/ui";

export const metadata: Metadata = {
  title: "Team — Bytecycle",
  description: "The people who rebuild e-waste into computers at Bytecycle.",
};

const TEAM = [
  {
    name: "Ricky",
    handle: "r1ck9",
    role: "Builder",
    blurb: "Builds and tests the machines and keeps the site running.",
  },
  {
    name: "Simon",
    handle: "simonpenguinfat",
    role: "Builder & maintainer",
    blurb: "Maintains the code and helps rebuild and sort the parts that come in.",
  },
];

export default function TeamPage() {
  return (
    <>
      <NavbarAuth />

      <PageHero eyebrow="Team" title="The people on the benches" scatter="mix">
        A small group that already builds and repairs PCs, doing it to keep good parts out of landfill. Find
        us on GitHub below.
      </PageHero>

      <Section tone="paper" scatter="tools">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {TEAM.map((m) => (
            <a
              key={m.handle}
              href={`https://github.com/${m.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="lift bg-white p-6 sm:p-7 flex items-center gap-5"
              style={{ border: "1px solid var(--line)", borderRadius: "var(--r-card)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://github.com/${m.handle}.png?size=200`}
                alt={`${m.name} on GitHub`}
                width={88}
                height={88}
                loading="lazy"
                className="shrink-0 rounded-2xl"
                style={{ width: 88, height: 88, background: "var(--house)" }}
              />
              <div className="min-w-0">
                <h3 className="display text-2xl leading-none">{m.name}</h3>
                <p className="mt-1.5 text-sm font-semibold" style={{ color: "var(--orange-ink)" }}>
                  {m.role}
                </p>
                <p className="mt-2 text-[0.95rem]" style={{ color: "var(--note)" }}>
                  {m.blurb}
                </p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: "var(--ink)" }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                  @{m.handle}
                </p>
              </div>
            </a>
          ))}
        </div>
      </Section>

      <Section tone="surface" scatter="board">
        <div className="max-w-[46rem]">
          <Eyebrow>Lend a hand</Eyebrow>
          <H2 className="mt-3">Want to build with us?</H2>
          <p className="mt-5 text-lg" style={{ color: "var(--note)" }}>
            Know your way around a PC, or want to learn? Come build, test, or sort on a bench day — or give the
            parts we rebuild from.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Btn href="/donate">Donate parts</Btn>
            <Btn href="/about" variant="ghost">About Bytecycle</Btn>
          </div>
        </div>
      </Section>

      <SiteFooter />
    </>
  );
}
