import React from "react";
import Link from "next/link";
import { TrendingUp, Ship, ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { QuoteButton } from "@/components/QuoteButton";

export const metadata = {
  title: "Industry Outlook Report 2026",
  description:
    "Maritime trade trends, port infrastructure expansion, and supply chain resilience insights by Sublome Star Shipping Pvt. Ltd.",
};

export default function OutlookReportPage() {
  return (
    <div className="pb-20">
      <PageBanner
        eyebrow="Annual Market Briefing"
        title="Maritime & Logistics Outlook Report 2026"
        description="Strategic intelligence on container capacity cycles, port digitalization, multimodal freight corridors, and commodity trade flows."
        image="/images/hero-port.jpg"
      >
        <QuoteButton label="Request Full Report PDF" variant="orange" />
      </PageBanner>

      <section className="mx-auto max-w-[1380px] px-5 pt-16 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Ship,
              title: "Port Throughput & Berth Efficiency",
              body: "Digital gate automation and pre-arrival EDI clearances are cutting average container dwell times across leading Indian and Gulf transshipment hubs.",
            },
            {
              icon: TrendingUp,
              title: "Multimodal Rail Shift",
              body: "Dedicated rail freight corridors are enabling exporters to lower inland logistics costs by 14–18% while improving sailing cut-off predictability.",
            },
            {
              icon: ShieldCheck,
              title: "Supply Chain Resilience",
              body: "Dual-port routing strategies and bonded CFS safety buffers help manufacturers absorb vessel schedule volatility without line stoppages.",
            },
          ].map((card) => (
            <div key={card.title} className="rounded-[20px] bg-[#ECEBE9] p-8">
              <card.icon className="h-8 w-8 text-[#003B95]" />
              <h2 className="mt-4 text-xl font-normal text-[#111827]">{card.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555555]">{card.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-[20px] bg-[#071B38] p-8 text-white sm:p-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-light sm:text-3xl">
              Want a tailored corridor briefing for your trade lane?
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Schedule a 1-on-1 strategy session with our commercial maritime analysts.
            </p>
          </div>
          <Link
            href="/meet-with-an-expert"
            className="rounded-full bg-[#F26522] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white hover:text-[#071B38] shrink-0 self-start md:self-auto"
          >
            Meet With An Expert
          </Link>
        </div>
      </section>
    </div>
  );
}
