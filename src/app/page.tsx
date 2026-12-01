import NavbarAuth from "@/components/NavbarAuth";
import SiteFooter from "@/components/SiteFooter";
import BytecycleHero from "@/components/bytecycle/BytecycleHero";
import { WhatWeDo, ProofBuilds, WaysToHelp } from "@/components/bytecycle/NonProfit";

export default function HomePage() {
  return (
    <>
      <NavbarAuth />
      <BytecycleHero />
      <WhatWeDo />
      <ProofBuilds />
      <WaysToHelp />
      <SiteFooter />
    </>
  );
}
