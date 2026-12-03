import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for the Vedaant Software Technology informational website.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel="Privacy Policy"
        eyebrow="Legal & Transparency"
        title="Privacy Policy"
        description="How this informational website handles visitor interactions, external links, and contact communications."
      />

      <section className="bg-white py-16 lg:py-20">
        <Container className="max-w-4xl">
          <div className="mb-8 rounded-2xl border border-amber-300/70 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
            <strong>Owner Verification Notice:</strong> This policy reflects the
            current frontend-only architecture of this website. Before public
            launch or if third-party analytics, cookies, or form processors are
            enabled, the owner should review and update these terms with legal
            counsel as needed.
          </div>

          <div className="space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                1. Overview & Website Architecture
              </h2>
              <p className="mt-2">
                {siteConfig.brandName} operates this website primarily as a
                static informational showcase of our software engineering
                services, experience, and product offerings. This website does
                not include user accounts, login systems, or an internal database
                storing visitor profiles.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                2. Information You Voluntarily Provide
              </h2>
              <p className="mt-2">
                When you choose to contact us via email (
                <a
                  href={siteConfig.contact.emailHref}
                  className="font-medium text-blue-600 underline underline-offset-2"
                >
                  {siteConfig.contact.email}
                </a>
                ), phone, or WhatsApp, or if an optional third-party form
                endpoint is configured on the Contact page, any information you
                provide (such as your name, email address, company name, and
                project summary) is used solely to respond to your business
                inquiry.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                3. Cookies & Analytics
              </h2>
              <p className="mt-2">
                By default, this frontend application does not set tracking
                cookies or run third-party advertising trackers. Standard server
                or hosting infrastructure logs (such as Vercel hosting logs) may
                record basic request metadata for security and delivery
                reliability in accordance with the hosting provider&apos;s
                policies.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                4. External Websites
              </h2>
              <p className="mt-2">
                This website contains links to external websites, including{" "}
                <a
                  href={siteConfig.featuredProduct.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 underline underline-offset-2"
                >
                  baniyabuk.com
                </a>{" "}
                and WhatsApp. External sites operate under their own privacy
                practices and terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                5. Contact for Privacy Questions
              </h2>
              <p className="mt-2">
                For questions regarding this Privacy Policy or to request
                deletion of prior inquiry correspondence, contact{" "}
                {siteConfig.brandName} at{" "}
                <a
                  href={siteConfig.contact.emailHref}
                  className="font-medium text-blue-600 underline underline-offset-2"
                >
                  {siteConfig.contact.email}
                </a>{" "}
                or visit our{" "}
                <Link
                  href="/contact"
                  className="font-medium text-blue-600 underline underline-offset-2"
                >
                  Contact page
                </Link>
                .
              </p>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
