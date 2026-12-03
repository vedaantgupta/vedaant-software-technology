import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { ContactInquiryClient } from "@/components/sections/ContactInquiryClient";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Vedaant Software Technology in India by email, phone, or WhatsApp to discuss custom software, web application development, websites, or Baniya Book.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel="Contact Us"
        eyebrow="Business Inquiries"
        title="Let's Discuss Your Next Software or Web Project"
        description="Whether you need custom business software, a modern corporate website, a scalable web application, or have questions about Baniya Book, reach out directly through your preferred channel."
      />

      <section className="bg-[#F6F8FC] py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left contact channels */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-7">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Direct Contact Details
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Connect directly with {siteConfig.brandName} for project
                  discussions, technical consultations, or product questions.
                </p>

                <div className="mt-6 space-y-4">
                  <a
                    href={siteConfig.contact.emailHref}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-[#F6F8FC] p-4 transition-colors hover:border-blue-600/30 hover:bg-blue-50/40"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-semibold text-slate-900">
                        Email
                      </div>
                      <div className="mt-0.5 break-all text-sm text-blue-700">
                        {siteConfig.contact.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={siteConfig.contact.phoneHref}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-[#F6F8FC] p-4 transition-colors hover:border-blue-600/30 hover:bg-blue-50/40"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#070D1A] text-sky-300">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-display text-sm font-semibold text-slate-900">
                        Phone
                      </div>
                      <div className="mt-0.5 text-sm text-slate-700">
                        {siteConfig.contact.phoneDisplay}
                      </div>
                    </div>
                  </a>

                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 rounded-xl border border-emerald-600/20 bg-emerald-50/60 p-4 transition-colors hover:border-emerald-600/40 hover:bg-emerald-50"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                      <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-slate-900">
                          WhatsApp
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-emerald-700"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-0.5 text-sm text-emerald-800">
                        Message {siteConfig.contact.phoneDisplay} on WhatsApp
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-[#F6F8FC] p-4">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-700">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-display text-sm font-semibold text-slate-900">
                        Country
                      </div>
                      <div className="mt-0.5 text-sm text-slate-700">
                        {siteConfig.contact.country}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Helpful Details to Share
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>• What type of website, software, or web app you need</li>
                  <li>• Key workflows, user roles, or integrations involved</li>
                  <li>• Whether you are upgrading an existing system or starting fresh</li>
                  <li>• Your target timeline or preferred communication channel</li>
                </ul>
              </div>
            </div>

            {/* Right inquiry builder / optional endpoint */}
            <div className="lg:col-span-7">
              <ContactInquiryClient />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
