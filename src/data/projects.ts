import type { ProjectCategory, ProjectItem } from "@/types";

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Healthcare",
  "E-Learning / Video",
  "E-Commerce / Marketplace",
  "Enterprise",
  "Team Projects",
];

/**
 * Selected development experience and team project contributions.
 * Represented transparently without claiming company ownership of
 * former client or employer platforms, and without fabricated metrics.
 */
export const projects: ProjectItem[] = [
  {
    id: "chikitsa-setu",
    name: "Chikitsa Setu",
    category: "Healthcare",
    industry: "Healthcare",
    engagementType: "Project Contribution",
    summary:
      "Healthcare web platform initiative designed to connect patients and medical service workflows through a structured digital interface.",
    contribution:
      "Contributed to application development, structured backend workflows, and responsive frontend implementation tailored for clear healthcare service access.",
    technologies: ["PHP", "Laravel", "MySQL", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
    highlights: [
      "Structured healthcare workflow & directory architecture",
      "Responsive layout designed for accessible patient & provider use",
      "Clean relational data modeling in MySQL",
    ],
    visualVariant: "healthcare",
  },
  {
    id: "ready-vids",
    name: "Ready Vids",
    category: "E-Learning / Video",
    industry: "E-Learning & Video Platforms",
    engagementType: "Project Contribution",
    summary:
      "Video-focused web platform built around organized media discovery, structured content categories, and accessible browser playback.",
    contribution:
      "Contributed to web application features, media catalog organization, and interactive frontend templates for smooth content browsing.",
    technologies: ["PHP", "JavaScript", "MySQL", "HTML5", "CSS3", "Bootstrap"],
    highlights: [
      "Organized video & learning content categorization",
      "Responsive browser experience across desktop and mobile",
      "Structured media metadata handling",
    ],
    visualVariant: "video",
  },
  {
    id: "flower-bar-school",
    name: "Flower Bar & School",
    category: "E-Commerce / Marketplace",
    industry: "E-Commerce & Workshops",
    engagementType: "Project Contribution",
    summary:
      "Dual-purpose retail and educational storefront combining floral product commerce with workshop and school offerings.",
    contribution:
      "Worked on storefront implementation, product and workshop presentation layouts, and customer-friendly browsing flows.",
    technologies: ["Shopify", "WordPress", "HTML5", "CSS3", "JavaScript"],
    highlights: [
      "Unified presentation for retail catalog and workshop classes",
      "Clean product showcase and mobile-friendly browsing",
      "Maintainable CMS and storefront content structure",
    ],
    visualVariant: "floral",
  },
  {
    id: "advt-puff",
    name: "Advt Puff",
    category: "E-Commerce / Marketplace",
    industry: "Digital Marketplace & Advertising",
    engagementType: "Project Contribution",
    summary:
      "Web marketplace platform supporting structured promotional listings, catalog discovery, and digital commerce interactions.",
    contribution:
      "Contributed to core web functionality, listing workflows, and frontend interface development across listing and detail views.",
    technologies: ["PHP", "CodeIgniter", "MySQL", "JavaScript", "jQuery", "Bootstrap"],
    highlights: [
      "Structured listing workflows and category navigation",
      "Interactive frontend filtering and form handling",
      "Database-backed catalog management",
    ],
    visualVariant: "marketplace",
  },
  {
    id: "cattle-partners",
    name: "Cattle Partners",
    category: "E-Commerce / Marketplace",
    industry: "Agri-Commerce Marketplace",
    engagementType: "Project Contribution",
    summary:
      "Specialized marketplace web platform structured around livestock listings, partner discovery, and accessible inquiry workflows.",
    contribution:
      "Contributed to marketplace architecture, structured data workflows, and responsive UI implementation for straightforward browsing.",
    technologies: ["PHP", "Laravel", "MySQL", "JavaScript", "HTML5", "CSS3"],
    highlights: [
      "Category-driven marketplace listing structure",
      "Clear inquiry and partner discovery flows",
      "Mobile-accessible interface for on-the-go users",
    ],
    visualVariant: "agri",
  },
  {
    id: "sqc",
    name: "SQC",
    category: "Enterprise",
    industry: "Enterprise Operations",
    engagementType: "Project Contribution",
    summary:
      "Enterprise web application supporting structured quality management workflows, internal records, and operational coordination.",
    contribution:
      "Contributed to backend business logic, structured data handling, and internal interface modules supporting enterprise workflows.",
    technologies: ["PHP", "Laravel", "MySQL", "JavaScript", "Vue.js", "Bootstrap"],
    highlights: [
      "Structured enterprise data and workflow tracking",
      "Clean, tabular operational views for internal users",
      "Modular backend architecture for maintainability",
    ],
    visualVariant: "enterprise",
  },
  {
    id: "locumate-group-manager",
    name: "Locumate Group Manager",
    category: "Team Projects",
    industry: "Workforce & Group Coordination",
    engagementType: "Team Project Contribution",
    summary:
      "Collaborative team-built management application designed to coordinate multi-member groups, schedules, and operational workflows.",
    contribution:
      "Collaborated within an engineering team on frontend and backend application features, group management screens, and API integration.",
    technologies: ["Laravel", "Vue.js", "JavaScript", "MySQL", "HTML5", "CSS3"],
    highlights: [
      "Team-engineered multi-user group management module",
      "Interactive UI views built for daily operational coordination",
      "Structured role and workflow state handling",
    ],
    visualVariant: "workforce",
  },
  {
    id: "locumate-agency-dashboard",
    name: "Locumate Agency Dashboard",
    category: "Team Projects",
    industry: "Agency & Staffing Operations",
    engagementType: "Team Project Contribution",
    summary:
      "Team-built operational dashboard enabling agencies to oversee assignments, administrative records, and daily coordination.",
    contribution:
      "Contributed as part of the development team to dashboard interfaces, data-driven views, and backend integration workflows.",
    technologies: ["Laravel", "Vue.js", "JavaScript", "MySQL", "REST APIs", "CSS3"],
    highlights: [
      "Centralized agency overview and operational controls",
      "Component-driven dashboard interface",
      "Seamless alignment with backend API endpoints",
    ],
    visualVariant: "agency",
  },
];
