import NavbarAuth from "@/components/NavbarAuth";
import BuildGallery from "@/components/BuildGallery";
import SiteFooter from "@/components/SiteFooter";
import {
  HomeFAQ,
  HomeFinalCTA,
  HomeHowItWorks,
  HomePromises,
  HomeServices,
  HomeTesting,
  HomeWhatYouProvide,
} from "@/components/home/HomeSections";
import { getShowcaseBuilds } from "@/lib/showcase-builds";
import BytecycleHero from "@/components/bytecycle/BytecycleHero";

export default async function HomePage() {
  const builds = await getShowcaseBuilds();

  return (
    <>
      <NavbarAuth />

      <BytecycleHero />

      <HomePromises />
      <HomeHowItWorks />
      <HomeServices />
      <div id="builds" className="scroll-mt-24">
        <BuildGallery builds={builds} />
      </div>
      <HomeWhatYouProvide />
      <HomeTesting />
      <HomeFAQ />
      <HomeFinalCTA />
      <SiteFooter />
    </>
  );
}
