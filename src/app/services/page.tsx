import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { SERVICES } from "@/data/services-data";
import { SITE_INFO } from "@/data/site-data";
import { PageBanner } from "@/components/PageBanner";
import { QuoteButton } from "@/components/QuoteButton";

export const metadata = {
  title: "Our Services",
  description:
    "Comprehensive maritime freight forwarding, warehousing, transport solutions, customs clearing, and heavy-lift project cargo services by Sublome Star Shipping Pvt. Ltd.",
};

export default function ServicesPage() {
  return (
    <div className="pb-20">
      <PageBanner
        eyebrow="Our Services"
        title="Comprehensive Logistics Solutions"
        description="From ocean freight forwarding and bonded port warehousing to customs compliance and heavy-lift project engineering—Sublome Star delivers integrated control across every mile."
        image="/images/service-freight.jpg"
      >
        <div className="flex flex-wrap gap-3">
          <QuoteButton label="Request a Quote" variant="orange" />
          <Link
            href="/commodities"
            className="rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-[15px] font-medium text-white backdrop-blur-xs transition hover:bg-white hover:text-[#071B38]"
          >
            Explore Commodities
          </Link>
        </div>
      </PageBanner>

      {/* Services Grid */}
      <section className="mx-auto max-w-[1380px] px-5 pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group flex flex-col overflow-hidden rounded-[20px] bg-[#ECEBE9] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#F26522]">
                    {service.subtitle}
                  </span>
                  <h2 className="mt-2 text-2xl font-normal text-[#111827] group-hover:text-[#003B95]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#444444]">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#003B95] group-hover:text-[#F26522]">
                  <span>View service details</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Where We Operate */}
      <section className="mx-auto max-w-[1380px] px-5 pt-20 lg:px-8">
        <div className="rounded-[20px] bg-[#071B38] p-8 text-white sm:p-12 lg:p-14">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F26522]">
                Global Network
              </span>
              <h2 className="mt-2 text-3xl font-light sm:text-4xl">Where We Operate</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                Strategic port desks and inland nodes connecting Indian gateway terminals with the
                Middle East, Southeast Asia, Europe, and Africa.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#F26522] px-6 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-[#071B38] self-start md:self-auto"
            >
              <span>Contact Local Desk</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SITE_INFO.offices.map((office) => (
              <div
                key={office.location}
                className="rounded-2xl border border-white/15 bg-white/6 p-6 backdrop-blur-xs"
              >
                <div className="flex items-center gap-2 text-[#F26522]">
                  <MapPin className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    {office.country}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-normal text-white">{office.location}</h3>
                <p className="mt-1 text-xs font-medium text-white/70">{office.role}</p>
                <p className="mt-3 text-xs leading-relaxed text-white/75">{office.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
