import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { HeroSection } from "@/components/sections/HeroSection";
import { CompanyIntroSection } from "@/components/sections/CompanyIntroSection";
import { ServicesOverviewSection } from "@/components/sections/ServicesOverviewSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { FeaturedPortfolioSection } from "@/components/sections/FeaturedPortfolioSection";
import { BaniyaBookSpotlightSection } from "@/components/sections/BaniyaBookSpotlightSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FounderIntroSection } from "@/components/sections/FounderIntroSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { ContactPreviewSection } from "@/components/sections/ContactPreviewSection";

export const metadata: Metadata = {
  title: `${siteConfig.brandName} | ${siteConfig.tagline}`,
  description:
    "Vedaant Software Technology builds custom software, modern websites, scalable web applications, e-commerce systems, and Baniya Book business software.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntroSection />
      <ServicesOverviewSection />
      <TechnologiesSection />
      <IndustriesSection />
      <FeaturedPortfolioSection />
      <BaniyaBookSpotlightSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <FounderIntroSection />
      <CtaBannerSection />
      <ContactPreviewSection />
    </>
  );
}
