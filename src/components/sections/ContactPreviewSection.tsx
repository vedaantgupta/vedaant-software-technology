import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactPreviewSection() {
  return (
    <section className="border-t border-slate-200/70 bg-[#F6F8FC] py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get In Touch"
              title="Direct Business Inquiries"
              description="Reach out directly by email, phone, or WhatsApp—or send a structured project brief on our contact page."
            />

            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
              >
                Open Contact & Project Brief
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <a
              href={siteConfig.contact.emailHref}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all hover:border-blue-600/30"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-4 font-display text-sm font-semibold text-slate-900">
                Email Us
              </div>
              <div className="mt-1 break-all text-sm text-slate-600 group-hover:text-blue-600">
                {siteConfig.contact.email}
              </div>
            </a>

            <a
              href={siteConfig.contact.phoneHref}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all hover:border-blue-600/30"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-4 font-display text-sm font-semibold text-slate-900">
                Call Directly
              </div>
              <div className="mt-1 text-sm text-slate-600 group-hover:text-blue-600">
                {siteConfig.contact.phoneDisplay}
              </div>
            </a>

            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all hover:border-blue-600/30"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-4 font-display text-sm font-semibold text-slate-900">
                WhatsApp Discussion
              </div>
              <div className="mt-1 text-sm text-slate-600 group-hover:text-blue-600">
                Start a direct WhatsApp chat
              </div>
            </a>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-4 font-display text-sm font-semibold text-slate-900">
                Operating Base
              </div>
              <div className="mt-1 text-sm text-slate-600">
                {siteConfig.contact.country}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
