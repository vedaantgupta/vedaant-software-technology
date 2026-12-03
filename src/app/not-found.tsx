import { ArrowLeft, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-[#070D1A] py-20 text-white">
      <div className="bg-arch-grid-dark absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative text-center">
        <div className="mx-auto max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-4 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-sky-300">
            Error 404 • Route Not Found
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            This Page Could Not Be Located
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-300">
            The page you requested may have moved or does not exist. Return to
            the Vedaant Software Technology homepage or contact our team directly.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
            <ButtonLink href="/" variant="primary" size="lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
