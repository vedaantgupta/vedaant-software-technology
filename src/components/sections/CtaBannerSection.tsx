import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/MotionPrimitives";

interface CtaBannerSectionProps {
  headline?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function CtaBannerSection({
  headline = "Have a Project in Mind?",
  description = "Let's discuss your requirements and build a digital solution that moves your business forward.",
  ctaLabel = "Let's Talk",
  ctaHref = "/contact",
}: CtaBannerSectionProps) {
  return (
    <section className="bg-white py-16 lg:py-20">
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-[#070D1A] px-6 py-12 text-white shadow-navy-panel sm:px-12 sm:py-16">
          <div className="bg-arch-grid-dark absolute inset-0 opacity-60" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-300">
                Start A Conversation
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {headline}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
                {description}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink href={ctaHref} variant="primary" size="lg">
                {ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/services" variant="outline" size="lg">
                Explore Services
              </ButtonLink>
            </div>
          </div>
        </div>
        </FadeIn>
      </Container>
    </section>
  );
}
