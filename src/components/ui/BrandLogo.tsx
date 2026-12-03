import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
  className?: string;
}

export function BrandLogo({
  variant = "light",
  size = "md",
  className,
}: BrandLogoProps) {
  const isDarkSurface = variant === "dark";

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "shrink-0 transition-transform duration-200",
          size === "sm" ? "h-8 w-8" : "h-9 w-9"
        )}
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="10"
          fill={isDarkSurface ? "#111C33" : "#070D1A"}
          stroke={isDarkSurface ? "rgba(96, 165, 250, 0.35)" : "rgba(37, 99, 235, 0.25)"}
          strokeWidth="1.5"
        />
        <path
          d="M11.5 13L19.5 28L27.5 13"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.5 11.5L23.5 19L19.5 23L15.5 19L19.5 11.5Z"
          fill="#38BDF8"
          fillOpacity="0.92"
        />
        <circle cx="29.5" cy="11.5" r="2" fill="#2563EB" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-bold tracking-tight",
            size === "sm" ? "text-[15px]" : "text-base",
            isDarkSurface ? "text-white" : "text-slate-900"
          )}
        >
          VEDAANT
        </span>
        <span
          className={cn(
            "font-mono text-[9.5px] font-medium uppercase tracking-[0.2em] mt-1",
            isDarkSurface ? "text-sky-300/85" : "text-slate-500"
          )}
        >
          Software Technology
        </span>
      </span>
    </span>
  );
}
