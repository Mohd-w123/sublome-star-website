import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Award, Shield, Compass, HeartHandshake } from "lucide-react";
import { HOME_STATS, SITE_INFO } from "@/data/site-data";
import { PageBanner } from "@/components/PageBanner";
import { QuoteButton, PartnerButton } from "@/components/QuoteButton";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Sublome Star Shipping Pvt. Ltd., our heritage since 2014, global port affiliations, and client-first maritime logistics operations.",
};

export default function AboutUsPage() {
  return (
    <div className="pb-20">
      <PageBanner
        eyebrow="About Sublome Star Shipping Pvt. Ltd."
        title="Leading Integrated Maritime & Logistics Excellence Since 2014"
        description="Built on operational precision, transparent compliance, and deep port relationships, Sublome Star Shipping connects manufacturers, commodity traders, and industrial enterprises to global markets."
        image="/images/client-centric.jpg"
      >
        <div className="flex flex-wrap gap-3">
          <QuoteButton label="Request a Quote" variant="orange" />
          <PartnerButton label="Become a Partner" />
        </div>
      </PageBanner>

      {/* Who We Are */}
      <section id="whoWeAre" className="scroll-mt-28 mx-auto max-w-[1380px] px-5 pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F26522]">
              Who We Are
            </span>
            <h2 className="mt-2 text-3xl font-light tracking-tight text-[#111827] sm:text-4xl">
              Your Trusted, Independent Logistics Partner
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#444444]">
              Founded in 2014 and headquartered in Navi Mumbai, Sublome Star Shipping Pvt. Ltd.
              has evolved from a specialized ocean freight and customs agency into a full-spectrum
              multimodal supply chain partner.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#444444]">
              Our independence allows us to select the optimal shipping lines, rail corridors,
              bonded warehouses, and heavy-haul carriers for every consignment—ensuring unbiased
              routing decisions focused purely on speed, safety, and landed cost efficiency.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {HOME_STATS.map((stat) => (
                <div key={stat.value} className="rounded-2xl bg-[#ECEBE9] p-5">
                  <div className="text-3xl font-light text-[#003B95]">{stat.value}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="relative h-72 overflow-hidden rounded-[20px] sm:h-80">
              <Image
                src="/images/hero-port.jpg"
                alt="Sublome Star Maritime Operations"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Compass,
                  title: "Precision Routing",
                  text: "Multi-port contingencies & proactive vessel monitoring.",
                },
                {
                  icon: Shield,
                  title: "Zero-Gap Compliance",
                  text: "ISO-aligned governance & strict anti-bribery controls.",
                },
                {
                  icon: HeartHandshake,
                  title: "24/7 Ownership",
                  text: "Dedicated account desks from booking to final delivery.",
                },
              ].map((val) => (
                <div key={val.title} className="rounded-2xl border border-neutral-200 p-5">
                  <val.icon className="h-6 w-6 text-[#F26522]" />
                  <h3 className="mt-3 text-sm font-semibold text-[#111827]">{val.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#555555]">{val.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Affiliations */}
      <section
        id="professionalAffiliations"
        className="scroll-mt-28 mx-auto max-w-[1380px] px-5 pt-20 lg:px-8"
      >
        <div className="rounded-[20px] bg-[#071B38] p-8 text-white sm:p-12 lg:p-14">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F26522]">
            Accreditations &amp; Governance
          </span>
          <h2 className="mt-2 text-3xl font-light sm:text-4xl">Professional Affiliations</h2>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            Our operations align with leading domestic and international maritime, freight
            forwarding, and quality assurance frameworks.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_INFO.affiliations.map((aff) => (
              <div
                key={aff.code}
                className="rounded-2xl border border-white/15 bg-white/8 p-6 backdrop-blur-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-semibold text-[#F26522]">{aff.code}</span>
                  <Award className="h-5 w-5 text-white/60" />
                </div>
                <h3 className="mt-3 text-sm font-medium text-white">{aff.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/75">{aff.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Social Responsibility */}
      <section className="mx-auto max-w-[1380px] px-5 pt-20 lg:px-8">
        <div className="grid gap-10 rounded-[20px] bg-[#ECEBE9] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#003B95]">
              Sustainability &amp; Community
            </span>
            <h2 className="mt-2 text-3xl font-light text-[#111827]">
              Corporate Social Responsibility
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#444444]">
              Sublome Star Shipping Pvt. Ltd. actively supports lower-emission intermodal rail
              shifting, coastal port community welfare initiatives, and strict driver and
              stevedoring safety training across every terminal we serve.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/outlook-report"
              className="rounded-full bg-[#003B95] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#071B38]"
            >
              Read Outlook Report
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-neutral-400 px-7 py-3.5 text-sm font-medium text-[#111827] transition hover:border-[#003B95] hover:text-[#003B95]"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
