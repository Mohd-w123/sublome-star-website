import React from "react";
import { PageBanner } from "@/components/PageBanner";
import { NewsFilterGrid } from "@/components/NewsFilterGrid";

export const metadata = {
  title: "Latest News & Insights",
  description:
    "Maritime corridors, port terminal updates, export documentation checklists, and supply chain intelligence from Sublome Star Shipping Pvt. Ltd.",
};

export default function NewsPage() {
  return (
    <div className="pb-20">
      <PageBanner
        eyebrow="Trade & Maritime Intelligence"
        title="Latest News & Insights"
        description="Operational briefings on port turnaround, customs compliance, bonded warehousing, and heavy-lift corridor planning."
        image="/images/service-freight.jpg"
      />

      <section className="mx-auto max-w-[1380px] px-5 pt-14 lg:px-8 lg:pt-16">
        <NewsFilterGrid />
      </section>
    </div>
  );
}
