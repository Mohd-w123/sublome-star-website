import React from "react";
import Image from "next/image";

interface PageBannerProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  children?: React.ReactNode;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  image = "/images/hero-port.jpg",
  children,
}: PageBannerProps) {
  return (
    <section className="mx-4 md:mx-6 relative overflow-hidden rounded-[20px] bg-[#071B38] text-white">
      <Image
        src={image}
        alt={title}
        fill
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071B38]/95 via-[#071B38]/80 to-[#003B95]/45" />

      <div className="relative mx-auto max-w-[1380px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
        {eyebrow && (
          <span className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#F26522] backdrop-blur-xs">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 max-w-3xl text-3xl font-light tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
