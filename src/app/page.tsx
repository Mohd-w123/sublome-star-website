import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { CAPABILITIES, HOME_STATS } from "@/data/site-data";
import { NEWS_ARTICLES } from "@/data/news-data";
import { ServiceSlider } from "@/components/ServiceSlider";
import { CapabilityIcon } from "@/components/CapabilityIcons";
import { QuoteButton } from "@/components/QuoteButton";

export default function HomePage() {
  const leadNews = NEWS_ARTICLES[0];
  const secondaryNews = NEWS_ARTICLES.slice(1, 3);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="mx-4 md:mx-6 relative overflow-hidden rounded-[20px] bg-[#071B38] text-white">
        <Image
          src="/images/hero-port.jpg"
          alt="Container ship docked at deep-water maritime terminal"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071B38]/92 via-[#071B38]/72 to-[#003B95]/30" />

        <div className="relative mx-auto max-w-[1380px] px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-20 lg:px-14 lg:pt-36 lg:pb-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-[#F26522]" />
            Sublome Star Shipping Pvt. Ltd.
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-[62px] lg:leading-[1.08]">
            Your Trusted Maritime &amp; Integrated Logistics Specialists.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-xl sm:leading-relaxed">
            Experts in ocean freight forwarding, bonded warehousing, customs clearance, and
            project cargo. We move, store, and manage bulk, break-bulk, and containerized trade
            across global maritime corridors.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-medium tracking-wide text-[#F26522] sm:text-base">
            <span>Sea Freight</span>
            <span className="text-white/40">|</span>
            <span>Road</span>
            <span className="text-white/40">|</span>
            <span>Rail</span>
            <span className="text-white/40">|</span>
            <span>Air Cargo</span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/meet-with-an-expert"
              className="rounded-full bg-[#F26522] px-8 py-4 text-[15px] font-medium text-white transition-all duration-300 hover:bg-white hover:text-[#071B38]"
            >
              Meet With An Expert
            </Link>
            <QuoteButton
              label="Request a Quote"
              variant="outline"
              className="px-8 py-4"
            />
          </div>
        </div>
      </section>

      {/* 2. END-TO-END INTEGRATED LOGISTICS SERVICES (SLIDER) */}
      <ServiceSlider />

      {/* 3. THE SUBLOME STAR DIFFERENCE */}
      <section className="mx-4 md:mx-6 relative overflow-hidden rounded-[20px] bg-[#071B38] text-white">
        <Image
          src="/images/difference-bg.jpg"
          alt="International port terminal and highway corridor at twilight"
          fill
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#071B38]/92 via-[#071B38]/82 to-[#003B95]/75" />

        <div className="relative mx-auto max-w-[1380px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Intro & Checklist */}
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F26522]">
                Operational Excellence
              </span>
              <h2 className="mt-3 text-3xl font-light tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
                The Sublome Star Difference:
              </h2>

              <ul className="mt-8 space-y-4">
                {[
                  "End-to-End Integrated Services",
                  "Global Carrier & Fleet Network",
                  "High-Tech Tracking & Reporting",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-3.5 text-lg font-light text-white/95">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F26522] text-white">
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-[#071B38]"
                >
                  <span>Discover who we are</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right 2x2 Bold Stat Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {HOME_STATS.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-2xl border border-white/15 bg-white/8 p-7 backdrop-blur-xs transition hover:border-[#F26522]/60 hover:bg-white/12"
                >
                  <div className="text-4xl font-light tracking-tight text-[#F26522] sm:text-5xl">
                    {stat.value}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/85">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CAPABILITIES GRID */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F26522]">
                Proven Scale
              </span>
              <h2 className="mt-2 text-3xl font-light tracking-tight text-[#111827] sm:text-4xl lg:text-[44px]">
                Sublome Star Capabilities
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#003B95] hover:text-[#F26522] transition-colors"
            >
              <span>Explore full service matrix</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className="rounded-[20px] border border-neutral-200 bg-white p-8 transition-all duration-300 hover:border-[#003B95]/40 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECEBE9]">
                  <CapabilityIcon type={cap.icon} />
                </div>
                <h3 className="mt-6 text-2xl font-normal tracking-tight text-[#111827]">
                  {cap.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#555555]">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WE ARE CLIENT-CENTRIC BAND */}
      <section className="bg-[#003B95] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-white/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#F26522]">
                Client-First DNA
              </span>
              <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
                We Are Client-Centric
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                Our maritime and port teams pride themselves on being reliable, responsive, and
                deeply specialized in global trade execution. Your cargo timeline is our top
                priority—meet with an expert today to tailor a routing strategy.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/meet-with-an-expert"
                  className="rounded-full bg-[#F26522] px-8 py-4 text-[15px] font-medium text-white transition hover:bg-white hover:text-[#003B95]"
                >
                  Meet With An Expert
                </Link>
                <Link
                  href="/commodities"
                  className="rounded-full border border-white/30 px-7 py-4 text-[15px] font-medium text-white transition hover:bg-white/10"
                >
                  View Commodities
                </Link>
              </div>
            </div>

            {/* Staggered Visual Collage */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              <div className="relative col-span-2 h-64 overflow-hidden rounded-[20px] sm:h-72">
                <Image
                  src="/images/client-centric.jpg"
                  alt="Sublome Star operations team monitoring global shipping routes"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-44 overflow-hidden rounded-[20px] sm:h-52">
                <Image
                  src="/images/service-customs.jpg"
                  alt="Port customs and container coordination"
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-44 overflow-hidden rounded-[20px] sm:h-52">
                <Image
                  src="/images/service-freight.jpg"
                  alt="Ocean container ship freight movement"
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LATEST NEWS (ASYMMETRIC EDITORIAL GRID) */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F26522]">
                Trade &amp; Port Insights
              </span>
              <h2 className="mt-2 text-3xl font-light tracking-tight text-[#111827] sm:text-4xl lg:text-[44px]">
                Latest News
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium text-[#111827] transition hover:border-[#003B95] hover:bg-[#003B95] hover:text-white"
            >
              <span>All news</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Reload-style asymmetric 1 large left + 2 stacked right */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Featured Lead Story */}
            <Link
              href={`/news/${leadNews.slug}`}
              className="group relative flex min-h-[460px] lg:min-h-[600px] lg:col-span-6 items-end overflow-hidden rounded-[20px]"
            >
              <Image
                src={leadNews.image}
                alt={leadNews.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="relative z-10 m-4 w-full rounded-2xl bg-white/88 p-6 backdrop-blur-md sm:m-6 sm:p-8">
                <div className="flex items-center justify-between text-xs font-medium text-[#555555]">
                  <span className="text-[#F26522] font-semibold uppercase tracking-wider">
                    {leadNews.category}
                  </span>
                  <span>{leadNews.date}</span>
                </div>
                <h3 className="mt-3 text-2xl font-light leading-snug text-[#111827] group-hover:text-[#003B95] sm:text-[30px]">
                  {leadNews.title}
                </h3>
                <p className="mt-3 line-clamp-2 text-sm text-[#444444]">{leadNews.excerpt}</p>
              </div>
            </Link>

            {/* Two Stacked Secondary Stories */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              {secondaryNews.map((article) => (
                <Link
                  key={article.slug}
                  href={`/news/${article.slug}`}
                  className="group flex flex-1 flex-col overflow-hidden rounded-[20px] bg-[#ECEBE9] transition hover:shadow-lg sm:flex-row"
                >
                  <div className="relative h-56 w-full shrink-0 overflow-hidden sm:h-auto sm:w-56 md:w-64">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 260px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#666666]">
                        <span className="font-semibold uppercase tracking-wider text-[#F26522]">
                          {article.category}
                        </span>
                        <span>{article.date}</span>
                      </div>
                      <h3 className="mt-3 text-xl font-light leading-snug text-[#111827] group-hover:text-[#003B95]">
                        {article.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-[#555555]">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#003B95] group-hover:text-[#F26522]">
                      <span>Read the story</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
