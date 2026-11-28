import React from "react";
import Link from "next/link";
import { LegalPageData } from "@/data/legal-data";

export function LegalPageView({ data }: { data: LegalPageData }) {
  return (
    <div className="mx-auto max-w-[1000px] px-5 py-14 lg:px-8 lg:py-20">
      <div className="border-b border-neutral-200 pb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F26522]">
          Governance &amp; Legal · Updated {data.updated}
        </span>
        <h1 className="mt-3 text-3xl font-light tracking-tight text-[#111827] sm:text-5xl">
          {data.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#555555]">{data.summary}</p>
      </div>

      <div className="mt-10 space-y-8">
        {data.sections.map((section) => (
          <div key={section.heading} className="rounded-2xl bg-[#F6F6F4] p-7 sm:p-8">
            <h2 className="text-xl font-medium text-[#111827]">{section.heading}</h2>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#444444]">
              {section.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 p-6">
        <p className="text-sm text-[#555555]">
          Questions regarding our compliance policies? Reach our governance team at{" "}
          <span className="font-medium text-[#003B95]">compliance@sublomestar.com</span>.
        </p>
        <Link
          href="/contact"
          className="rounded-full bg-[#003B95] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#071B38]"
        >
          Contact Compliance Desk
        </Link>
      </div>
    </div>
  );
}
