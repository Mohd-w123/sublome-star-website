import React from "react";
import { LEGAL_PAGES } from "@/data/legal-data";
import { LegalPageView } from "@/components/LegalPageView";

const data = LEGAL_PAGES["whistle-blower-policy"];
export const metadata = { title: data.title, description: data.summary };

export default function WhistleBlowerPage() {
  return <LegalPageView data={data} />;
}
