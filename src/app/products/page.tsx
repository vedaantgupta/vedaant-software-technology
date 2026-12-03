import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { products } from "@/data/products";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { AppIcon } from "@/components/ui/IconMap";
import { BaniyaBookMockup } from "@/components/visuals/BaniyaBookMockup";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Explore software products developed under Vedaant Software Technology, featuring Baniya Book — an all-in-one business management, GST billing, inventory, and party khata platform.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel="Our Products"
        eyebrow="Software Products"
        title="Original Software Products Developed Under Vedaant Software Technology"
        description="Alongside custom software services for clients, Vedaant Software Technology builds and maintains dedicated software products designed to solve everyday business challenges."
      />

      <section className="bg-white py-16 lg:py-24">
        <Container className="space-y-16">
          {products.map((product) => (
            <div key={product.id} className="space-y-12">
              {/* Product Hero Card */}
              <div className="overflow-hidden rounded-3xl bg-[#070D1A] p-6 text-white shadow-navy-panel sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs font-medium text-sky-300">
                        {product.category}
                      </span>
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                        {product.status}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                      {product.name}
                    </h2>
                    <p className="mt-2 font-display text-base font-medium text-sky-300">
                      {product.tagline}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {product.overview}
                    </p>

                    <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-slate-300">
                      {product.ownershipNote}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3.5">
                      <ButtonLink
                        href={product.officialUrl}
                        external
                        variant="primary"
                        size="lg"
                      >
                        Visit baniyabuk.com
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                      <Link
                        href="/contact"
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                      >
                        Ask About Baniya Book
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <BaniyaBookMockup />
                  </div>
                </div>
              </div>

              {/* Verified Capabilities */}
              <div>
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
                    Core Capabilities
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Verified Capabilities of {product.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 sm:text-base">
                    Designed for Indian merchants, retailers, and small-to-medium
                    enterprises seeking faster billing, stock visibility, and
                    dependable ledger records.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {product.verifiedFeatures.map((feature) => (
                    <div
                      key={feature.title}
                      className="rounded-2xl border border-slate-200/80 bg-[#F6F8FC] p-6 transition-colors hover:border-blue-600/30 hover:bg-white hover:shadow-card"
                    >
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-600/15 bg-white text-blue-600 shadow-2xs">
                        <AppIcon name={feature.icon} className="h-5 w-5" />
                      </div>
                      <h4 className="mt-4 font-display text-lg font-semibold text-slate-900">
                        {feature.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Practical Benefits */}
              <div className="rounded-3xl border border-slate-200/80 bg-[#F6F8FC] p-7 sm:p-9">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                      <Layers className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                      Operational Benefits for Growing Businesses
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Visit the official {product.name} website to learn more
                      about product availability and onboarding.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
                    {product.benefits.map((benefit) => (
                      <div
                        key={benefit}
                        className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-2xs"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <CtaBannerSection
        headline="Need Custom Business Software Tailored Beyond Off-the-Shelf?"
        description="Vedaant Software Technology builds both branded software products and tailored custom applications for your business workflows."
      />
    </>
  );
}
