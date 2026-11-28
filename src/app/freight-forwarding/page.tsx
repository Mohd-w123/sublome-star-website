import React from "react";
import { SERVICES } from "@/data/services-data";
import { ServicePageView } from "@/components/ServicePageView";

const service = SERVICES.find((s) => s.slug === "freight-forwarding")!;

export const metadata = {
  title: service.title,
  description: service.shortDescription,
};

export default function FreightForwardingPage() {
  return <ServicePageView service={service} />;
}
