import React from "react";
import { FileText, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { QuoteButton } from "@/components/QuoteButton";

export const metadata = {
  title: "Corporate Brochures",
  description:
    "Explore service capabilities brochures and port capability briefs from Sublome Star Shipping Pvt. Ltd.",
};

const BROCHURES = [
  {
    title: "Sublome Star Corporate Profile 2026",
    category: "Corporate Overview",
    summary:
      "Complete overview of our maritime heritage, gateway port footprint, fleet network, and ISO-aligned governance framework.",
    service: "Other",
  },
  {
    title: "Ocean & Air Freight Forwarding Capabilities",
    category: "Freight Forwarding",
    summary:
      "FCL, LCL, reefer, ISO tank, and break-bulk carrier routing tables across Asia, Middle East, Europe, and Africa.",
    service: "International Freight Forwarding",
  },
  {
    title: "Bonded Warehousing & CFS Specifications",
    category: "Warehousing",
    summary:
      "Facility capacities, WMS tracking capabilities, and customs-bonded storage protocols near JNPT, Mundra, and Chennai.",
    service: "Warehousing",
  },
  {
    title: "Heavy-Lift & Project Cargo Engineering Dossier",
    category: "Project Cargo",
    summary:
      "Method statement templates, multi-axle hydraulic trailer capacities, and OOG marine chartering capabilities.",
    service: "Project Cargo",
  },
];

export default function BrochuresPage() {
  return (
    <div className="pb-20">
      <PageBanner
        eyebrow="Resources"
        title="Service & Corporate Brochures"
        description="Request digital copies of our latest capability dossiers, terminal specifications, and corridor service guides."
        image="/images/service-warehousing.jpg"
      />

      <section className="mx-auto max-w-[1380px] px-5 pt-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {BROCHURES.map((doc) => (
            <div
              key={doc.title}
              className="flex flex-col justify-between rounded-[20px] bg-[#ECEBE9] p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#F26522]">
                    {doc.category}
                  </span>
                  <FileText className="h-6 w-6 text-[#003B95]" />
                </div>
                <h2 className="mt-3 text-2xl font-light text-[#111827]">{doc.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#555555]">{doc.summary}</p>
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-neutral-300 pt-5">
                <QuoteButton
                  service={doc.service}
                  label="Request Digital Pack"
                  className="px-5 py-2.5 text-xs"
                />
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#003B95]">
                  PDF Brief <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
