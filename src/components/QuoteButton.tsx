"use client";

import React from "react";
import { useModals } from "@/components/ModalContext";

export function QuoteButton({
  service = "",
  label = "Request a Quote",
  variant = "primary",
  className = "",
}: {
  service?: string;
  label?: string;
  variant?: "primary" | "orange" | "outline";
  className?: string;
}) {
  const { openQuoteModal } = useModals();

  const styles =
    variant === "orange"
      ? "bg-[#F26522] text-white hover:bg-[#071B38]"
      : variant === "outline"
      ? "border border-white/40 bg-white/10 text-white backdrop-blur-xs hover:bg-white hover:text-[#071B38]"
      : "bg-[#003B95] text-white hover:bg-[#071B38]";

  return (
    <button
      type="button"
      onClick={() => openQuoteModal(service)}
      className={`rounded-full px-7 py-3.5 text-[15px] font-medium transition-all duration-300 cursor-pointer ${styles} ${className}`}
    >
      {label}
    </button>
  );
}

export function PartnerButton({
  label = "Become a Partner",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const { openPartnerModal } = useModals();
  return (
    <button
      type="button"
      onClick={openPartnerModal}
      className={`rounded-full bg-[#F26522] px-7 py-3.5 text-[15px] font-medium text-white transition-all duration-300 hover:bg-[#071B38] cursor-pointer ${className}`}
    >
      {label}
    </button>
  );
}
