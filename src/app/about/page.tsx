import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Eye, Target } from "lucide-react";
import { companyStory, whyChooseUsPillars } from "@/data/company";
import { siteConfig } from "@/lib/site-config";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { FounderIntroSection } from "@/components/sections/FounderIntroSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AppIcon } from "@/components/ui/IconMap";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Vedaant Software Technology—a founder-led software development brand in India building custom software, web applications, and Baniya Book.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel="About Us"
        eyebrow="About Vedaant Software Technology"
        title="Software Engineering Grounded in Business Reality"
        description={companyStory.intro}
      />

      {/* Our Story, Vision & Mission */}
      <section className="border-b border-slate-200/70 bg-white py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Story"
                title="From Hands-On Full-Stack Craft to Branded Software Products"
              />
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                {companyStory.story}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {companyStory.approach}
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50"
                >
                  Explore Baniya Book
                </Link>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <div className="rounded-2xl border border-slate-200/80 bg-[#F6F8FC] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Our Vision
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {companyStory.vision}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-[#F6F8FC] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#070D1A] text-sky-300">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Our Mission
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {companyStory.mission}
                </p>
              </div>

              <div className="rounded-2xl border border-blue-600/15 bg-blue-50/70 p-6">
                <div className="flex items-center gap-3">
                  <Compass className="h-5 w-5 text-blue-600" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Guiding Brand Promise
                  </h2>
                </div>
                <p className="mt-2 font-display text-sm font-medium text-blue-800">
                  {siteConfig.tagline} — {siteConfig.supportingTagline}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values & Engineering Approach */}
      <section className="bg-[#F6F8FC] py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Values & Approach"
            title="Principles Guiding Every Software Engagement"
            description="We uphold clarity, honest technical guidance, and maintainable architecture across both client engineering work and our own software products."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUsPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-600/15 bg-blue-50 text-blue-600">
                  <AppIcon name={pillar.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <TechnologiesSection />
      <IndustriesSection />
      <FounderIntroSection />
      <CtaBannerSection
        headline="Looking for a Reliable Technology Partner?"
        description="Share your software requirements, website goals, or product ideas with Vedaant Software Technology."
      />
    </>
  );
}
