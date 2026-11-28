import React, { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/news-data";
import { QuoteButton } from "@/components/QuoteButton";

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

function ArticleSkeleton() {
  return (
    <div className="mx-auto max-w-[1000px] px-5 pt-10 pb-20 lg:px-8 lg:pt-14 animate-pulse">
      <div className="h-4 w-36 rounded bg-neutral-200" />
      <div className="mt-6 h-6 w-48 rounded-full bg-neutral-200" />
      <div className="mt-4 h-12 w-3/4 rounded bg-neutral-200" />
      <div className="mt-8 h-[360px] w-full rounded-[20px] bg-neutral-200" />
    </div>
  );
}

async function NewsArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="pb-20">
      <div className="mx-auto max-w-[1000px] px-5 pt-10 lg:px-8 lg:pt-14">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#003B95] hover:text-[#F26522] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Latest News</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium text-[#555555]">
          <span className="rounded-full bg-[#F26522]/15 px-3 py-1 font-semibold uppercase tracking-wider text-[#F26522]">
            {article.category}
          </span>
          <span>{article.date}</span>
          <span>&bull;</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="mt-4 text-3xl font-light tracking-tight text-[#111827] sm:text-4xl lg:text-5xl lg:leading-[1.15]">
          {article.title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-[#444444]">{article.excerpt}</p>

        <div className="relative mt-8 h-[300px] overflow-hidden rounded-[20px] sm:h-[440px]">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 1000px) 100vw, 1000px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-[#333333] sm:text-lg">
          {article.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-10 rounded-[20px] bg-[#ECEBE9] p-7 sm:p-9">
          <h2 className="text-xl font-medium text-[#111827]">Key Operational Takeaways</h2>
          <ul className="mt-4 space-y-3">
            {article.keyTakeaways.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#333333]">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#003B95] text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-[20px] bg-[#071B38] p-8 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-light">Need operational support on this corridor?</h3>
            <p className="mt-1 text-sm text-white/75">
              Speak directly with a Sublome Star Shipping specialist.
            </p>
          </div>
          <QuoteButton label="Request a Quote" variant="orange" />
        </div>
      </div>

      {/* Related Stories */}
      <section className="mx-auto max-w-[1380px] px-5 pt-20 lg:px-8">
        <h2 className="text-2xl font-light text-[#111827]">Related Insights</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/news/${item.slug}`}
              className="group rounded-[20px] bg-[#F6F6F4] p-6 transition hover:bg-[#ECEBE9]"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F26522]">
                {item.category}
              </span>
              <h3 className="mt-2 text-lg font-normal text-[#111827] group-hover:text-[#003B95]">
                {item.title}
              </h3>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[#003B95]">
                <span>Read article</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <NewsArticleContent params={params} />
    </Suspense>
  );
}
