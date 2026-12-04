"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import { SITE_INFO } from "@/data/site-data";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-[#111827] bg-white pt-14 pb-10">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          {/* Left Multi-Column Directory (Matches Reload Logistics 4-col grid) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:max-w-[840px] lg:flex-1">
            {/* Column 1: About */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#111827]">
                About
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#444444]">
                <li>
                  <Link href="/about-us" className="hover:text-[#F26522] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-[#F26522] transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/commodities" className="hover:text-[#F26522] transition-colors">
                    Commodities
                  </Link>
                </li>
                <li>
                  <Link href="/news" className="hover:text-[#F26522] transition-colors">
                    News
                  </Link>
                </li>
                <li>
                  <Link href="/brochures" className="hover:text-[#F26522] transition-colors">
                    Brochures
                  </Link>
                </li>
                <li>
                  <Link href="/outlook-report" className="hover:text-[#F26522] transition-colors">
                    Industry Outlook 2026
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#F26522] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Professional Affiliations */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#111827]">
                Professional Affiliations
              </h3>
              <div className="mt-4 space-y-2.5">
                {SITE_INFO.affiliations.map((aff) => (
                  <Link
                    key={aff.code}
                    href="/about-us#professionalAffiliations"
                    className="flex items-center justify-between rounded-xl border border-neutral-200 bg-[#F6F6F4] px-3 py-2 text-xs font-semibold text-[#003B95] transition hover:border-[#003B95]"
                  >
                    <span>{aff.code}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F26522]" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 3: Locations */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#111827]">
                Locations
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#444444]">
                {SITE_INFO.locationsList.map((loc) => (
                  <li key={loc}>
                    <Link href="/contact" className="hover:text-[#003B95] transition-colors">
                      {loc}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Legal */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#111827]">
                Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#444444]">
                <li>
                  <Link href="/whistle-blower-policy" className="hover:text-[#F26522] transition-colors">
                    Whistle Blower
                  </Link>
                </li>
                <li>
                  <Link
                    href="/anti-bribery-and-anti-corruption-policy"
                    className="hover:text-[#F26522] transition-colors"
                  >
                    Anti Bribery &amp; Corruption
                  </Link>
                </li>
                <li>
                  <Link href="/code-of-conduct" className="hover:text-[#F26522] transition-colors">
                    Code of Conduct
                  </Link>
                </li>
                <li>
                  <Link href="/supplier-terms-conditions" className="hover:text-[#F26522] transition-colors">
                    Supplier T&amp;Cs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/standard-trading-terms-conditions-with-customers"
                    className="hover:text-[#F26522] transition-colors"
                  >
                    Standard Trading T&amp;Cs
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Newsletter Subscription */}
          <div className="lg:w-[360px] shrink-0">
            <h3 className="text-lg font-medium text-[#111827]">
              Subscribe to our Newsletter
            </h3>
            <p className="mt-2 text-sm text-[#555555]">
              Receive monthly freight market briefings, port updates, and trade corridor alerts.
            </p>

            {subscribed ? (
              <div className="mt-4 rounded-2xl bg-[#ECEBE9] p-5 text-sm text-[#111827]">
                <div className="flex items-center gap-2 font-medium text-[#003B95]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Thank you! Your subscription is confirmed.</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 space-y-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your business email*"
                  className="w-full rounded-full border border-neutral-300 bg-[#FAFAFA] px-5 py-3.5 text-sm text-[#111827] outline-none transition focus:border-[#003B95] focus:bg-white"
                />
                <label className="flex items-start gap-2.5 text-xs text-[#555555] cursor-pointer">
                  <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#003B95]" />
                  <span>
                    I agree to receive logistics market updates and newsletters from Sublome Star
                    Shipping Pvt. Ltd.*
                  </span>
                </label>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#1D4E5F] py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#003B95] cursor-pointer"
                >
                  Subscribe to our Newsletter
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Corporate Contact Strip */}
        <div className="mt-12 grid gap-4 rounded-2xl border border-neutral-200 bg-[#F6F6F4] p-5 text-xs text-[#444444] md:grid-cols-3 md:items-center">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F26522]" />
            <span>{SITE_INFO.headquarters.address}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-[#003B95]" />
            <a
              href={`tel:${SITE_INFO.phone.replace(/\s+/g, "")}`}
              className="font-medium text-[#111827] hover:text-[#003B95] transition-colors"
            >
              {SITE_INFO.phone}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Mail className="h-4 w-4 shrink-0 text-[#F26522]" />
            <a
              href={`mailto:${SITE_INFO.operationsEmail}`}
              className="hover:text-[#003B95] transition-colors"
            >
              {SITE_INFO.operationsEmail}
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="hover:text-[#003B95] transition-colors"
            >
              {SITE_INFO.email}
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Brand Bar */}
        <div className="mt-8 flex flex-col gap-4 border-t border-neutral-200 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/sublome-star-logo.png"
              alt="Sublome Star Shipping Pvt. Ltd."
              width={1012}
              height={292}
              className="h-8 w-auto object-contain"
            />
            <span className="text-xs text-[#666666]">
              &copy; 2026 {SITE_INFO.name} All rights reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#555555]">
            <Link href="/terms-and-conditions" className="hover:text-[#003B95] transition-colors">
              Terms and conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#003B95] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/meet-with-an-expert" className="font-medium text-[#003B95] hover:text-[#F26522] transition-colors">
              Meet With An Expert
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
