import React from "react";
import {
  Ship,
  ShieldCheck,
  Warehouse,
  Globe2,
  Container,
  Route,
} from "lucide-react";

export function CapabilityIcon({ type }: { type: string }) {
  const cls = "h-7 w-7 text-[#003B95]";
  switch (type) {
    case "multimodal":
      return <Route className={cls} strokeWidth={1.6} />;
    case "vessel":
      return <Ship className={cls} strokeWidth={1.6} />;
    case "shield":
      return <ShieldCheck className={cls} strokeWidth={1.6} />;
    case "warehouse":
      return <Warehouse className={cls} strokeWidth={1.6} />;
    case "crane":
      return <Container className={cls} strokeWidth={1.6} />;
    default:
      return <Globe2 className={cls} strokeWidth={1.6} />;
  }
}
