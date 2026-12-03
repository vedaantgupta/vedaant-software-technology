import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { HeroArchitectureVisual } from "@/components/visuals/HeroArchitectureVisual";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#070D1A] text-white">
      {/* Architectural grid & subtle radial depth */}
      <div className="bg-arch-grid-dark absolute inset-0 opacity-75" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1.5 font-mono text-xs font-medium tracking-wide text-sky-300">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
              Vedaant Software Technology • India
            </div>

            <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.09]">
              Transforming Ideas Into{" "}
              <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-sky-200 bg-clip-text text-transparent">
                Powerful Digital Solutions.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Vedaant Software Technology helps businesses turn ideas into
              impactful digital experiences through custom software, modern
              websites, scalable web applications, and innovative technology
              solutions.
            </p>

            <p className="mt-3 font-display text-sm font-medium text-sky-300/90">
              {siteConfig.supportingTagline}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Start Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/services" variant="outline" size="lg">
                Explore Our Services
              </ButtonLink>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 text-xs text-slate-300 sm:grid-cols-3">
              {[
                "Custom Business Software",
                "Scalable Web Applications",
                "Creator of Baniya Book",
              ].map((highlight) => (
                <div key={highlight} className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-6">
            <HeroArchitectureVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
