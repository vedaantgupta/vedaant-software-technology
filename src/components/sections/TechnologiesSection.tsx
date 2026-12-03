import { modernWebNote, technologyGroups } from "@/data/technologies";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnologyBadge } from "@/components/ui/TechnologyBadge";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function TechnologiesSection() {
  return (
    <section className="border-y border-slate-200/70 bg-white py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Technology Ecosystem"
          title="Proven Engineering Stack Across Backend, Frontend & Data"
          description="We build with battle-tested server-side frameworks, interactive frontend libraries, relational and document databases, and established CMS & commerce platforms."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {technologyGroups.map((group, idx) => (
            <FadeIn key={group.id} delay={idx * 0.05}>
              <div className="h-full rounded-2xl border border-slate-200/80 bg-[#F6F8FC] p-6 sm:p-7">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {group.category}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {group.description}
                </p>
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.items.map((tech) => (
                    <TechnologyBadge
                      key={tech.name}
                      name={tech.name}
                      role={tech.role}
                    />
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.15}>
          <div className="mt-8 rounded-2xl border border-blue-600/15 bg-blue-50/70 px-6 py-4 text-sm leading-relaxed text-slate-700">
            <span className="font-semibold text-slate-900">Modern Web Architecture: </span>
            {modernWebNote}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
