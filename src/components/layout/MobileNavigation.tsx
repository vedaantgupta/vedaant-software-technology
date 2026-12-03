"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, Menu, Phone, X } from "lucide-react";
import { primaryNavItems } from "@/data/navigation";
import { siteConfig } from "@/lib/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const [openState, setOpenState] = useState<{ open: boolean; pathname: string }>({
    open: false,
    pathname: "",
  });
  const pathname = usePathname();
  const isOpen = openState.open && openState.pathname === pathname;

  const setIsOpen = (next: boolean) => {
    setOpenState({ open: next, pathname });
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenState((prev) => ({ ...prev, open: false }));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-50"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {isOpen ? (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 top-0 z-50 flex flex-col bg-slate-950 text-white"
        >
          <div className="flex h-18 items-center justify-between border-b border-white/10 px-4 sm:px-6">
            <Link href="/" onClick={() => setIsOpen(false)}>
              <BrandLogo variant="dark" size="sm" />
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile primary navigation"
            className="flex-1 overflow-y-auto px-4 py-6 sm:px-6"
          >
            <ul className="space-y-1.5">
              {primaryNavItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors",
                        isActive
                          ? "bg-blue-600/20 text-sky-300 border border-blue-500/30"
                          : "text-slate-200 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="grid grid-cols-1 gap-2 pt-2 text-xs text-slate-300">
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 hover:bg-white/[0.07]"
                >
                  <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 hover:bg-white/[0.07]"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
