import type { SolutionDomain } from "@/types";

export const solutionDomains: SolutionDomain[] = [
  {
    id: "healthcare",
    title: "Healthcare Digital Platforms",
    subtitle: "Patient-centric portals, care coordination, and healthcare service systems",
    icon: "heart-pulse",
    overview:
      "Healthcare organizations and service initiatives require dependable web platforms that keep practitioner information, patient workflows, and communication pathways organized without unnecessary friction.",
    problemsSolved: [
      "Fragmented patient or provider directories that are difficult to navigate on mobile",
      "Manual appointment, inquiry, or service coordination processes",
      "Lack of structured role-based dashboards for healthcare operations",
    ],
    capabilities: [
      "Custom patient and healthcare provider portal interfaces",
      "Structured service directories and search workflows",
      "Secure backend data architecture and API integration",
    ],
    recommendedServices: ["Custom Software Development", "Web Application Development"],
  },
  {
    id: "e-learning",
    title: "E-Learning Systems",
    subtitle: "Structured digital education portals and learner management workflows",
    icon: "graduation-cap",
    overview:
      "Educational platforms succeed when learners can focus on content rather than fighting complicated navigation. We engineer custom learning interfaces built for structured course delivery and clear progress paths.",
    problemsSolved: [
      "Disorganized course materials spread across static links or messaging threads",
      "Poor mobile readability for students accessing lessons on phones",
      "Rigid off-the-shelf LMS workflows that do not match teaching formats",
    ],
    capabilities: [
      "Modular curriculum, workshop, and class portal structures",
      "Interactive frontend navigation with clean typography",
      "Manageable content administration using Laravel or CMS tools",
    ],
    recommendedServices: ["Web Application Development", "UI/UX Design & Development"],
  },
  {
    id: "video-platforms",
    title: "Video & Media Platforms",
    subtitle: "Organized video catalogs, streaming-ready interfaces, and content discovery",
    icon: "video",
    overview:
      "Video-driven platforms require thoughtful categorization, fast page transitions, and intuitive playback layouts so audiences can browse and consume content effortlessly across devices.",
    problemsSolved: [
      "Slow or cluttered video libraries that hurt viewer retention",
      "Complex backend metadata management for growing media catalogs",
      "Inconsistent video layout behavior across varying screen ratios",
    ],
    capabilities: [
      "Structured video catalog architectures and category filtering",
      "Responsive media-first frontend interfaces",
      "Backend administration for media metadata and publishing",
    ],
    recommendedServices: ["Web Application Development", "API Development & Integration"],
  },
  {
    id: "e-commerce",
    title: "E-Commerce & Retail Storefronts",
    subtitle: "Conversion-ready storefronts and custom digital marketplace systems",
    icon: "shopping-cart",
    overview:
      "Whether launching a curated retail storefront or a specialized marketplace, digital commerce demands clear product discovery, reliable cart flows, and straightforward inventory administration.",
    problemsSolved: [
      "High cart drop-off caused by slow or confusing mobile checkout flows",
      "Manual order synchronization across catalog and fulfillment teams",
      "Generic templates that fail to communicate brand credibility",
    ],
    capabilities: [
      "Custom Shopify storefronts and WordPress commerce builds",
      "Tailored multi-category marketplace platforms in PHP / Laravel",
      "Structured product filtering, pricing, and inquiry workflows",
    ],
    recommendedServices: ["E-Commerce Development", "Website Development"],
  },
  {
    id: "enterprise-management",
    title: "Enterprise & Workforce Management",
    subtitle: "Multi-role operational portals, agency dashboards, and internal tools",
    icon: "building",
    overview:
      "Growing organizations rely on clear operational visibility across teams, agencies, and workflows. We build custom enterprise web applications designed around multi-role permissions and structured reporting.",
    problemsSolved: [
      "Operational blind spots caused by disconnected spreadsheets and email chains",
      "Difficulty coordinating groups, schedules, or agency assignments",
      "Legacy internal interfaces that slow down daily staff productivity",
    ],
    capabilities: [
      "Role-based group and agency management dashboards",
      "Centralized operational databases with MySQL or MongoDB",
      "Clean, readable data tables and workflow controls",
    ],
    recommendedServices: ["Custom Software Development", "Business Management Software"],
  },
  {
    id: "business-operations",
    title: "Business Operations Software",
    subtitle: "Practical billing, stock, and ledger automation for everyday enterprises",
    icon: "briefcase",
    overview:
      "From independent merchants to growing SMEs, operational efficiency starts with dependable billing, stock visibility, and clear customer ledgers—an area where we build both custom systems and our own product, Baniya Book.",
    problemsSolved: [
      "Time-consuming manual invoicing and GST record compilation",
      "Stock discrepancies and untracked customer or supplier balances",
      "Disruptions when connectivity fluctuates during busy billing hours",
    ],
    capabilities: [
      "Baniya Book — our ready-to-explore business management platform",
      "Custom workflow tailoring for specialized operational rules",
      "API bridges between billing, inventory, and web storefronts",
    ],
    recommendedServices: ["Business Management Software", "API Development & Integration"],
  },
  {
    id: "custom-digital-platforms",
    title: "Custom Digital Platforms",
    subtitle: "Purpose-built web systems engineered from first principles",
    icon: "workflow",
    overview:
      "When a business model does not fit into a conventional CMS or template, we engineer bespoke web platforms from the ground up—combining clean architecture, custom UI, and maintainable code.",
    problemsSolved: [
      "Unique business models constrained by rigid SaaS subscriptions",
      "Need to unify multiple user roles, listings, and workflows in one system",
      "Technical debt from patched-together scripts and plugins",
    ],
    capabilities: [
      "End-to-end architecture across frontend, backend, and database",
      "API-first design ready for future mobile or partner integrations",
      "Iterative engineering aligned with evolving business priorities",
    ],
    recommendedServices: ["Custom Software Development", "Website Maintenance & Support"],
  },
];
