import React from "react";
import { Calendar, Compass, ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Meet With An Expert",
  description:
    "Schedule a supply chain, freight routing, customs compliance, or project cargo consultation with Sublome Star Shipping Pvt. Ltd.",
};

export default function MeetWithExpertPage() {
  return (
    <div className="pb-20">
      <PageBanner
        eyebrow="Dedicated Advisory"
        title="Meet With An Expert"
        description="Connect directly with our senior freight forwarding, customs brokerage, and project engineering specialists to design resilient shipping corridors."
        image="/images/client-centric.jpg"
      />

      <section className="mx-auto max-w-[1380px] px-5 pt-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <h2 className="text-3xl font-light text-[#111827]">
              What We Cover in Your Consultation
            </h2>
            <p className="text-sm leading-relaxed text-[#555555] sm:text-base">
              Whether you are evaluating alternative port gateways, structuring annual freight
              tenders, or planning a heavy-lift capital equipment shipment, our experts prepare
              actionable routing and landed-cost options.
            </p>

            {[
              {
                icon: Compass,
                title: "Route & Port Feasibility",
                text: "Compare transit times, vessel frequencies, and ICD rail pairings across JNPT, Mundra, Chennai, Dubai, and Singapore.",
              },
              {
                icon: ShieldCheck,
                title: "Customs & Duty Optimization",
                text: "Review HS classification, bonded warehousing deferral, and export compliance requirements prior to dispatch.",
              },
              {
                icon: Calendar,
                title: "Rapid Scheduling",
                text: "Receive confirmation within 4 business hours for video or in-person consultations at our Mumbai HQ or port offices.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 rounded-2xl border border-neutral-200 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#003B95]/10 text-[#003B95]">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-medium text-[#111827]">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#555555]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              heading="Book Your Specialist Consultation"
              submitLabel="Schedule Consultation"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
