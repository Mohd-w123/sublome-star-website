import React from "react";
import { LEGAL_PAGES } from "@/data/legal-data";
import { LegalPageView } from "@/components/LegalPageView";

const data = LEGAL_PAGES["anti-bribery-and-anti-corruption-policy"];
export const metadata = { title: data.title, description: data.summary };

export default function AntiBriberyPage() {
  return <LegalPageView data={data} />;
}
