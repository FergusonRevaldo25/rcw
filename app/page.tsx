import HeroBanner from "@/components/HeroBanner";
import BudgetBar from "@/components/BudgetBar";
import BuildDemo from "@/components/BuildDemo";
import ClientSitesCarousel from "@/components/ClientSitesCarousel";
import ProcessSteps from "@/components/ProcessSteps";
import FeaturedProjects from "@/components/FeaturedProjects";
import MobileAppsSection from "@/components/MobileAppsSection";
import MascotSticker from "@/components/MascotSticker";
import TopRightMascotPeek from "@/components/TopRightMascotPeek";
import Script from "next/script";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Custom Website Design & Development | RCW Cape Town" },
  description:
    "Get a custom website for your South African business. Explore clear starting prices, see real projects, and request a quote from RCW in Cape Town.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HeroBanner />
      <BudgetBar />
      <BuildDemo />
      <ClientSitesCarousel />
      <ProcessSteps />
      <FeaturedProjects />
      <MobileAppsSection />
      <MascotSticker />
      <TopRightMascotPeek />

      <Script
        src="/rcw-runner.js"
        data-href="https://rcw-eta.vercel.app"
        strategy="afterInteractive"
      />
    </>
  );
}
