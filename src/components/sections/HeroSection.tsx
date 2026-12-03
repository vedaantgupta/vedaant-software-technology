import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, Globe, Layers, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { HeroReveal } from "@/components/ui/MotionPrimitives";
import { HeroArchitectureVisual } from "@/components/visuals/HeroArchitectureVisual";

const heroPillars = [
  {
    icon: Code2,
    title: "Custom Software",
    detail: "Tailored business systems",
  },
  {
    icon: Globe,
    title: "Modern Web Apps",
    detail: "PHP, Laravel & Vue.js",
  },
  {
    icon: Layers,
    title: "Baniya Book",
    detail: "Flagship business platform",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#050914] text-white">
      {/* Layered architectural backdrop */}
      <div
        className="bg-arch-grid-masked pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Ambient drifting cobalt & sky horizon spotlights */}
      <div
        className="animate-glow-drift pointer-events-none absolute -top-48 left-1/2 h-[540px] w-[960px] rounded-full bg-blue-600/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-0 h-[360px] w-[520px] rounded-full bg-sky-500/12 blur-[110px]"
        aria-hidden="true"
      />

      {/* Crisp top horizon hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative py-16 sm:py-22 lg:py-26">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column with choreographed reveal */}
          <div className="lg:col-span-6">
            <HeroReveal delay={0}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/25 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
                </span>
                <span className="font-mono text-[11px] font-medium tracking-wider text-sky-200 uppercase">
                  Vedaant Software Technology • India
                </span>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.07}>
              <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.55rem] lg:leading-[1.06]">
                Transforming Ideas Into{" "}
                <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-cyan-200 bg-clip-text text-transparent">
                  Powerful Digital Solutions.
                </span>
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.14}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Vedaant Software Technology helps businesses turn ideas into
                impactful digital experiences through custom software, modern
                websites, scalable web applications, and innovative technology
                solutions.
              </p>

              <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-sky-300/95">
                <Sparkles className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>{siteConfig.supportingTagline}</span>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <ButtonLink
                  href="/contact"
                  variant="primary"
                  size="lg"
                  className="group shadow-[0_10px_30px_-8px_rgba(37,99,235,0.7)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-6px_rgba(37,99,235,0.85)]"
                >
                  Start Your Project
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>

                <ButtonLink
                  href="/services"
                  variant="outline"
                  size="lg"
                  className="bg-white/[0.03] backdrop-blur-sm hover:-translate-y-0.5"
                >
                  Explore Our Services
                </ButtonLink>

                <a
                  href={siteConfig.featuredProduct.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 items-center justify-center gap-1.5 px-2 text-sm font-medium text-sky-300 transition-colors hover:text-white"
                >
                  <span>Baniya Book</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </HeroReveal>

            {/* Structured Hero Pillars */}
            <HeroReveal delay={0.26}>
              <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {heroPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <Link
                      key={pillar.title}
                      href={pillar.title === "Baniya Book" ? "/products" : "/services"}
                      className="group rounded-xl border border-white/10 bg-white/[0.03] p-3.5 backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/35 hover:bg-white/[0.06]"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-300 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="font-display text-xs font-semibold text-white">
                            {pillar.title}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {pillar.detail}
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </HeroReveal>
          </div>

          {/* Right column: Interactive Engineering Console */}
          <div className="lg:col-span-6">
            <HeroArchitectureVisual />
          </div>
        </div>
      </Container>

      {/* Bottom edge transition */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500/35 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
