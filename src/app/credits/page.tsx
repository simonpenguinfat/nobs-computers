import type { Metadata } from "next";
import NavbarAuth from "@/components/NavbarAuth";
import SiteFooter from "@/components/SiteFooter";
import CreditsCard from "@/components/bytecycle/CreditsCard";

export const metadata: Metadata = {
  title: "Credits — Bytecycle",
  description: "Donate parts and share your second-life supporter card.",
};

export default function CreditsPage() {
  return (
    <>
      <NavbarAuth />
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <h1 className="text-3xl sm:text-5xl display font-extrabold tracking-tight text-neutral-950 max-w-[20ch]">
          You gave old tech a second life
        </h1>
        <p className="mt-4 text-neutral-600 text-lg max-w-[42rem]">
          Donate parts and you get this. Put your name on it, screenshot it, and tag us &mdash; so the next
          person knows where their old gear can go. It&rsquo;s on the Credits link while we&rsquo;re testing;
          normally you reach it after you donate.
        </p>
        <div className="mt-10 sm:mt-14">
          <CreditsCard />
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
