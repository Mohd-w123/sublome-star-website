import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { COMMODITIES } from "@/data/services-data";
import { PageBanner } from "@/components/PageBanner";
import { QuoteButton } from "@/components/QuoteButton";

export const metadata = {
  title: "Commodities Transport",
  description:
    "Comprehensive shipping, warehousing, and export clearance solutions for Soft Commodities and Metals & Minerals.",
};

export default function CommoditiesPage() {
  const sections = [COMMODITIES.soft, COMMODITIES.metals];

  return (
    <div className="pb-20">
      <PageBanner
        eyebrow="Commodities Transport"
        title="Comprehensive Logistics Solutions for Your Commodities"
        description="Specialized port handling, bonded storage, containerization, and global ocean freight engineered around the distinct preservation and security demands of global commodity trade."
        image="/images/commodity-metals.jpg"
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#softCommodities"
            className="rounded-full bg-[#F26522] px-6 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-[#071B38]"
          >
            Soft Commodities
          </a>
          <a
            href="#metalsMinerals"
            className="rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-xs transition hover:bg-white hover:text-[#071B38]"
          >
            Metals &amp; Minerals
          </a>
        </div>
      </PageBanner>

      <div className="mx-auto max-w-[1380px] px-5 pt-16 space-y-20 lg:px-8 lg:pt-20">
        {sections.map((sec, idx) => (
          <section
            key={sec.id}
            id={sec.id}
            className="scroll-mt-28 rounded-[20px] bg-[#ECEBE9] p-6 sm:p-10 lg:p-12"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative h-[320px] overflow-hidden rounded-[20px] bg-white sm:h-[420px]">
                  <Image
                    src={sec.image}
                    alt={sec.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F26522]">
                  {sec.subtitle}
                </span>
                <h2 className="mt-2 text-3xl font-light tracking-tight text-[#111827] sm:text-4xl">
                  {sec.title}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#444444]">
                  {sec.description}
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {sec.items.map((item) => (
                    <div key={item.name} className="rounded-2xl bg-white p-5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#003B95]/10 text-[#003B95]">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </span>
                        <h3 className="text-sm font-semibold text-[#111827]">{item.name}</h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#555555]">{item.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <QuoteButton
                    service="International Freight Forwarding"
                    label={`Ship ${sec.title}`}
                  />
                  <Link
                    href="/meet-with-an-expert"
                    className="rounded-full border border-neutral-300 bg-white px-6 py-3.5 text-sm font-medium text-[#111827] transition hover:border-[#003B95] hover:text-[#003B95]"
                  >
                    Speak to Commodity Desk
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
