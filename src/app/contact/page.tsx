import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ShieldAlert } from "lucide-react";
import { SITE_INFO } from "@/data/site-data";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us",
  description:
    "Reach Sublome Star Shipping Pvt. Ltd. 24/7 for vessel operations, freight quotations, warehousing capacity, and customs consulting.",
};

export default function ContactPage() {
  return (
    <div className="pb-20">
      <PageBanner
        eyebrow="24/7 Operations & Commercial Support"
        title="Contact Us"
        description="Our teams are ready to answer your questions 24/7. Whether you need operations assistance or have commercial inquiries, please reach out and we will reply within one business day."
        image="/images/difference-bg.jpg"
      />

      <section className="mx-auto max-w-[1380px] px-5 pt-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Contact Cards */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[20px] border border-neutral-200 p-7">
              <h2 className="text-xl font-medium text-[#111827]">Reach us by email or phone</h2>
              <div className="mt-5 space-y-4 text-sm text-[#444444]">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 text-[#F26522] shrink-0" />
                  <div>
                    <div className="font-semibold text-[#111827]">General &amp; Commercial</div>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="hover:text-[#003B95] transition-colors"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 text-[#003B95] shrink-0" />
                  <div>
                    <div className="font-semibold text-[#111827]">Customer Support &amp; Operations</div>
                    <a
                      href={`mailto:${SITE_INFO.operationsEmail}`}
                      className="hover:text-[#003B95] transition-colors"
                    >
                      {SITE_INFO.operationsEmail}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 text-[#003B95] shrink-0" />
                  <div>
                    <div className="font-semibold text-[#111827]">Direct Telephone</div>
                    <a
                      href={`tel:${SITE_INFO.phone.replace(/\s+/g, "")}`}
                      className="hover:text-[#003B95] transition-colors"
                    >
                      {SITE_INFO.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-[#F26522] shrink-0" />
                  <div>
                    <div className="font-semibold text-[#111827]">
                      {SITE_INFO.headquarters.title}
                    </div>
                    <div>{SITE_INFO.headquarters.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 text-[#003B95] shrink-0" />
                  <div>{SITE_INFO.headquarters.hours}</div>
                </div>
              </div>
            </div>

            {/* Whistle Blower / Concern Callout (matches Reload Logistics /contact) */}
            <div className="rounded-[20px] bg-[#071B38] p-7 text-white">
              <div className="flex items-center gap-2.5 text-[#F26522]">
                <ShieldAlert className="h-5 w-5" />
                <h2 className="text-lg font-medium text-white">Need to report a concern?</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Sublome Star Shipping Pvt. Ltd. maintains an independent compliance reporting
                channel for ethical, safety, or anti-bribery concerns.
              </p>
              <Link
                href="/whistle-blower-policy"
                className="mt-5 inline-block rounded-full border border-white/30 px-5 py-2.5 text-xs font-medium text-white transition hover:bg-white hover:text-[#071B38]"
              >
                Read Whistle Blower Policy
              </Link>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <ContactForm heading="Send Us a Message" submitLabel="Submit Inquiry" />
          </div>
        </div>
      </section>

      {/* Regional Offices */}
      <section className="mx-auto max-w-[1380px] px-5 pt-20 lg:px-8">
        <h2 className="text-3xl font-light text-[#111827]">Port Desks &amp; Regional Offices</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_INFO.offices.map((office) => (
            <div key={office.location} className="rounded-[20px] bg-[#F6F6F4] p-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F26522]">
                {office.country}
              </span>
              <h3 className="mt-1.5 text-xl font-normal text-[#111827]">{office.location}</h3>
              <p className="mt-1 text-xs font-medium text-[#003B95]">{office.role}</p>
              <p className="mt-3 text-sm text-[#555555]">{office.address}</p>
              <div className="mt-4 border-t border-neutral-200 pt-3 text-xs text-[#444444] space-y-1">
                <div>{office.phone}</div>
                <div>{office.email}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
