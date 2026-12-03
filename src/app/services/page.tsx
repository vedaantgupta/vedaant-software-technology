import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { Container } from "@/components/ui/Container";
import { AppIcon } from "@/components/ui/IconMap";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore custom software development, website development, web applications, e-commerce, business management software, API integration, UI/UX design, and maintenance services.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel="Services"
        eyebrow="Engineering Services"
        title="Software, Web & Digital Engineering Services Built for Long-Term Value"
        description="From custom business software and PHP / Laravel web applications to responsive websites and Shopify or WordPress commerce, every service is structured around real business outcomes."
      >
        <div className="flex flex-wrap gap-2">
          {services.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:bg-white/10 hover:text-white"
            >
              {service.shortTitle ?? service.title}
            </a>
          ))}
        </div>
      </PageHeaderBanner>

      {/* Detailed services list */}
      <section className="bg-white py-16 lg:py-24">
        <Container className="space-y-10">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-3xl border border-slate-200/80 bg-[#F6F8FC] p-6 shadow-card sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left overview */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#070D1A] text-sky-300">
                      <AppIcon name={service.icon} className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
                      0{index + 1} / Capability
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.description}
                  </p>

                  <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Development Approach
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {service.approach}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      Discuss This Service
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Right use cases & benefits */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      Business Use Cases
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm text-slate-600">
                      {service.useCases.map((useCase) => (
                        <li key={useCase} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                            aria-hidden="true"
                          />
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      Key Benefits
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm text-slate-600">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <ProcessSection />
      <CtaBannerSection
        headline="Need a Custom Scope or Technical Estimate?"
        description="Tell us about your project requirements and we will outline a practical architecture and execution plan."
      />
    </>
  );
}
