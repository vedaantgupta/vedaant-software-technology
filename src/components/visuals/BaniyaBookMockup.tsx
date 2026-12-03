import { Barcode, BookOpen, Lock, Receipt, WifiOff } from "lucide-react";

export function BaniyaBookMockup() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900/95 p-5 shadow-navy-panel sm:p-6"
      role="img"
      aria-label="Illustrative product interface preview for Baniya Book showing GST billing, barcode inventory, party khata ledger, and offline sync capabilities"
    >
      {/* Subtle architectural glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-blue-600/20 blur-3xl"
        aria-hidden="true"
      />

      {/* Window chrome */}
      <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-display text-sm font-bold text-white shadow-sm">
            BB
          </div>
          <div>
            <div className="font-display text-sm font-semibold text-white">
              Baniya Book Workspace
            </div>
            <div className="font-mono text-[11px] text-sky-300">
              baniyabuk.com • Illustrative Interface Preview
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
          <WifiOff className="h-3 w-3" aria-hidden="true" />
          Offline Sync Ready
        </div>
      </div>

      {/* Verified core modules grid */}
      <div className="relative mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-display text-xs font-semibold text-white">
              <Receipt className="h-4 w-4 text-sky-400" aria-hidden="true" />
              GST Billing & Invoicing
            </span>
            <span className="rounded bg-blue-500/20 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
              Tax Ready
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between rounded-lg bg-slate-950/60 px-3 py-2 text-[11px] text-slate-300">
              <span>Quick Tax Invoice</span>
              <span className="font-mono text-sky-300">GST Compliant</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-slate-950/60 px-3 py-2 text-[11px] text-slate-400">
              <span>Bill Print & Share</span>
              <span className="font-mono text-slate-300">Instant Flow</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-display text-xs font-semibold text-white">
              <Barcode className="h-4 w-4 text-sky-400" aria-hidden="true" />
              Barcode Inventory
            </span>
            <span className="rounded bg-blue-500/20 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
              Stock Sync
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between rounded-lg bg-slate-950/60 px-3 py-2 text-[11px] text-slate-300">
              <span>Barcode Scan Entry</span>
              <span className="font-mono text-emerald-300">Auto-Update</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-slate-950/60 px-3 py-2 text-[11px] text-slate-400">
              <span>Purchase & Sales Stock</span>
              <span className="font-mono text-slate-300">Tracked</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-display text-xs font-semibold text-white">
              <BookOpen className="h-4 w-4 text-sky-400" aria-hidden="true" />
              Party Khata Ledger & Multi-Device Access
            </span>
            <span className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
              <Lock className="h-3 w-3 text-sky-400" aria-hidden="true" />
              256-Bit Encryption
            </span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className="rounded-lg bg-slate-950/60 px-3 py-2 text-[11px] text-slate-300">
              <div className="font-medium text-white">Customer Khata</div>
              <div className="mt-0.5 text-slate-400">Receivables & balances</div>
            </div>
            <div className="rounded-lg bg-slate-950/60 px-3 py-2 text-[11px] text-slate-300">
              <div className="font-medium text-white">Supplier Ledger</div>
              <div className="mt-0.5 text-slate-400">Payables tracking</div>
            </div>
            <div className="rounded-lg bg-slate-950/60 px-3 py-2 text-[11px] text-slate-300">
              <div className="font-medium text-white">ISO 27001 Aligned</div>
              <div className="mt-0.5 text-slate-400">Protected records</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
