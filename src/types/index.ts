export type IconName =
  | "code"
  | "globe"
  | "layers"
  | "shopping-cart"
  | "briefcase"
  | "plug"
  | "layout"
  | "wrench"
  | "heart-pulse"
  | "graduation-cap"
  | "video"
  | "store"
  | "building"
  | "workflow"
  | "compass"
  | "shield-check"
  | "sparkles"
  | "rocket"
  | "receipt"
  | "barcode"
  | "book-open"
  | "wifi-off"
  | "lock"
  | "cpu"
  | "database"
  | "terminal"
  | "boxes";

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle?: string;
  summary: string;
  description: string;
  icon: IconName;
  highlights: string[];
  useCases: string[];
  benefits: string[];
  technologies: string[];
  approach: string;
}

export interface TechnologyGroup {
  id: string;
  category: string;
  description: string;
  items: {
    name: string;
    role: string;
  }[];
}

export interface IndustryItem {
  id: string;
  title: string;
  icon: IconName;
  summary: string;
  challengesSolved: string[];
}

export interface SolutionDomain {
  id: string;
  title: string;
  subtitle: string;
  icon: IconName;
  overview: string;
  problemsSolved: string[];
  capabilities: string[];
  recommendedServices: string[];
}

export type ProjectCategory =
  | "Healthcare"
  | "E-Learning / Video"
  | "E-Commerce / Marketplace"
  | "Enterprise"
  | "Team Projects";

export type EngagementType =
  | "Project Contribution"
  | "Team Project Contribution"
  | "Company Product";

export interface ProjectItem {
  id: string;
  name: string;
  category: ProjectCategory;
  industry: string;
  engagementType: EngagementType;
  summary: string;
  contribution: string;
  technologies: string[];
  highlights: string[];
  visualVariant:
    | "healthcare"
    | "video"
    | "floral"
    | "marketplace"
    | "agri"
    | "enterprise"
    | "workforce"
    | "agency";
}

export interface ProductFeature {
  title: string;
  description: string;
  icon: IconName;
}

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  status: string;
  officialUrl: string;
  shortDescription: string;
  overview: string;
  ownershipNote: string;
  verifiedFeatures: ProductFeature[];
  benefits: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ValuePillar {
  title: string;
  description: string;
  icon: IconName;
}
