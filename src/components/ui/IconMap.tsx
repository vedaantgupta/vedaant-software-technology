import {
  Barcode,
  BookOpen,
  Boxes,
  Briefcase,
  Building2,
  Code2,
  Compass,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers,
  Layout,
  Lock,
  Plug,
  Receipt,
  Rocket,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Store,
  Terminal,
  Video,
  WifiOff,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types";

const iconRegistry: Record<IconName, LucideIcon> = {
  code: Code2,
  globe: Globe,
  layers: Layers,
  "shopping-cart": ShoppingCart,
  briefcase: Briefcase,
  plug: Plug,
  layout: Layout,
  wrench: Wrench,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  video: Video,
  store: Store,
  building: Building2,
  workflow: Workflow,
  compass: Compass,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  rocket: Rocket,
  receipt: Receipt,
  barcode: Barcode,
  "book-open": BookOpen,
  "wifi-off": WifiOff,
  lock: Lock,
  cpu: Cpu,
  database: Database,
  terminal: Terminal,
  boxes: Boxes,
};

interface AppIconProps {
  name: IconName;
  className?: string;
}

export function AppIcon({ name, className = "h-5 w-5" }: AppIconProps) {
  const IconComponent = iconRegistry[name];
  return <IconComponent className={className} aria-hidden="true" />;
}
