"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export function ContactForm({
  submitLabel = "Send Message",
  heading,
}: {
  submitLabel?: string;
  heading?: string;
}) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-[20px] bg-[#ECEBE9] p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#003B95]" />
        <h3 className="mt-4 text-2xl font-light text-[#111827]">
          Thank you! Your inquiry has been received.
        </h3>
        <p className="mt-2 text-sm text-[#555555]">
          A specialist from Sublome Star Shipping Pvt. Ltd. will reply within one business day.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 rounded-full bg-[#003B95] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#071B38] cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-[20px] bg-[#ECEBE9] p-6 sm:p-10">
      {heading && <h2 className="text-2xl font-light text-[#111827] mb-2">{heading}</h2>}
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="text"
          required
          placeholder="Your full name*"
          className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm text-[#111827] outline-none focus:border-[#003B95]"
        />
        <input
          type="email"
          required
          placeholder="Business email*"
          className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm text-[#111827] outline-none focus:border-[#003B95]"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="tel"
          required
          placeholder="Phone number*"
          className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm text-[#111827] outline-none focus:border-[#003B95]"
        />
        <input
          type="text"
          placeholder="Company name"
          className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm text-[#111827] outline-none focus:border-[#003B95]"
        />
      </div>
      <select
        required
        defaultValue=""
        className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm text-[#111827] outline-none focus:border-[#003B95]"
      >
        <option value="" disabled>
          Department / Inquiry Type*
        </option>
        <option value="Commercial & Freight Quotes">Commercial &amp; Freight Quotes</option>
        <option value="Port & Vessel Operations (24/7)">Port &amp; Vessel Operations (24/7)</option>
        <option value="Warehousing & CFS Space">Warehousing &amp; CFS Space</option>
        <option value="Customs Clearing & Consulting">Customs Clearing &amp; Consulting</option>
        <option value="Project Cargo Engineering">Project Cargo Engineering</option>
        <option value="General Inquiry">General Inquiry</option>
      </select>
      <textarea
        required
        rows={5}
        placeholder="Tell us about your shipment, port corridor, or operational question*"
        className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm text-[#111827] outline-none focus:border-[#003B95]"
      />
      <label className="flex items-start gap-2.5 text-xs text-[#555555] cursor-pointer">
        <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#003B95]" />
        <span>
          I agree to the processing of my data in accordance with the{" "}
          <Link href="/privacy-policy" className="underline text-[#003B95]">
            Privacy Policy
          </Link>
          .*
        </span>
      </label>
      <button
        type="submit"
        className="w-full rounded-full bg-[#F26522] py-4 text-sm font-medium text-white transition hover:bg-[#071B38] cursor-pointer"
      >
        {submitLabel}
      </button>
    </form>
  );
}
