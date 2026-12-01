import NavbarAuth from "@/components/NavbarAuth";
import SiteFooter from "@/components/SiteFooter";
import BytecycleHero from "@/components/bytecycle/BytecycleHero";
import { WhatWeDo, ProofBuilds, WaysToHelp } from "@/components/bytecycle/NonProfit";
import FullSetup from "@/components/bytecycle/FullSetup";

export default function HomePage() {
  return (
    <>
      <NavbarAuth />
      <BytecycleHero />
      <WhatWeDo />
      <FullSetup />
      <ProofBuilds />
      <WaysToHelp />
      <SiteFooter />
    </>
  );
}
