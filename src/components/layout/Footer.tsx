import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { footerNavigation } from "@/data/navigation";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import { CurrentYear } from "@/components/layout/CurrentYear";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070D1A] text-slate-300">
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              A founder-led software development and digital solutions brand in
              India building custom software, modern websites, scalable web
              applications, and Baniya Book business software.
            </p>
            <p className="mt-4 font-display text-sm font-medium text-sky-300">
              {siteConfig.tagline}
            </p>

            {/* Flagship Product Link */}
            <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Flagship Brand Product
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <div>
                  <div className="font-display text-sm font-semibold text-white">
                    {siteConfig.featuredProduct.name}
                  </div>
                  <div className="text-xs text-slate-400">
                    All-in-One Business Software
                  </div>
                </div>
                <a
                  href={siteConfig.featuredProduct.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-400/30 bg-sky-400/10 px-3 py-1.5 text-xs font-medium text-sky-300 transition-colors hover:bg-sky-400/20"
                >
                  Visit Site
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {footerNavigation.company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {footerNavigation.capabilities.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services#${service.id}`}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {service.shortTitle ?? service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                Direct Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="inline-flex items-start gap-2.5 text-slate-400 transition-colors hover:text-white"
                  >
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                      aria-hidden="true"
                    />
                    <span className="break-all">{siteConfig.contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2.5 text-slate-400 transition-colors hover:text-white"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-sky-400"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-slate-400 transition-colors hover:text-white"
                  >
                    <MessageSquare
                      className="h-4 w-4 shrink-0 text-sky-400"
                      aria-hidden="true"
                    />
                    <span>Chat on WhatsApp</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2.5 text-slate-400">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.country}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © <CurrentYear /> {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {footerNavigation.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
