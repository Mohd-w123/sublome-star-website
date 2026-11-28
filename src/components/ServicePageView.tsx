import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { ServiceDetail, SERVICES } from "@/data/services-data";
import { PageBanner } from "@/components/PageBanner";
import { QuoteButton } from "@/components/QuoteButton";

export function ServicePageView({ service }: { service: ServiceDetail }) {
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="pb-20">
      <PageBanner
        eyebrow="Sublome Star Services"
        title={service.heroTitle}
        description={service.shortDescription}
        image={service.image}
      >
        <div className="flex flex-wrap gap-3">
          <QuoteButton service={service.title} label={`Request ${service.title} Quote`} variant="orange" />
          <Link
            href="/meet-with-an-expert"
            className="rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-[15px] font-medium text-white backdrop-blur-xs transition hover:bg-white hover:text-[#071B38]"
          >
            Meet With An Expert
          </Link>
        </div>
      </PageBanner>

      {/* Intro + Highlights */}
      <section className="mx-auto max-w-[1380px] px-5 pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F26522]">
              {service.subtitle}
            </span>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-[#111827] sm:text-4xl">
              Seamless, End-to-End Execution for Your Cargo
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#444444]">{service.intro}</p>

            <h3 className="mt-8 text-lg font-medium text-[#111827]">Our Services Include:</h3>
            <ul className="mt-4 space-y-3">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-[#333333]">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#003B95]/10 text-[#003B95]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-[360px] w-full overflow-hidden rounded-[20px] bg-[#ECEBE9] sm:h-[460px]">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Sublome Star */}
      <section className="mx-auto max-w-[1380px] px-5 pt-20 lg:px-8">
        <div className="rounded-[20px] bg-[#ECEBE9] p-8 sm:p-12 lg:p-14">
          <h2 className="text-2xl font-light tracking-tight text-[#111827] sm:text-3xl">
            Why Choose Sublome Star for {service.title}?
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {service.whyChoose.map((card, i) => (
              <div key={card.title} className="rounded-2xl bg-white p-7 shadow-xs">
                <span className="text-xs font-semibold text-[#F26522]">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-normal text-[#111827]">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#555555]">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep-Dive Pillars */}
      <section className="mx-auto max-w-[1380px] px-5 pt-16 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {service.sections.map((sec) => (
            <div
              key={sec.title}
              className="rounded-[20px] border border-neutral-200 bg-white p-8 sm:p-10"
            >
              <h3 className="text-2xl font-light text-[#111827]">{sec.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#555555]">{sec.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Strip */}
      <section className="mx-4 md:mx-6 mt-16 rounded-[20px] bg-[#003B95] px-6 py-12 text-white sm:px-12">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-light sm:text-3xl">{service.ctaHeading}</h2>
            <p className="mt-2 max-w-2xl text-sm text-white/80 sm:text-base">{service.ctaText}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <QuoteButton service={service.title} label="Request a Quote" variant="orange" />
            <Link
              href="/contact"
              className="rounded-full border border-white/30 px-7 py-3.5 text-[15px] font-medium text-white transition hover:bg-white hover:text-[#003B95]"
            >
              Contact Desk
            </Link>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="mx-auto max-w-[1380px] px-5 pt-16 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-light text-[#111827]">Explore Other Services</h2>
          <Link href="/services" className="text-sm font-medium text-[#003B95] hover:text-[#F26522]">
            View all services
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {otherServices.map((item) => (
            <Link
              key={item.slug}
              href={item.href}
              className="group rounded-2xl bg-[#F6F6F4] p-6 transition hover:bg-[#ECEBE9]"
            >
              <h3 className="text-lg font-normal text-[#111827] group-hover:text-[#003B95]">
                {item.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#555555]">
                {item.shortDescription}
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#F26522]">
                <span>Learn more</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
