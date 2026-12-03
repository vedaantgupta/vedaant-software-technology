import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";

export function FounderIntroSection() {
  return (
    <section className="border-y border-slate-200/70 bg-white py-16 lg:py-20">
      <Container>
        <div className="rounded-3xl border border-slate-200/80 bg-[#F6F8FC] p-7 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-600/15 bg-white px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-blue-700">
                Leadership & Engineering Roots
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Founder-Led Engineering Focus
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {siteConfig.founder.bio}
              </p>
              <div className="mt-5">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Read our full company story
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#070D1A] font-display text-base font-bold text-sky-300">
                    VG
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-slate-900">
                      {siteConfig.founder.name}
                    </div>
                    <div className="text-xs font-medium text-slate-500">
                      {siteConfig.founder.role}
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-600">
                    <Code2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    <span>PHP • Laravel • Vue.js • MySQL • CMS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
