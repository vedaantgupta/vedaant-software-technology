import type { ServiceItem } from "@/types";

export const services: ServiceItem[] = [
  {
    id: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    summary:
      "Tailored software systems engineered around your operational rules, internal workflows, and long-term business growth.",
    description:
      "Off-the-shelf software rarely maps cleanly to specialized business processes. We design and build custom software applications structured around how your teams actually operate—connecting data, simplifying day-to-day workflows, and creating a maintainable foundation you can evolve over time.",
    icon: "code",
    highlights: [
      "Workflow-driven system architecture",
      "Clean, modular codebase for maintainability",
      "Role-based access and structured data models",
    ],
    useCases: [
      "Digitizing manual spreadsheet or paper-based operations",
      "Internal management portals and operational dashboards",
      "Custom industry workflows requiring tailored business rules",
    ],
    benefits: [
      "Eliminates rigid workarounds common in generic tools",
      "Centralizes business data into structured, searchable records",
      "Scales cleanly as operational complexity increases",
    ],
    technologies: ["PHP", "Laravel", "CodeIgniter", "MySQL", "MongoDB", "JavaScript"],
    approach:
      "We begin by mapping your operational bottlenecks and data relationships before writing code, ensuring every module solves a concrete business requirement.",
  },
  {
    id: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    summary:
      "Fast, responsive, SEO-ready corporate and business websites crafted to build credibility and drive qualified inquiries.",
    description:
      "Your website is often the first technical impression customers and partners form of your business. We build structured, mobile-first websites with semantic markup, clear conversion pathways, and reliable performance across devices.",
    icon: "globe",
    highlights: [
      "Mobile-first responsive architecture",
      "Technical SEO & semantic HTML structure",
      "CMS-powered or static high-speed builds",
    ],
    useCases: [
      "Corporate brand and service presentation websites",
      "Content-managed publishing sites using WordPress or Drupal",
      "Conversion-focused product and service landing experiences",
    ],
    benefits: [
      "Presents a credible, modern brand presence on desktop and mobile",
      "Clear information hierarchy that guides visitors toward inquiry",
      "Maintainable structure for ongoing content updates",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "WordPress", "Drupal", "Next.js", "Bootstrap"],
    approach:
      "We align page structure, messaging hierarchy, and responsive breakpoints around clarity and speed so visitors find answers and reach out effortlessly.",
  },
  {
    id: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    summary:
      "Interactive, data-driven web applications built for multi-user portals, dashboards, marketplaces, and cloud workflows.",
    description:
      "From interactive client portals to multi-module operational platforms, we engineer web applications that balance responsive frontend experiences with structured server-side logic and reliable database design.",
    icon: "layers",
    highlights: [
      "Interactive frontend interfaces & dynamic state",
      "Structured backend frameworks & data validation",
      "Multi-role dashboards and reporting views",
    ],
    useCases: [
      "Customer, vendor, or partner self-service portals",
      "Scheduling, booking, and directory platforms",
      "Interactive learning, media, or operations web apps",
    ],
    benefits: [
      "Accessible across modern browsers without local installation",
      "Consistent user workflows across desktop and mobile screens",
      "Structured architecture designed for iterative feature releases",
    ],
    technologies: ["Laravel", "PHP", "Vue.js", "JavaScript", "MySQL", "MongoDB", "AngularJS"],
    approach:
      "We separate presentation, business logic, and data persistence cleanly so new features can be introduced without destabilizing core workflows.",
  },
  {
    id: "e-commerce-development",
    title: "E-Commerce Development",
    shortTitle: "E-Commerce",
    summary:
      "Conversion-oriented online stores and multi-category marketplaces engineered for smooth catalog browsing and order management.",
    description:
      "Whether launching a dedicated brand storefront on Shopify or building a customized marketplace workflow, we develop e-commerce experiences focused on clean product discovery, intuitive checkout flows, and manageable catalog administration.",
    icon: "shopping-cart",
    highlights: [
      "Custom storefront themes & catalog structures",
      "Marketplace and multi-category product architecture",
      "Payment gateway & shipping workflow integration",
    ],
    useCases: [
      "Direct-to-consumer retail storefronts on Shopify or custom stacks",
      "Niche B2B or B2C digital marketplaces",
      "Catalog-heavy businesses transitioning to online ordering",
    ],
    benefits: [
      "Reduces friction between product discovery and checkout",
      "Streamlines inventory, pricing, and order tracking workflows",
      "Responsive mobile shopping experience across screen sizes",
    ],
    technologies: ["Shopify", "WordPress", "Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap"],
    approach:
      "We prioritize clear product taxonomy, fast page interactions, and straightforward catalog administration so teams can manage storefronts efficiently.",
  },
  {
    id: "business-management-software",
    title: "Business Management Software",
    shortTitle: "Business Software",
    summary:
      "Practical software systems for billing, stock tracking, customer ledgers, and day-to-day operational visibility.",
    description:
      "Small and growing businesses need software that simplifies daily record-keeping rather than adding administrative overhead. Building on our experience creating our flagship product Baniya Book, we craft business management software tailored for clarity, accuracy, and daily usability.",
    icon: "briefcase",
    highlights: [
      "Structured operational and record-keeping workflows",
      "Clear reporting views and transaction tracking",
      "Designed for everyday usability by business teams",
    ],
    useCases: [
      "Inventory, billing, and ledger management workflows",
      "Staff, agency, or group coordination dashboards",
      "Unified operational consoles replacing disconnected tools",
    ],
    benefits: [
      "Reduces manual reconciliation errors and data duplication",
      "Provides timely visibility into core business records",
      "Built around practical day-to-day operational speed",
    ],
    technologies: ["Laravel", "CodeIgniter", "PHP", "Vue.js", "MySQL", "MongoDB"],
    approach:
      "We focus on real operator workflows—minimizing clicks on repetitive tasks while preserving strict data integrity and audit clarity.",
  },
  {
    id: "api-development-integration",
    title: "API Development & Integration",
    shortTitle: "API & Integration",
    summary:
      "Clean RESTful APIs and reliable third-party integrations connecting web apps, mobile clients, and external services.",
    description:
      "Modern software rarely operates in isolation. We architect well-documented backend APIs for web and mobile frontends and integrate third-party payment, messaging, notification, and cloud services into unified workflows.",
    icon: "plug",
    highlights: [
      "Structured REST API design & payload validation",
      "Third-party service & gateway integration",
      "Reliable data synchronization between systems",
    ],
    useCases: [
      "Backend APIs powering single-page or mobile applications",
      "Connecting storefronts with accounting or logistics tools",
      "Integrating external authentication, messaging, or payment APIs",
    ],
    benefits: [
      "Enables multiple frontends to share one consistent data layer",
      "Automates manual data transfer between disconnected platforms",
      "Clear error handling and predictable integration contracts",
    ],
    technologies: ["PHP", "Laravel", "CodeIgniter", "JavaScript", "MySQL", "MongoDB"],
    approach:
      "We design predictable endpoints with explicit validation, clear status handling, and clean documentation for smooth cross-system communication.",
  },
  {
    id: "ui-ux-design-development",
    title: "UI/UX Design & Development",
    shortTitle: "UI/UX Design",
    summary:
      "Thoughtful interface architecture and responsive frontend engineering that make complex software clear and intuitive.",
    description:
      "Good software feels effortless to navigate. We design user journeys, information hierarchies, and reusable UI component systems—translating them into responsive, accessible frontend code built for real-world users.",
    icon: "layout",
    highlights: [
      "User-flow mapping and clear information architecture",
      "Responsive component libraries & design systems",
      "Accessibility-conscious, cross-browser frontend code",
    ],
    useCases: [
      "Modernizing dated enterprise or operational web interfaces",
      "Designing intuitive dashboards for non-technical operators",
      "Establishing consistent visual systems across web products",
    ],
    benefits: [
      "Shortens onboarding time for customers and internal staff",
      "Improves mobile usability and task completion clarity",
      "Maintains visual consistency across every screen and route",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Vue.js", "Bootstrap", "Tailwind CSS"],
    approach:
      "We prioritize clarity, visual hierarchy, and keyboard/mobile ergonomics over decorative clutter so every interface serves user goals.",
  },
  {
    id: "website-maintenance-support",
    title: "Website Maintenance & Support",
    shortTitle: "Maintenance & Support",
    summary:
      "Ongoing updates, bug resolution, performance tuning, and technical support to keep existing websites dependable.",
    description:
      "Launching a website or application is only the beginning. We provide structured maintenance and technical support for existing PHP, Laravel, WordPress, Drupal, Shopify, and frontend codebases—resolving issues promptly and implementing incremental improvements.",
    icon: "wrench",
    highlights: [
      "Dependency, CMS, and security hygiene updates",
      "Bug diagnosis and legacy codebase stabilization",
      "Incremental feature enhancements and UI refinements",
    ],
    useCases: [
      "Maintaining active WordPress, Drupal, or Shopify properties",
      "Stabilizing and extending existing Laravel or CodeIgniter apps",
      "Performance tuning, layout fixes, and compatibility updates",
    ],
    benefits: [
      "Reduces operational downtime and unexpected regressions",
      "Extends the useful lifespan of existing software investments",
      "Provides a responsive technical partner when issues arise",
    ],
    technologies: ["PHP", "Laravel", "CodeIgniter", "WordPress", "Drupal", "Shopify", "jQuery"],
    approach:
      "We audit existing codebases systematically before making changes, keeping updates controlled, documented, and non-disruptive.",
  },
];
