import React from "react";
import { LEGAL_PAGES } from "@/data/legal-data";
import { LegalPageView } from "@/components/LegalPageView";

const data = LEGAL_PAGES["standard-trading-terms-conditions-with-customers"];
export const metadata = { title: data.title, description: data.summary };

export default function StandardTradingTermsPage() {
  return <LegalPageView data={data} />;
}
