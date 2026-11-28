"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services-data";

export function ServiceSlider() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollByCard = (direction: "prev" | "next") => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 24
      : 420;
    const nextIdx =
      direction === "next"
        ? Math.min(SERVICES.length - 1, activeIndex + 1)
        : Math.max(0, activeIndex - 1);
    setActiveIndex(nextIdx);
    container.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-20 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F26522]">
              Core Capabilities
            </span>
            <h2 className="mt-2 max-w-2xl text-3xl font-light tracking-tight text-[#111827] sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
              End-to-End Integrated Logistics Services
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Previous service"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#111827] transition hover:border-[#003B95] hover:bg-[#003B95] hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Next service"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#111827] transition hover:border-[#003B95] hover:bg-[#003B95] hover:text-white cursor-pointer"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={scrollRef}
          className="scrollbar-none mt-10 flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2"
        >
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group flex w-[85vw] sm:w-[410px] lg:w-[430px] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] bg-[#ECEBE9] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 85vw, 430px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B38]/40 via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h3 className="text-2xl font-normal tracking-tight text-[#111827] group-hover:text-[#003B95] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#444444]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#003B95] group-hover:text-[#F26522] transition-colors">
                  <span>Explore service</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
