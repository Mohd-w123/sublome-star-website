"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/news-data";

export function NewsFilterGrid() {
  const categories = ["All", ...Array.from(new Set(NEWS_ARTICLES.map((a) => a.category)))];
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === selected);

  return (
    <div>
      {/* Category Pills */}
      <div className="flex flex-wrap gap-2.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition cursor-pointer ${
              selected === cat
                ? "bg-[#003B95] text-white"
                : "bg-[#ECEBE9] text-[#333333] hover:bg-[#071B38] hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <Link
            key={article.slug}
            href={`/news/${article.slug}`}
            className="group flex flex-col overflow-hidden rounded-[20px] bg-[#ECEBE9] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative h-56 overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <div className="flex items-center justify-between text-xs text-[#666666]">
                  <span className="font-semibold uppercase tracking-wider text-[#F26522]">
                    {article.category}
                  </span>
                  <span>{article.date}</span>
                </div>
                <h2 className="mt-3 text-xl font-normal leading-snug text-[#111827] group-hover:text-[#003B95]">
                  {article.title}
                </h2>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#555555]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs font-medium text-[#003B95]">
                <span className="flex items-center gap-1.5 group-hover:text-[#F26522]">
                  Read the story
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="text-[#666666]">{article.readTime}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
