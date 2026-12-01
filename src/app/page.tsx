import NavbarAuth from "@/components/NavbarAuth";
import SiteFooter from "@/components/SiteFooter";
import BytecycleHero from "@/components/bytecycle/BytecycleHero";
import { WhatWeDo, ProofBuilds, WaysToHelp } from "@/components/bytecycle/NonProfit";
import FullSetup from "@/components/bytecycle/FullSetup";
import AnatomyScanner from "@/components/bytecycle/AnatomyScanner";

export default function HomePage() {
  return (
    <>
      <NavbarAuth />
      <BytecycleHero />
      <WhatWeDo />
      <AnatomyScanner />
      <FullSetup />
      <ProofBuilds />
      <WaysToHelp />
      <SiteFooter />
    </>
  );
}
