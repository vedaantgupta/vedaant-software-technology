import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { PortfolioBrowser } from "@/components/sections/PortfolioBrowser";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected development experience and team project contributions across healthcare, e-learning, video platforms, e-commerce marketplaces, and enterprise applications.",
  alternates: {
    canonical: "/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel="Portfolio"
        eyebrow="Selected Development Experience"
        title="Project Experience Across Diverse Digital Domains"
        description="A curated overview of software platforms, marketplaces, and enterprise tools delivered through hands-on full-stack contributions and collaborative team engineering."
      />

      <section className="bg-[#F6F8FC] py-16 lg:py-24">
        <Container>
          {/* Ownership & attribution clarity */}
          <div className="mb-10 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card lg:grid-cols-12 lg:items-center">
            <div className="flex items-start gap-3.5 lg:col-span-8">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                aria-hidden="true"
              />
              <div className="text-sm leading-relaxed text-slate-600">
                <p className="font-semibold text-slate-900">
                  Clear Distinction: Experience Contributions vs. Company Products
                </p>
                <p className="mt-1">
                  The projects listed below represent individual engineering
                  contributions and collaborative team project work across
                  previous engagements—they are not claimed as proprietary
                  products owned by Vedaant Software Technology. Interface
                  previews are illustrative representations.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-600/20 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100"
              >
                View Company Product: Baniya Book
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <PortfolioBrowser />
        </Container>
      </section>

      <CtaBannerSection
        headline="Want to Build Something Similar for Your Business?"
        description="Discuss your platform requirements with us and explore how we approach architecture, UI/UX, and delivery."
      />
    </>
  );
}
