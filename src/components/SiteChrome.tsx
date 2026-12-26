import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-[#e4e4e0] bg-[#f9f9f8]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-[#111111] hover:text-[#1d4ed8] transition-colors"
        >
          LocalSite
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
          <Link
            href="/websites"
            className="text-[#111111] hover:text-[#1d4ed8] transition-colors"
          >
            Browse
          </Link>
          <Link
            href="/#faq"
            className="text-[#575754] hover:text-[#111111] transition-colors"
          >
            FAQ
          </Link>
          <Link
            href="/request"
            className="rounded-md bg-[#1d4ed8] px-3.5 py-1.5 font-medium text-white hover:bg-[#1e40af] transition-colors"
          >
            Request website
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e4e4e0] bg-[#f9f9f8] mt-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-[#575754] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>LocalSite — Ready-to-launch websites for local businesses.</p>
        <div className="flex items-center gap-6">
          <Link href="/websites" className="hover:text-[#111111] transition-colors">
            All websites
          </Link>
          <Link href="/request" className="hover:text-[#111111] transition-colors">
            Request a website
          </Link>
        </div>
      </div>
    </footer>
  );
}
