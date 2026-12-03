import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { solutionDomains } from "@/data/solutions";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { Container } from "@/components/ui/Container";
import { AppIcon } from "@/components/ui/IconMap";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Domain-focused software solutions for healthcare, e-learning, video platforms, e-commerce, enterprise management, business operations, and custom digital platforms.",
  alternates: {
    canonical: "/solutions",
  },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel="Solutions"
        eyebrow="Industry & Domain Solutions"
        title="Practical Software Architecture Tailored to Your Domain"
        description="Explore how custom engineering and structured web platforms solve recurring operational bottlenecks across key industries."
      />

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="mb-10 flex items-start gap-3 rounded-2xl border border-blue-600/15 bg-blue-50/70 px-5 py-4 text-sm leading-relaxed text-slate-700">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
              aria-hidden="true"
            />
            <p>
              <span className="font-semibold text-slate-900">
                Custom-Engineered vs. Ready Products:{" "}
              </span>
              The domain solutions below highlight how Vedaant Software Technology
              designs custom software tailored to each industry&apos;s workflows.
              For ready-to-use business billing, inventory, and ledger software,
              explore our flagship product{" "}
              <Link
                href="/products"
                className="font-semibold text-blue-700 underline underline-offset-2"
              >
                Baniya Book
              </Link>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {solutionDomains.map((domain) => (
              <article
                key={domain.id}
                id={domain.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F6F8FC] p-7 shadow-card sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#070D1A] text-sky-300">
                      <AppIcon name={domain.icon} className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-slate-900">
                        {domain.title}
                      </h2>
                      <p className="text-xs font-medium text-slate-500">
                        {domain.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {domain.overview}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                        Problems Software Solves
                      </h3>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                        {domain.problemsSolved.map((problem) => (
                          <li key={problem} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                              aria-hidden="true"
                            />
                            <span>{problem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                        Architecture Capabilities
                      </h3>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                        {domain.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {domain.recommendedServices.map((rec) => (
                      <span
                        key={rec}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700"
                      >
                        {rec}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Plan Solution
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBannerSection
        headline="Have a Specific Industry Workflow to Digitize?"
        description="Share your operational challenge and we will help structure a practical digital platform around it."
      />
    </>
  );
}
