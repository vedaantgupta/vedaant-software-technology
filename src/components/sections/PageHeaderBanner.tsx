import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

interface PageHeaderBannerProps {
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHeaderBanner({
  breadcrumbLabel,
  eyebrow,
  title,
  description,
  children,
}: PageHeaderBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#070D1A] py-14 text-white sm:py-16 lg:py-20">
      <div className="bg-arch-grid-dark absolute inset-0 opacity-65" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 left-1/3 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <Breadcrumbs items={[{ label: breadcrumbLabel }]} theme="dark" />

        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.14em] text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
            {eyebrow}
          </p>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>

          {children ? <div className="mt-7">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
