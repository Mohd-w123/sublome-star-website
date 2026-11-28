"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/site-data";
import { useModals } from "@/components/ModalContext";

export function Header() {
  const pathname = usePathname();
  const { openQuoteModal, openPartnerModal } = useModals();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(null);
  const [dropdownState, setDropdownState] = useState<{ path: string; label: string } | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);

  const mobileOpen = mobileOpenForPath === pathname;
  const openDropdown = dropdownState?.path === pathname ? dropdownState.label : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const setMobileOpen = (open: boolean) => {
    setMobileOpenForPath(open ? pathname : null);
  };

  const setOpenDropdown = (label: string | null) => {
    setDropdownState(label ? { path: pathname, label } : null);
  };

  return (
    <header
      className={`sticky top-0 z-50 mb-3 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_4px_20px_rgba(7,27,56,0.12)]" : ""
      }`}
    >
      {/* Top Signature Accent Bar */}
      <div className="h-[14px] w-full bg-gradient-to-r from-[#003B95] via-[#003B95] to-[#F26522]" />

      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-5 py-3.5 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center shrink-0" aria-label="Sublome Star Shipping Home">
          <Image
            src="/images/sublome-star-logo.jpg"
            alt="Sublome Star Shipping Pvt. Ltd."
            width={220}
            height={52}
            priority
            className="h-10 w-auto sm:h-12 object-contain mix-blend-multiply"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  item.children?.some((c) => pathname === c.href);

            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-[15px] font-normal transition-colors ${
                    isActive
                      ? "text-[#F26522] font-medium"
                      : "text-[#111827] hover:text-[#003B95]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="flex items-center gap-1">
                  <Link
                    href={item.href}
                    className={`text-[15px] font-normal transition-colors py-2 ${
                      isActive
                        ? "text-[#F26522] font-medium"
                        : "text-[#111827] hover:text-[#003B95]"
                    }`}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} submenu`}
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    className="p-0.5 text-[#555555] hover:text-[#003B95] cursor-pointer"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        openDropdown === item.label ? "rotate-180 text-[#F26522]" : ""
                      }`}
                    />
                  </button>
                </div>

                {openDropdown === item.label && (
                  <div className="absolute left-0 top-full w-64 rounded-xl border border-neutral-100 bg-white p-2 shadow-xl">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setOpenDropdown(null)}
                        className={`block rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                          pathname === child.href
                            ? "bg-[#003B95]/8 text-[#F26522] font-medium underline underline-offset-4"
                            : "text-[#333333] hover:bg-[#F6F6F4] hover:text-[#003B95]"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="rounded-full bg-[#003B95] px-6 py-3 text-[15px] font-normal text-white whitespace-nowrap transition-all duration-300 hover:bg-[#071B38] cursor-pointer"
          >
            Request a Quote
          </button>
          <button
            type="button"
            onClick={openPartnerModal}
            className="rounded-full bg-[#F26522] px-6 py-3 text-[15px] font-normal text-white whitespace-nowrap transition-all duration-300 hover:bg-[#071B38] cursor-pointer"
          >
            Become a Partner
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`flex lg:hidden h-11 w-11 items-center justify-center rounded-full transition-colors cursor-pointer ${
            mobileOpen ? "bg-[#003B95] text-white" : "bg-[#ECEBE9] text-[#111827]"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-5 pb-6 pt-4 shadow-lg max-h-[82vh] overflow-y-auto">
          <nav className="flex flex-col divide-y divide-neutral-100">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="py-3">
                {item.children ? (
                  <div>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="text-base font-medium text-[#111827]"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileAccordion(
                            mobileAccordion === item.label ? null : item.label
                          )
                        }
                        className="p-1.5 text-[#555555]"
                        aria-label={`Expand ${item.label}`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileAccordion === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {mobileAccordion === item.label && (
                      <div className="mt-2 flex flex-col gap-1 pl-3 border-l-2 border-[#F26522]/40">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="py-1.5 text-sm text-[#444444] hover:text-[#003B95]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-base font-medium text-[#111827]"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openQuoteModal();
              }}
              className="w-full rounded-full bg-[#003B95] py-3.5 text-sm font-medium text-white"
            >
              Request a Quote
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openPartnerModal();
              }}
              className="w-full rounded-full bg-[#F26522] py-3.5 text-sm font-medium text-white"
            >
              Become a Partner
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
