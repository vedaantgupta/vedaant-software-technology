import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

export function ServicesOverviewSection() {
  return (
    <section className="bg-[#F6F8FC] py-20 lg:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Core Capabilities"
            title="End-to-End Software & Web Engineering Services"
            description="Structured, reliable software services designed to help businesses launch modern digital products, streamline operations, and scale with confidence."
          />

          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-2xs transition-colors hover:border-blue-600/30 hover:text-blue-600"
          >
            View All Service Details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
