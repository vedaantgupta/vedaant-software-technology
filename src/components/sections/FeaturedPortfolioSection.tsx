import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

export function FeaturedPortfolioSection() {
  return (
    <section className="bg-[#F6F8FC] py-20 lg:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected Experience"
            title="Portfolio & Project Contributions"
            description="Selected software platforms and applications reflecting hands-on full-stack development and team engineering contributions across healthcare, e-learning, marketplaces, and enterprise operations."
          />

          <Link
            href="/portfolio"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-2xs transition-colors hover:border-blue-600/30 hover:text-blue-600"
          >
            Browse Full Portfolio
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
            aria-hidden="true"
          />
          <p>
            <span className="font-semibold text-slate-800">
              Transparency Note:{" "}
            </span>
            The projects below represent professional development experience and
            collaborative team contributions rather than company-owned software
            products. Visuals shown are illustrative interface previews.
          </p>
        </div>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
