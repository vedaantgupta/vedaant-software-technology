import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  theme?: "light" | "dark";
}

export function Breadcrumbs({ items, theme = "dark" }: BreadcrumbsProps) {
  const isDark = theme === "dark";

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${
          isDark ? "text-slate-400" : "text-slate-500"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`transition-colors ${
              isDark ? "hover:text-white" : "hover:text-slate-900"
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            {item.href ? (
              <Link
                href={item.href}
                className={`transition-colors ${
                  isDark ? "hover:text-white" : "hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className={isDark ? "font-medium text-slate-200" : "font-medium text-slate-900"}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
