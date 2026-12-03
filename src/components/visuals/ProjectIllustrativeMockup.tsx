import type { ProjectItem } from "@/types";

interface ProjectIllustrativeMockupProps {
  variant: ProjectItem["visualVariant"];
  projectName: string;
}

const variantTheme: Record<
  ProjectItem["visualVariant"],
  { accent: string; pill: string; label: string }
> = {
  healthcare: {
    accent: "from-sky-500/20 via-blue-500/10 to-slate-900",
    pill: "bg-sky-400/15 text-sky-300 border-sky-400/30",
    label: "Care Portal UI",
  },
  video: {
    accent: "from-blue-500/20 via-indigo-500/10 to-slate-900",
    pill: "bg-blue-400/15 text-blue-200 border-blue-400/30",
    label: "Media Stream UI",
  },
  floral: {
    accent: "from-emerald-500/15 via-teal-500/10 to-slate-900",
    pill: "bg-emerald-400/15 text-emerald-200 border-emerald-400/30",
    label: "Storefront & Classes",
  },
  marketplace: {
    accent: "from-cyan-500/20 via-blue-500/10 to-slate-900",
    pill: "bg-cyan-400/15 text-cyan-200 border-cyan-400/30",
    label: "Marketplace Grid",
  },
  agri: {
    accent: "from-teal-500/20 via-emerald-500/10 to-slate-900",
    pill: "bg-teal-400/15 text-teal-200 border-teal-400/30",
    label: "Listing Directory",
  },
  enterprise: {
    accent: "from-indigo-500/20 via-slate-700/20 to-slate-900",
    pill: "bg-indigo-400/15 text-indigo-200 border-indigo-400/30",
    label: "Operations Console",
  },
  workforce: {
    accent: "from-blue-500/20 via-sky-500/10 to-slate-900",
    pill: "bg-sky-400/15 text-sky-200 border-sky-400/30",
    label: "Group Workspace",
  },
  agency: {
    accent: "from-sky-500/20 via-indigo-500/15 to-slate-900",
    pill: "bg-blue-400/15 text-blue-200 border-blue-400/30",
    label: "Agency Dashboard",
  },
};

export function ProjectIllustrativeMockup({
  variant,
  projectName,
}: ProjectIllustrativeMockupProps) {
  const theme = variantTheme[variant];

  return (
    <div
      className={`relative h-44 w-full overflow-hidden border-b border-slate-200/80 bg-gradient-to-br ${theme.accent} bg-slate-950 p-4`}
      role="img"
      aria-label={`Illustrative interface preview for ${projectName}`}
    >
      <div className="bg-arch-grid-dark absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative flex h-full flex-col justify-between rounded-xl border border-white/12 bg-slate-900/90 p-3.5 shadow-lg">
        {/* Top window bar */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-slate-500" />
            <span className="h-2 w-2 rounded-full bg-slate-500" />
            <span className="h-2 w-2 rounded-full bg-slate-500" />
          </div>
          <span
            className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${theme.pill}`}
          >
            {theme.label}
          </span>
        </div>

        {/* Schematic UI layout depending on project domain */}
        {variant === "video" ? (
          <div className="grid grid-cols-3 gap-2.5 pt-2">
            <div className="col-span-2 flex h-16 items-center justify-center rounded-lg border border-white/10 bg-slate-800/80">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500/30 ring-1 ring-sky-400/50">
                <div className="ml-0.5 h-0 w-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-sky-300" />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="h-4 rounded bg-white/10" />
              <div className="h-4 rounded bg-white/10" />
              <div className="h-4 rounded bg-blue-500/20" />
            </div>
          </div>
        ) : variant === "enterprise" || variant === "workforce" || variant === "agency" ? (
          <div className="grid grid-cols-4 gap-2 pt-2">
            <div className="col-span-1 space-y-1.5 rounded-lg border border-white/10 bg-slate-800/60 p-1.5">
              <div className="h-2 rounded bg-sky-400/40" />
              <div className="h-2 rounded bg-white/10" />
              <div className="h-2 rounded bg-white/10" />
              <div className="h-2 rounded bg-white/10" />
            </div>
            <div className="col-span-3 space-y-1.5">
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-5 rounded bg-white/10" />
                <div className="h-5 rounded bg-blue-500/25" />
                <div className="h-5 rounded bg-white/10" />
              </div>
              <div className="h-9 rounded-lg border border-white/10 bg-slate-800/60 p-1.5">
                <div className="h-1.5 w-3/4 rounded bg-white/15" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded bg-sky-400/30" />
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="rounded-lg border border-white/10 bg-slate-800/75 p-2">
              <div className="h-6 rounded bg-sky-400/20" />
              <div className="mt-2 h-1.5 w-4/5 rounded bg-white/20" />
              <div className="mt-1 h-1.5 w-1/2 rounded bg-white/10" />
            </div>
            <div className="rounded-lg border border-white/10 bg-slate-800/75 p-2">
              <div className="h-6 rounded bg-blue-500/25" />
              <div className="mt-2 h-1.5 w-4/5 rounded bg-white/20" />
              <div className="mt-1 h-1.5 w-2/3 rounded bg-white/10" />
            </div>
            <div className="rounded-lg border border-white/10 bg-slate-800/75 p-2">
              <div className="h-6 rounded bg-white/10" />
              <div className="mt-2 h-1.5 w-3/4 rounded bg-white/20" />
              <div className="mt-1 h-1.5 w-1/2 rounded bg-white/10" />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-slate-400">
          <span className="truncate">{projectName}</span>
          <span>Illustrative Preview</span>
        </div>
      </div>
    </div>
  );
}
