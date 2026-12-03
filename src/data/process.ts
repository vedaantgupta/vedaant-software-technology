import type { ProcessStep } from "@/types";

export const developmentProcess: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Requirement Analysis",
    description:
      "We examine your business goals, user workflows, technical constraints, and existing systems to define clear project scope.",
    deliverable: "Requirement brief & scope alignment",
  },
  {
    step: "02",
    title: "Planning & Architecture",
    description:
      "We structure the data models, technology stack, module boundaries, and milestone plan before implementation starts.",
    deliverable: "System architecture & milestone roadmap",
  },
  {
    step: "03",
    title: "UI/UX Design",
    description:
      "We craft clean user flows, responsive layouts, and intuitive interface patterns tailored to real-world usability.",
    deliverable: "Interface structure & visual system",
  },
  {
    step: "04",
    title: "Development",
    description:
      "Iterative frontend and backend implementation using clean, maintainable code and well-structured database schemas.",
    deliverable: "Working application modules",
  },
  {
    step: "05",
    title: "Testing & Quality Assurance",
    description:
      "Cross-device responsiveness checks, workflow verification, edge-case validation, and performance review.",
    deliverable: "Verified release candidate",
  },
  {
    step: "06",
    title: "Deployment",
    description:
      "Carefully coordinated production rollout, environment configuration, SEO fundamentals, and launch verification.",
    deliverable: "Live production release",
  },
  {
    step: "07",
    title: "Maintenance & Support",
    description:
      "Ongoing monitoring, updates, troubleshooting, and iterative improvements as your business requirements evolve.",
    deliverable: "Continuous technical stewardship",
  },
];
