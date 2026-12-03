"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Barcode,
  BookOpen,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Plug,
  Receipt,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  WifiOff,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type HeroTabId = "architecture" | "capabilities" | "product";

const heroTabs: Array<{ id: HeroTabId; label: string }> = [
  { id: "architecture", label: "01. System Stack" },
  { id: "capabilities", label: "02. Solutions" },
  { id: "product", label: "03. Baniya Book" },
];

function AnimatedDataConnector() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative my-1.5 flex h-5 justify-center" aria-hidden="true">
      <div className="h-full w-px bg-gradient-to-b from-sky-400/70 to-blue-500/70" />
      {!prefersReducedMotion ? (
        <motion.span
          className="absolute top-0 h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(56,189,248,0.9)]"
          animate={{ y: [0, 14, 0], opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}
    </div>
  );
}

export function HeroArchitectureVisual() {
  const [activeTab, setActiveTab] = useState<HeroTabId>("architecture");
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-xl"
    >
      {/* Multi-tone ambient backlight */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-blue-600/25 via-sky-400/15 to-indigo-500/15 blur-3xl"
        aria-hidden="true"
      />

      {/* Subtle architectural frame corners */}
      <div
        className="pointer-events-none absolute -inset-2 rounded-[1.5rem] border border-sky-400/15"
        aria-hidden="true"
      />

      <div className="animate-subtle-float relative overflow-hidden rounded-2xl border border-white/15 bg-[#0A1222]/95 p-4 shadow-navy-panel backdrop-blur-md sm:p-6">
        {/* Top window bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
            <span className="ml-1.5 font-mono text-[11px] text-slate-400 sm:text-xs">
              vedaant.engineering.blueprint
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
            Modular & Scalable
          </span>
        </div>

        {/* Interactive Mode Switcher with sliding pill */}
        <div
          role="tablist"
          aria-label="Explore engineering blueprint views"
          className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-slate-950/75 p-1"
        >
          {heroTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative rounded-lg px-2 py-2 font-mono text-[11px] font-medium transition-colors cursor-pointer sm:text-xs",
                  isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="hero-tab-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 30 }
                    }
                    className="absolute inset-0 rounded-lg bg-blue-600 shadow-sm"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Panel content */}
        <div className="mt-4 min-h-[308px]">
          <AnimatePresence mode="wait">
            {activeTab === "architecture" ? (
              <motion.div
                key="architecture"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Layer 1 */}
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-xl border border-white/10 bg-slate-950/75 p-4 transition-colors hover:border-sky-400/35"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-sky-300">
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      Presentation & UI Layer
                    </span>
                    <Smartphone className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {["JavaScript", "Vue.js • UI", "Responsive SEO"].map((item) => (
                      <div
                        key={item}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-2 text-center font-mono text-[10.5px] text-slate-200 sm:text-[11px]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </motion.div>

                <AnimatedDataConnector />

                {/* Layer 2 */}
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-xl border border-blue-500/35 bg-gradient-to-br from-blue-950/50 to-slate-950/80 p-4 transition-colors hover:border-blue-400/55"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-white">
                      <Code2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                      Application & API Core
                    </span>
                    <Layers className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="rounded-lg border border-white/10 bg-slate-950/80 p-2.5">
                      <div className="font-mono text-[11px] font-medium text-sky-300">
                        PHP • Laravel • CodeIgniter
                      </div>
                      <div className="mt-1 text-[11px] text-slate-400">
                        Custom logic & RESTful APIs
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-slate-950/80 p-2.5">
                      <div className="font-mono text-[11px] font-medium text-sky-300">
                        Shopify • WordPress • Drupal
                      </div>
                      <div className="mt-1 text-[11px] text-slate-400">
                        Commerce & CMS ecosystems
                      </div>
                    </div>
                  </div>
                </motion.div>

                <AnimatedDataConnector />

                {/* Layer 3 */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-xl border border-white/10 bg-slate-950/75 p-3.5 transition-colors hover:border-sky-400/35"
                  >
                    <div className="flex items-center gap-2 font-display text-xs font-semibold text-white">
                      <Database className="h-4 w-4 text-sky-400" aria-hidden="true" />
                      Structured Data
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-slate-400">
                      MySQL & MongoDB schemas
                    </p>
                  </motion.div>
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-xl border border-white/10 bg-slate-950/75 p-3.5 transition-colors hover:border-emerald-400/35"
                  >
                    <div className="flex items-center gap-2 font-display text-xs font-semibold text-white">
                      <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      Maintainable Code
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-slate-400">
                      Built for long-term growth
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ) : null}

            {activeTab === "capabilities" ? (
              <motion.div
                key="capabilities"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {[
                  {
                    icon: Cpu,
                    title: "Custom Software",
                    desc: "Workflow-driven systems built around your exact operations.",
                  },
                  {
                    icon: Globe,
                    title: "Web Platforms",
                    desc: "Fast websites & interactive multi-user web applications.",
                  },
                  {
                    icon: ShoppingCart,
                    title: "E-Commerce Stores",
                    desc: "Shopify storefronts & tailored digital marketplaces.",
                  },
                  {
                    icon: Plug,
                    title: "API & Integrations",
                    desc: "Clean REST APIs connecting apps, payments & tools.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                      transition={{ duration: 0.18 }}
                      className="rounded-xl border border-white/10 bg-slate-950/75 p-4 transition-colors hover:border-sky-400/40"
                    >
                      <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="mt-3 font-display text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {item.desc}
                      </p>
                    </motion.div>
                  );
                })}

                <div className="flex items-center justify-between rounded-xl border border-blue-500/25 bg-blue-600/10 px-4 py-3 sm:col-span-2">
                  <span className="text-xs text-slate-200">
                    Explore all 8 engineering services & domain workflows
                  </span>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-sky-300 hover:text-white"
                  >
                    Services
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            ) : null}

            {activeTab === "product" ? (
              <motion.div
                key="product"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between space-y-4 rounded-xl border border-sky-400/20 bg-slate-950/80 p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sky-300">
                      Product Under Vedaant Software Technology
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                      <WifiOff className="h-3 w-3" aria-hidden="true" />
                      Offline Sync
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    Baniya Book
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    All-in-one business software for Indian merchants,
                    retailers, and SMEs.
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {[
                      { icon: Receipt, label: "GST Billing" },
                      { icon: Barcode, label: "Barcode Stock" },
                      { icon: BookOpen, label: "Party Khata" },
                    ].map((feat) => {
                      const Icon = feat.icon;
                      return (
                        <div
                          key={feat.label}
                          className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200"
                        >
                          <Icon className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                          <span>{feat.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <a
                    href={siteConfig.featuredProduct.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    Visit baniyabuk.com
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <Link
                    href="/products"
                    className="font-mono text-xs text-sky-300 hover:text-white"
                  >
                    View Product Details →
                  </Link>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
