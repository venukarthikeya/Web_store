import type { Metadata } from "next";
import { Suspense } from "react";
import { WEBSITES } from "@/data/websites";
import { RequestForm } from "@/components/RequestForm";

export const metadata: Metadata = {
  title: "Request a Website",
  description:
    "Request one of our ready-to-launch local business websites or a custom build.",
};

interface RequestPageProps {
  searchParams: Promise<{ website?: string }>;
}

async function RequestFormLoader({
  searchParams,
}: {
  searchParams: Promise<{ website?: string }>;
}) {
  const params = await searchParams;
  const requested = (params.website ?? "").trim();
  const validSlugs = new Set([...WEBSITES.map((w) => w.slug), "custom"]);
  const initialWebsite = validSlugs.has(requested)
    ? requested
    : WEBSITES[0].slug;

  return <RequestForm initialWebsite={initialWebsite} />;
}

export default function RequestPage({ searchParams }: RequestPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-2xl font-semibold tracking-tight text-[#111111] sm:text-3xl">
        Request a website
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-[#575754]">
        Tell us about your business and which website you want to start from.
      </p>

      <div className="mt-8">
        <Suspense
          fallback={
            <div className="rounded-lg border border-[#e4e4e0] bg-white p-8 text-sm text-[#575754]">
              Loading form...
            </div>
          }
        >
          <RequestFormLoader searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
