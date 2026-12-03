import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/types";
import { AppIcon } from "@/components/ui/IconMap";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-600/30 hover:shadow-card-hover">
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-600/15 bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
            <AppIcon name={service.icon} className="h-5 w-5" />
          </div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Service
          </span>
        </div>

        <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-slate-900">
          {service.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {service.summary}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-600"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-2">
        <Link
          href={`/services#${service.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
        >
          Learn More
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
