import Link from "next/link";
import type { WebsiteItem } from "@/data/websites";

export function WebsiteCard({ website }: { website: WebsiteItem }) {
  return (
    <Link
      href={`/websites/${website.slug}`}
      className="group block overflow-hidden rounded-lg border border-[#e4e4e0] bg-white transition-colors hover:border-[#111111]"
    >
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#e4e4e0] bg-[#f1f1ef]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={website.screenshot}
          alt={`${website.name} screenshot`}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
        />
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-base font-semibold text-[#111111] group-hover:text-[#1d4ed8] transition-colors">
            {website.name}
          </h3>
          <span className="shrink-0 text-xs font-medium text-[#575754]">
            {website.businessType}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[#575754]">
          {website.shortDescription}
        </p>
        {website.deliveryTime ? (
          <p className="mt-3 text-xs text-[#575754]">
            Ready in {website.deliveryTime}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
