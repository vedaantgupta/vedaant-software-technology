import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "General website terms of use for Vedaant Software Technology.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel="Terms & Conditions"
        eyebrow="Legal & Usage"
        title="Terms & Conditions"
        description="General terms governing the use of the Vedaant Software Technology website."
      />

      <section className="bg-white py-16 lg:py-20">
        <Container className="max-w-4xl">
          <div className="mb-8 rounded-2xl border border-amber-300/70 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
            <strong>Business & Legal Review Notice:</strong> These general
            website terms cover informational browsing only. Specific project
            deliverables, timelines, pricing, warranties, or service-level
            terms are governed exclusively by separate written agreements
            reviewed and approved by the business owner.
          </div>

          <div className="space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                1. Informational Purpose
              </h2>
              <p className="mt-2">
                All content on this website is provided by {siteConfig.brandName}{" "}
                for general informational purposes regarding software
                development services, technical capabilities, past project
                contributions, and the Baniya Book software product. Nothing on
                this website constitutes a binding offer, service guarantee, or
                contractual commitment.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                2. Intellectual Property & Portfolio Attribution
              </h2>
              <p className="mt-2">
                Original brand text, layout designs, and graphics created for{" "}
                {siteConfig.brandName} remain the property of{" "}
                {siteConfig.brandName}. Selected portfolio entries describe
                professional engineering experience and team contributions;
                third-party project names and trademarks belong to their
                respective owners.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                3. External Links & Third-Party Platforms
              </h2>
              <p className="mt-2">
                Links to external destinations—such as{" "}
                <a
                  href={siteConfig.featuredProduct.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 underline underline-offset-2"
                >
                  baniyabuk.com
                </a>{" "}
                or WhatsApp—are provided for convenience. Separate terms and
                policies may apply on those platforms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                4. Project Engagements
              </h2>
              <p className="mt-2">
                Any software development, website, or consulting engagement with{" "}
                {siteConfig.brandName} is subject to mutually agreed written
                scope, milestones, and commercial terms established directly
                with the client.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                5. Contact
              </h2>
              <p className="mt-2">
                If you have questions about these Terms & Conditions, please
                reach out via our{" "}
                <Link
                  href="/contact"
                  className="font-medium text-blue-600 underline underline-offset-2"
                >
                  Contact page
                </Link>{" "}
                or email{" "}
                <a
                  href={siteConfig.contact.emailHref}
                  className="font-medium text-blue-600 underline underline-offset-2"
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
