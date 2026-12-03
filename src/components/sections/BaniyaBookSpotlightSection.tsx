import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { products } from "@/data/products";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { BaniyaBookMockup } from "@/components/visuals/BaniyaBookMockup";

export function BaniyaBookSpotlightSection() {
  const baniyaBook = products[0];

  return (
    <section className="relative overflow-hidden bg-[#0B1324] py-20 text-white lg:py-28">
      <div className="bg-arch-grid-dark absolute inset-0 opacity-45" aria-hidden="true" />
      <div
        className="pointer-events-none absolute right-0 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-blue-600/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <FadeIn direction="left" className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-sky-300">
              Product Under Vedaant Software Technology
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
              Introducing Baniya Book — Smarter Business Management.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {baniyaBook.shortDescription}
            </p>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-slate-300">
              <span className="font-semibold text-sky-300">
                Brand & Product Distinction:{" "}
              </span>
              Vedaant Software Technology is the parent software company;{" "}
              <strong className="font-semibold text-white">Baniya Book</strong>{" "}
              is an independent all-in-one business software product developed
              under our brand and operated at{" "}
              <a
                href={baniyaBook.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-sky-400/60 underline-offset-2 hover:text-white"
              >
                baniyabuk.com
              </a>
              .
            </div>

            <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {baniyaBook.verifiedFeatures.map((feature) => (
                <li
                  key={feature.title}
                  className="flex items-start gap-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <span>{feature.title}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <ButtonLink
                href={baniyaBook.officialUrl}
                external
                variant="primary"
                size="lg"
              >
                Explore Product
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <Link
                href="/products"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Product Details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.1} className="lg:col-span-6">
            <BaniyaBookMockup />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
