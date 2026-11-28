import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-5 py-28 text-center">
      <span className="rounded-full bg-[#003B95]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#003B95]">
        404 — Route Not Found
      </span>
      <h1 className="mt-5 text-4xl font-light tracking-tight text-[#111827] sm:text-5xl">
        This shipping lane could not be found.
      </h1>
      <p className="mt-4 text-base text-[#555555]">
        The page you requested may have moved. Return to our homepage or explore our integrated
        logistics services.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#003B95] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#071B38]"
        >
          Back to Home
        </Link>
        <Link
          href="/services"
          className="rounded-full bg-[#F26522] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#071B38]"
        >
          Explore Services
        </Link>
      </div>
    </div>
  );
}
