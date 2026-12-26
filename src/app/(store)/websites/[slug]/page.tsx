import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWebsiteBySlug, WEBSITES } from "@/data/websites";
import { LivePreview } from "@/components/LivePreview";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return WEBSITES.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const website = getWebsiteBySlug(slug);
  if (!website) {
    return { title: "Website not found" };
  }
  return {
    title: website.name,
    description: website.shortDescription,
  };
}

export default async function WebsiteProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const website = getWebsiteBySlug(slug);

  if (!website) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-[#575754]">
        <Link href="/websites" className="hover:text-[#111111] transition-colors">
          Browse
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#111111]">{website.name}</span>
      </nav>

      <div className="mt-6 flex flex-col gap-6 border-b border-[#e4e4e0] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-wider text-[#575754]">
            {website.businessType}
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#111111] sm:text-3xl">
            {website.name}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#575754]">
            {website.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/request?website=${encodeURIComponent(website.slug)}`}
            className="rounded-md bg-[#1d4ed8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1e40af] transition-colors"
          >
            Request this website
          </Link>
          <a
            href={`/demo/${website.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-[#e4e4e0] bg-white px-4 py-2.5 text-sm font-medium text-[#111111] hover:border-[#111111] transition-colors"
          >
            Open full preview
          </a>
        </div>
      </div>

      {/* Live Preview */}
      <section className="mt-8" aria-label="Live website preview">
        <LivePreview slug={website.slug} name={website.name} />
      </section>

      {/* What's included */}
      <section className="mt-12 grid gap-8 border-t border-[#e4e4e0] pt-10 md:grid-cols-3">
        <div>
          <h2 className="text-lg font-semibold text-[#111111]">
            What&apos;s included
          </h2>
          {website.deliveryTime ? (
            <p className="mt-2 text-sm text-[#575754]">
              Typical setup time: {website.deliveryTime}
            </p>
          ) : null}
        </div>

        <ul className="space-y-3 md:col-span-2">
          {website.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 border-b border-[#e4e4e0] pb-3 text-sm text-[#111111] last:border-b-0"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8]"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
