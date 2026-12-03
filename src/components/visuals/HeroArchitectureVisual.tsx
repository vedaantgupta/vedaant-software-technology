import { Code2, Database, Globe, Layers, ShieldCheck, Smartphone } from "lucide-react";

export function HeroArchitectureVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-xl"
      role="img"
      aria-label="Abstract software engineering architecture diagram illustrating frontend interfaces, API and backend layers, relational databases, and business software delivery"
    >
      {/* Soft radial backdrop */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/20 via-sky-500/10 to-transparent blur-2xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900/90 p-5 shadow-navy-panel backdrop-blur-sm sm:p-6">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
            <span className="ml-2 font-mono text-xs text-slate-400">
              architecture.vedaant.system
            </span>
          </div>
          <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sky-300">
            Full-Stack Blueprint
          </span>
        </div>

        {/* Layer 1: Client Experience */}
        <div className="mt-5 rounded-xl border border-white/10 bg-slate-950/70 p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Globe className="h-4 w-4" aria-hidden="true" />
              01. Presentation & Client Layer
            </span>
            <Smartphone className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["Responsive Web", "Vue.js / UI", "SEO & Speed"].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-center font-mono text-[11px] text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Connector */}
        <div className="my-2 flex justify-center" aria-hidden="true">
          <div className="h-4 w-px bg-gradient-to-b from-sky-400/60 to-blue-500/60" />
        </div>

        {/* Layer 2: Application & API Core */}
        <div className="rounded-xl border border-blue-500/30 bg-blue-950/35 p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-white">
              <Code2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
              02. Application & API Engineering
            </span>
            <Layers className="h-4 w-4 text-sky-400" aria-hidden="true" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-white/10 bg-slate-950/75 p-2.5">
              <div className="font-mono text-[11px] font-medium text-sky-300">
                PHP • Laravel • CodeIgniter
              </div>
              <div className="mt-1 text-[11px] text-slate-400">
                Business logic & REST APIs
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-slate-950/75 p-2.5">
              <div className="font-mono text-[11px] font-medium text-sky-300">
                Shopify • WordPress • Drupal
              </div>
              <div className="mt-1 text-[11px] text-slate-400">
                Commerce & content platforms
              </div>
            </div>
          </div>
        </div>

        {/* Connector */}
        <div className="my-2 flex justify-center" aria-hidden="true">
          <div className="h-4 w-px bg-gradient-to-b from-blue-500/60 to-emerald-400/50" />
        </div>

        {/* Layer 3: Data & Product Core */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-slate-950/70 p-3.5">
            <div className="flex items-center gap-2 font-display text-xs font-semibold text-white">
              <Database className="h-4 w-4 text-sky-400" aria-hidden="true" />
              03. Structured Data
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-slate-400">
              MySQL & MongoDB schemas
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-950/70 p-3.5">
            <div className="flex items-center gap-2 font-display text-xs font-semibold text-white">
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Product Ecosystem
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-slate-400">
              Home of Baniya Book
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
