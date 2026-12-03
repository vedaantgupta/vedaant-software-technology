import { developmentProcess } from "@/data/process";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function ProcessSection() {
  return (
    <section className="bg-[#F6F8FC] py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="How We Deliver"
          title="Structured Seven-Stage Development Process"
          description="Every engagement follows a clear progression from initial requirement discovery to deployment and ongoing technical support."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {developmentProcess.map((stage, idx) => (
            <FadeIn key={stage.step} delay={idx * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#070D1A] font-mono text-xs font-semibold text-sky-300">
                      {stage.step}
                    </span>
                    <span className="h-px flex-1 bg-slate-200 ml-3" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-base font-bold text-slate-900">
                    {stage.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3 font-mono text-[11px] font-medium text-blue-700">
                  Output: {stage.deliverable}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
