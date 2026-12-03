"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageSquare, Send, AlertCircle } from "lucide-react";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";

export function ContactInquiryClient() {
  const hasExternalEndpoint = Boolean(siteConfig.contactFormEndpoint);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [serviceInterest, setServiceInterest] = useState(services[0].title);
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function buildBriefText() {
    return [
      `Project Inquiry — Vedaant Software Technology`,
      `Name: ${name || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `Company / Brand: ${company || "Not specified"}`,
      `Area of Interest: ${serviceInterest}`,
      ``,
      `Project Details:`,
      details || "Let's discuss project requirements.",
    ].join("\n");
  }

  function buildMailtoHref() {
    const subject = encodeURIComponent(
      `Project Inquiry: ${serviceInterest} — ${name || "New Client"}`
    );
    const body = encodeURIComponent(buildBriefText());
    return `${siteConfig.contact.emailHref}?subject=${subject}&body=${body}`;
  }

  function buildWhatsAppHref() {
    const text = encodeURIComponent(buildBriefText());
    return `${siteConfig.contact.whatsappHref}?text=${text}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasExternalEndpoint) {
      window.location.href = buildMailtoHref();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(siteConfig.contactFormEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          company,
          serviceInterest,
          details,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to deliver form submission.");
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setCompany("");
      setDetails("");
    } catch {
      setStatus("error");
      setErrorMessage(
        "The external form service could not be reached. Please send your brief directly via Email or WhatsApp below."
      );
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            {hasExternalEndpoint ? "Send a Project Inquiry" : "Project Brief Builder"}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {hasExternalEndpoint
              ? "Complete the form below to submit your inquiry directly, or reach out via Email or WhatsApp."
              : "Fill in your project outline below and dispatch it straight to our inbox or WhatsApp—zero waiting or middlemen."}
          </p>
        </div>

        <span className="rounded-full border border-blue-600/20 bg-blue-50 px-3 py-1 font-mono text-[11px] font-medium text-blue-700">
          {hasExternalEndpoint ? "External Form Connected" : "Direct Email & WhatsApp"}
        </span>
      </div>

      {status === "sent" ? (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            Inquiry submitted successfully
          </div>
          <p className="mt-1.5 text-emerald-800">
            Thank you for contacting Vedaant Software Technology. We will review
            your project brief and respond promptly.
          </p>
        </div>
      ) : null}

      {status === "error" ? (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <div className="flex items-center gap-2 font-semibold">
            <AlertCircle className="h-4 w-4 text-red-600" aria-hidden="true" />
            Submission notice
          </div>
          <p className="mt-1">{errorMessage}</p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-slate-800"
            >
              Your Name <span className="text-blue-600">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Aarav Sharma"
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-slate-800"
            >
              Work Email <span className="text-blue-600">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-company"
              className="block text-sm font-medium text-slate-800"
            >
              Company or Organization
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Optional"
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="block text-sm font-medium text-slate-800"
            >
              Service or Product Interest
            </label>
            <select
              id="contact-service"
              name="serviceInterest"
              value={serviceInterest}
              onChange={(e) => setServiceInterest(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {services.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
              <option value="Baniya Book Inquiry">Baniya Book Product Inquiry</option>
              <option value="General Technology Consultation">
                General Technology Consultation
              </option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-details"
            className="block text-sm font-medium text-slate-800"
          >
            Project Summary & Goals <span className="text-blue-600">*</span>
          </label>
          <textarea
            id="contact-details"
            name="details"
            required
            rows={4}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Describe what you are looking to build, key workflows, or questions about Baniya Book..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
          {hasExternalEndpoint ? (
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === "submitting"}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {status === "submitting" ? "Sending..." : "Submit Inquiry"}
            </Button>
          ) : (
            <Button type="submit" variant="primary" size="lg">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Send Brief via Email
            </Button>
          )}

          <a
            href={buildWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-emerald-600/25 bg-emerald-50 px-5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Send Brief on WhatsApp
          </a>
        </div>
      </form>
    </div>
  );
}
