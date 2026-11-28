"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import Link from "next/link";
import { X, CheckCircle2 } from "lucide-react";

interface ModalContextType {
  openQuoteModal: (defaultService?: string) => void;
  openPartnerModal: () => void;
}

const ModalContext = createContext<ModalContextType>({
  openQuoteModal: () => {},
  openPartnerModal: () => {},
});

export function useModals() {
  return useContext(ModalContext);
}

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [partnerOpen, setPartnerOpen] = useState(false);
  const [defaultService, setDefaultService] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuoteOpen(false);
        setPartnerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openQuoteModal = (service = "") => {
    setDefaultService(service);
    setPartnerOpen(false);
    setQuoteOpen(true);
  };

  const openPartnerModal = () => {
    setQuoteOpen(false);
    setPartnerOpen(true);
  };

  return (
    <ModalContext.Provider value={{ openQuoteModal, openPartnerModal }}>
      {children}
      {quoteOpen && (
        <RequestQuoteModal
          defaultService={defaultService}
          onClose={() => setQuoteOpen(false)}
        />
      )}
      {partnerOpen && <BecomePartnerModal onClose={() => setPartnerOpen(false)} />}
    </ModalContext.Provider>
  );
}

function RequestQuoteModal({
  defaultService,
  onClose,
}: {
  defaultService: string;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState(defaultService);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#ECEBE9] text-[#111827] transition hover:bg-[#003B95] hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="inline-block rounded-full bg-[#003B95]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#003B95]">
          Sublome Star Shipping Desk
        </span>
        <h2 id="quote-modal-title" className="mt-3 text-3xl font-light tracking-tight text-[#111827]">
          Request a Quote
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#555555]">
          Please submit your cargo and routing details below and one of our logistics specialists
          will respond within one business day.
        </p>

        {submitted ? (
          <div className="mt-8 rounded-2xl bg-[#F6F6F4] p-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#003B95]" />
            <h3 className="mt-4 text-xl font-medium text-[#111827]">
              Thank you! Your quote request has been received.
            </h3>
            <p className="mt-2 text-sm text-[#555555]">
              Our commercial desk at Sublome Star Shipping Pvt. Ltd. is reviewing your requirement
              and will reach out shortly with a tailored proposal.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#003B95] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#071B38] cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Your name*"
                className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#003B95] focus:bg-white"
              />
              <input
                type="email"
                required
                placeholder="Business email*"
                className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#003B95] focus:bg-white"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="tel"
                required
                placeholder="Phone number*"
                className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#003B95] focus:bg-white"
              />
              <select
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#003B95] focus:bg-white"
              >
                <option value="">Select service*</option>
                <option value="International Freight Forwarding">
                  International Freight Forwarding
                </option>
                <option value="Warehousing">Warehousing</option>
                <option value="Transport Solutions">Transport Solutions</option>
                <option value="Customs Clearing & Consulting">
                  Customs Clearing &amp; Consulting
                </option>
                <option value="Project Cargo">Project Cargo</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Commodity / Cargo type*"
                className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#003B95] focus:bg-white"
              />
              <input
                type="text"
                placeholder="Origin port / city — Destination"
                className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#003B95] focus:bg-white"
              />
            </div>
            <textarea
              required
              rows={4}
              placeholder="Request / Service Details (volume, container size, Incoterms, target schedule)*"
              className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#003B95] focus:bg-white"
            />
            <div className="space-y-2.5 pt-1 text-xs text-[#555555]">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#003B95]" />
                <span>
                  Yes, keep me updated on Sublome Star Shipping trade corridors, insights, and
                  service announcements.
                </span>
              </label>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#003B95]" />
                <span>
                  By submitting this form, I agree to the processing of my details as described in
                  the{" "}
                  <Link href="/privacy-policy" onClick={onClose} className="underline text-[#003B95]">
                    Privacy Policy
                  </Link>
                  .*
                </span>
              </label>
            </div>
            <button
              type="submit"
              className="mt-2 w-full rounded-full bg-[#F26522] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#071B38] cursor-pointer"
            >
              Submit Quote Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function BecomePartnerModal({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-modal-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#ECEBE9] text-[#111827] transition hover:bg-[#F26522] hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="inline-block rounded-full bg-[#F26522]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#F26522]">
          Global Carrier &amp; Agency Network
        </span>
        <h2 id="partner-modal-title" className="mt-3 text-3xl font-light tracking-tight text-[#111827]">
          Become a Partner
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#555555]">
          Join Sublome Star Shipping Pvt. Ltd.&apos;s vetted network of fleet operators, port
          agents, warehouse owners, and regional freight partners.
        </p>

        {submitted ? (
          <div className="mt-8 rounded-2xl bg-[#F6F6F4] p-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#F26522]" />
            <h3 className="mt-4 text-xl font-medium text-[#111827]">
              Partnership application submitted!
            </h3>
            <p className="mt-2 text-sm text-[#555555]">
              Our vendor &amp; agency onboarding team will review your capabilities and respond
              within two business days.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#003B95] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#071B38] cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="text"
              required
              placeholder="Full name*"
              className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#F26522] focus:bg-white"
            />
            <input
              type="text"
              required
              placeholder="Company / Organization name*"
              className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#F26522] focus:bg-white"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="email"
                required
                placeholder="Business email*"
                className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#F26522] focus:bg-white"
              />
              <input
                type="tel"
                required
                placeholder="Phone number*"
                className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#F26522] focus:bg-white"
              />
            </div>
            <select
              required
              defaultValue=""
              className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#F26522] focus:bg-white"
            >
              <option value="" disabled>
                Region you operate in*
              </option>
              <option value="India & South Asia">India &amp; South Asia</option>
              <option value="Middle East">Middle East</option>
              <option value="Asia-Pacific">Asia-Pacific</option>
              <option value="Africa">Africa</option>
              <option value="Europe">Europe</option>
              <option value="Americas">Americas</option>
            </select>
            <textarea
              required
              rows={3}
              placeholder="Describe your fleet, port agency capabilities, or warehouse facilities*"
              className="w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#F26522] focus:bg-white"
            />
            <label className="flex items-start gap-2.5 text-xs text-[#555555] cursor-pointer">
              <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#F26522]" />
              <span>
                I confirm adherence to Sublome Star Shipping&apos;s{" "}
                <Link href="/supplier-terms-conditions" onClick={onClose} className="underline text-[#003B95]">
                  Supplier Terms &amp; Conditions
                </Link>{" "}
                and{" "}
                <Link href="/anti-bribery-and-anti-corruption-policy" onClick={onClose} className="underline text-[#003B95]">
                  Anti-Bribery Policy
                </Link>
                .*
              </span>
            </label>
            <button
              type="submit"
              className="mt-2 w-full rounded-full bg-[#003B95] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#071B38] cursor-pointer"
            >
              Submit Partnership Inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
