import Link from "next/link";
import { ArrowRight, Compass, Layers3, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const approachHighlights = [
  {
    icon: Compass,
    title: "Requirement-First Engineering",
    description:
      "We map actual business workflows, bottlenecks, and user goals before writing a single line of application code.",
  },
  {
    icon: Layers3,
    title: "Scalable, Maintainable Systems",
    description:
      "Clean relational and document data models paired with modular frontend and backend layers built to evolve cleanly.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Long-Term Value",
    description:
      "Practical validation, dependable access controls, and readable codebases designed to remain reliable over time.",
  },
];

export function CompanyIntroSection() {
  return (
    <section className="border-b border-slate-200/70 bg-white py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-6">
            <SectionHeading
              eyebrow="About The Company"
              title="Technology Built Around Your Business."
              description="Vedaant Software Technology is a founder-led software development brand focused on creating practical, scalable, and user-friendly digital solutions."
            />

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Software creates lasting value when it fits the way a business
              actually works. Whether building a customer-facing website, a
              multi-user web portal, an online marketplace, or business
              management software, we combine disciplined engineering with clean
              user experience so technology removes friction instead of adding
              complexity.
            </p>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
              >
                Learn more about Vedaant Software Technology
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-6">
            <div className="space-y-4">
              {approachHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-[#F6F8FC] p-5 transition-colors hover:border-blue-600/25"
                  >
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-600/15 bg-white text-blue-600 shadow-2xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
