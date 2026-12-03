import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AppIcon } from "@/components/ui/IconMap";
import { StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

export function IndustriesSection() {
  return (
    <section className="relative overflow-hidden bg-[#070D1A] py-20 text-white lg:py-24">
      <div className="bg-arch-grid-dark absolute inset-0 opacity-50" aria-hidden="true" />

      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            theme="dark"
            eyebrow="Industry Expertise"
            title="Software Solutions Shaped Around Real Sector Needs"
            description="Different domains demand distinct workflows, security discipline, and user ergonomics. We tailor software architecture around the realities of each industry."
          />

          <Link
            href="/solutions"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Explore Domain Solutions
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {industries.map((industry) => (
            <StaggerItem key={industry.id}>
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#0D1629]/90 p-6 transition-colors duration-200 hover:border-sky-400/35">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-300">
                  <AppIcon name={industry.icon} className="h-5 w-5" />
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {industry.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {industry.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-slate-400">
                  {industry.challengesSolved.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
