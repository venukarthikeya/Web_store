"use client";

import { useState, type FormEvent } from "react";
import { BUSINESS_TYPES, WEBSITES } from "@/data/websites";

interface RequestFormProps {
  initialWebsite: string;
}

export function RequestForm({ initialWebsite }: RequestFormProps) {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState<string>(BUSINESS_TYPES[0]);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [websiteSlug, setWebsiteSlug] = useState(initialWebsite);
  const [message, setMessage] = useState("");
  const [companyFax, setCompanyFax] = useState(""); // honeypot

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (!phone.trim() && !email.trim()) {
      setStatus("error");
      setErrorMessage("Please enter either a phone number or an email address.");
      return;
    }

    setStatus("submitting");
    const backendUrl =
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000";
    try {
      const res = await fetch(`${backendUrl}/api/requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          businessName,
          businessType,
          phone,
          email,
          websiteSlug,
          message,
          company_fax: companyFax,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setName("");
      setBusinessName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-lg border border-[#e4e4e0] bg-white p-8"
      >
        <h2 className="text-lg font-semibold text-[#111111]">
          Request received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#575754]">
          Thank you. Your website request has been saved and we will follow up
          using the phone or email you provided.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-md border border-[#e4e4e0] bg-white px-4 py-2 text-sm font-medium text-[#111111] hover:border-[#111111] transition-colors"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-lg border border-[#e4e4e0] bg-white p-6 sm:p-8"
      noValidate
    >
      {/* Honeypot field — hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_fax">Company Fax</label>
        <input
          id="company_fax"
          name="company_fax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyFax}
          onChange={(e) => setCompanyFax(e.target.value)}
        />
      </div>

      {status === "error" && errorMessage ? (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="req-name"
            className="block text-sm font-medium text-[#111111]"
          >
            Your name
          </label>
          <input
            id="req-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#e4e4e0] bg-white px-3 py-2 text-sm text-[#111111] focus:border-[#1d4ed8] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="req-business-name"
            className="block text-sm font-medium text-[#111111]"
          >
            Business name
          </label>
          <input
            id="req-business-name"
            name="businessName"
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#e4e4e0] bg-white px-3 py-2 text-sm text-[#111111] focus:border-[#1d4ed8] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="req-business-type"
            className="block text-sm font-medium text-[#111111]"
          >
            Business type
          </label>
          <select
            id="req-business-type"
            name="businessType"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#e4e4e0] bg-white px-3 py-2 text-sm text-[#111111] focus:border-[#1d4ed8] focus:outline-none"
          >
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="req-website"
            className="block text-sm font-medium text-[#111111]"
          >
            Chosen website
          </label>
          <select
            id="req-website"
            name="websiteSlug"
            value={websiteSlug}
            onChange={(e) => setWebsiteSlug(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#e4e4e0] bg-white px-3 py-2 text-sm text-[#111111] focus:border-[#1d4ed8] focus:outline-none"
          >
            {WEBSITES.map((site) => (
              <option key={site.slug} value={site.slug}>
                {site.name} ({site.businessType})
              </option>
            ))}
            <option value="custom">Custom website</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="req-phone"
            className="block text-sm font-medium text-[#111111]"
          >
            Phone{" "}
            <span className="font-normal text-[#575754]">
              (phone or email required)
            </span>
          </label>
          <input
            id="req-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#e4e4e0] bg-white px-3 py-2 text-sm text-[#111111] focus:border-[#1d4ed8] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="req-email"
            className="block text-sm font-medium text-[#111111]"
          >
            Email{" "}
            <span className="font-normal text-[#575754]">
              (phone or email required)
            </span>
          </label>
          <input
            id="req-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#e4e4e0] bg-white px-3 py-2 text-sm text-[#111111] focus:border-[#1d4ed8] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="req-message"
          className="block text-sm font-medium text-[#111111]"
        >
          Message <span className="font-normal text-[#575754]">(optional)</span>
        </label>
        <textarea
          id="req-message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Any notes about your business, pages you need, or timing..."
          className="mt-1.5 w-full rounded-md border border-[#e4e4e0] bg-white px-3 py-2 text-sm text-[#111111] placeholder:text-[#575754] focus:border-[#1d4ed8] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-md bg-[#1d4ed8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1e40af] disabled:opacity-60 transition-colors sm:w-auto"
      >
        {status === "submitting" ? "Sending..." : "Submit request"}
      </button>
    </form>
  );
}
