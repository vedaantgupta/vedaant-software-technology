import { whyChooseUsPillars } from "@/data/company";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AppIcon } from "@/components/ui/IconMap";
import { StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

export function WhyChooseUsSection() {
  return (
    <section className="border-b border-slate-200/70 bg-white py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Vedaant Software Technology"
          title="Built for Clarity, Maintainability & Business Trust"
          description="We focus on dependable engineering fundamentals and transparent collaboration rather than inflated promises."
        />

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUsPillars.map((pillar) => (
            <StaggerItem key={pillar.title}>
              <div className="h-full rounded-2xl border border-slate-200/80 bg-[#F6F8FC] p-6 transition-colors duration-200 hover:border-blue-600/30 hover:bg-white hover:shadow-card">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-600/15 bg-white text-blue-600 shadow-2xs">
                  <AppIcon name={pillar.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
