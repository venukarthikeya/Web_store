import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BUSINESS_TYPES, WEBSITES } from "@/data/websites";
import { WebsiteCard } from "@/components/WebsiteCard";

export const metadata: Metadata = {
  title: "Browse Websites",
  description:
    "Filter and search ready-to-launch websites for restaurants, salons, gyms, and clinics.",
};

interface BrowsePageProps {
  searchParams: Promise<{ q?: string; type?: string }>;
}

async function BrowseContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string }>;
}) {
  const params = await searchParams;
  const query = (params.q ?? "").trim();
  const activeType = (params.type ?? "").trim();

  const filtered = WEBSITES.filter((site) => {
    const matchesType =
      !activeType ||
      site.businessType.toLowerCase() === activeType.toLowerCase();
    const q = query.toLowerCase();
    const matchesQuery =
      !q ||
      site.name.toLowerCase().includes(q) ||
      site.businessType.toLowerCase().includes(q) ||
      site.shortDescription.toLowerCase().includes(q) ||
      site.features.some((f) => f.toLowerCase().includes(q));

    return matchesType && matchesQuery;
  });

  const hasFilters = Boolean(query || activeType);

  return (
    <>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#111111] sm:text-3xl">
            Browse websites
          </h1>
          <p className="mt-1 text-sm text-[#575754]">
            {filtered.length} {filtered.length === 1 ? "website" : "websites"}
            {activeType ? ` in ${activeType}` : ""}
            {query ? ` matching "${query}"` : ""}
          </p>
        </div>
        {hasFilters ? (
          <Link
            href="/websites"
            className="text-sm font-medium text-[#1d4ed8] hover:underline"
          >
            Clear filters
          </Link>
        ) : null}
      </div>

      {/* Top Filter & Search Bar */}
      <div className="mt-6 flex flex-col gap-4 border-y border-[#e4e4e0] py-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter by business type"
        >
          <Link
            href={query ? `/websites?q=${encodeURIComponent(query)}` : "/websites"}
            aria-current={!activeType ? "true" : undefined}
            className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
              !activeType
                ? "border-[#111111] bg-[#111111] text-white"
                : "border-[#e4e4e0] bg-white text-[#111111] hover:border-[#111111]"
            }`}
          >
            All
          </Link>
          {BUSINESS_TYPES.map((type) => {
            const isActive =
              activeType.toLowerCase() === type.toLowerCase();
            const href = query
              ? `/websites?type=${encodeURIComponent(type)}&q=${encodeURIComponent(query)}`
              : `/websites?type=${encodeURIComponent(type)}`;

            return (
              <Link
                key={type}
                href={href}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-[#e4e4e0] bg-white text-[#111111] hover:border-[#111111]"
                }`}
              >
                {type}
              </Link>
            );
          })}
        </div>

        <form
          action="/websites"
          method="get"
          className="flex w-full gap-2 sm:w-auto"
          role="search"
          aria-label="Search websites"
        >
          {activeType ? (
            <input type="hidden" name="type" value={activeType} />
          ) : null}
          <label htmlFor="browse-search" className="sr-only">
            Search websites
          </label>
          <input
            id="browse-search"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Search..."
            className="w-full rounded-md border border-[#e4e4e0] bg-white px-3 py-1.5 text-sm text-[#111111] placeholder:text-[#575754] focus:border-[#1d4ed8] focus:outline-none sm:w-60"
          />
          <button
            type="submit"
            className="rounded-md border border-[#e4e4e0] bg-white px-3.5 py-1.5 text-sm font-medium text-[#111111] hover:border-[#111111] transition-colors"
          >
            Search
          </button>
        </form>
      </div>

      {/* Product Grid or No Results */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {filtered.map((website) => (
            <WebsiteCard key={website.slug} website={website} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-lg border border-[#e4e4e0] bg-white p-10 text-center">
          <p className="text-base font-medium text-[#111111]">
            No websites match your current filter.
          </p>
          <p className="mt-2 text-sm text-[#575754]">
            Try clearing your search or choosing a different business type.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/websites"
              className="rounded-md border border-[#e4e4e0] bg-white px-4 py-2 text-sm font-medium text-[#111111] hover:border-[#111111] transition-colors"
            >
              Reset filters
            </Link>
            <Link
              href="/request?website=custom"
              className="rounded-md bg-[#1d4ed8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1e40af] transition-colors"
            >
              Request custom website
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export default function BrowsePage({ searchParams }: BrowsePageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Suspense
        fallback={
          <div className="py-12 text-sm text-[#575754]">
            Loading websites...
          </div>
        }
      >
        <BrowseContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
