import type { TechnologyGroup } from "@/types";

export const technologyGroups: TechnologyGroup[] = [
  {
    id: "backend",
    category: "Backend Engineering",
    description:
      "Proven server-side frameworks for structured business logic, APIs, and dependable multi-user web platforms.",
    items: [
      { name: "PHP", role: "Core Server-Side Language" },
      { name: "Laravel", role: "Full-Featured Web & API Framework" },
      { name: "CodeIgniter", role: "Lightweight MVC Web Framework" },
    ],
  },
  {
    id: "frontend",
    category: "Frontend & UI Technologies",
    description:
      "Responsive client-side engineering combining established web standards with interactive component frameworks.",
    items: [
      { name: "JavaScript", role: "Interactive Client Scripting" },
      { name: "Vue.js", role: "Reactive Component Interfaces" },
      { name: "HTML5", role: "Semantic Document Architecture" },
      { name: "CSS3", role: "Responsive Styling & Layout" },
      { name: "Bootstrap", role: "Grid & Component System" },
      { name: "jQuery", role: "DOM & Legacy UI Support" },
      { name: "AngularJS", role: "Single-Page Application Support" },
    ],
  },
  {
    id: "databases",
    category: "Database Architecture",
    description:
      "Relational and document data stores modeled for transactional accuracy, clean indexing, and flexible schemas.",
    items: [
      { name: "MySQL", role: "Relational Transactional Database" },
      { name: "MongoDB", role: "Document-Oriented NoSQL Store" },
    ],
  },
  {
    id: "cms-ecommerce",
    category: "CMS & E-Commerce Platforms",
    description:
      "Established content and commerce ecosystems tailored for maintainable publishing and online retail.",
    items: [
      { name: "WordPress", role: "Content Management & Custom Themes" },
      { name: "Drupal", role: "Structured Enterprise CMS" },
      { name: "Shopify", role: "Online Storefronts & Commerce" },
    ],
  },
];

export const modernWebNote =
  "Alongside our core PHP, Laravel, Vue.js, MySQL, MongoDB, and CMS expertise, we also utilize modern React, Next.js, TypeScript, and Tailwind CSS architecture for fast, static-first corporate and product web experiences.";
