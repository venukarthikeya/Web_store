import Link from "next/link";
import { BUSINESS_TYPES, WEBSITES } from "@/data/websites";
import { WebsiteCard } from "@/components/WebsiteCard";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero + Search */}
      <section className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl">
          Ready-to-launch websites for local businesses.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#575754]">
          Browse live demos, test them on phone and desktop, and request one
          tailored to your business.
        </p>

        <form
          action="/websites"
          method="get"
          className="mt-8 flex flex-col gap-3 sm:flex-row"
          role="search"
          aria-label="Search websites"
        >
          <label htmlFor="home-search" className="sr-only">
            Search websites
          </label>
          <input
            id="home-search"
            name="q"
            type="search"
            placeholder="Search by business type or feature..."
            className="w-full rounded-md border border-[#e4e4e0] bg-white px-4 py-2.5 text-sm text-[#111111] placeholder:text-[#575754] focus:border-[#1d4ed8] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-md bg-[#1d4ed8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1e40af] transition-colors"
          >
            Search
          </button>
        </form>
      </section>

      {/* Business Types */}
      <section className="mt-14 border-t border-[#e4e4e0] pt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-[#575754]">Business types</h2>
          <Link
            href="/websites"
            className="text-sm font-medium text-[#1d4ed8] hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {BUSINESS_TYPES.map((type) => (
            <Link
              key={type}
              href={`/websites?type=${encodeURIComponent(type)}`}
              className="rounded-md border border-[#e4e4e0] bg-white px-4 py-3 text-sm font-medium text-[#111111] hover:border-[#111111] transition-colors"
            >
              {type}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Websites */}
      <section className="mt-16 border-t border-[#e4e4e0] pt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#111111]">
            Featured websites
          </h2>
          <Link
            href="/websites"
            className="text-sm font-medium text-[#1d4ed8] hover:underline"
          >
            Browse all
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {WEBSITES.map((website) => (
            <WebsiteCard key={website.slug} website={website} />
          ))}
        </div>
      </section>

      {/* Short FAQ (Stage 4) */}
      <section id="faq" className="mt-20 border-t border-[#e4e4e0] pt-12">
        <h2 className="text-lg font-semibold text-[#111111]">
          Frequently asked questions
        </h2>
        <dl className="mt-6 grid gap-8 sm:grid-cols-3">
          <div>
            <dt className="text-sm font-semibold text-[#111111]">
              How it works
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-[#575754]">
              Pick a website demo you like, or choose a custom option, and
              submit your business details. We set it up with your text, photos,
              and branding.
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-[#111111]">
              How long it takes
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-[#575754]">
              Most websites are ready in 5 to 7 business days once we have your
              business information and content.
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-[#111111]">
              Can it be changed
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-[#575754]">
              Yes. Colors, text, sections, and forms are adapted to match your
              business before launch, and can be updated anytime afterward.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
