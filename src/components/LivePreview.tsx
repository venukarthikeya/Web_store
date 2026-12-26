"use client";

import { useState } from "react";

interface LivePreviewProps {
  slug: string;
  name: string;
}

export function LivePreview({ slug, name }: LivePreviewProps) {
  const [mode, setMode] = useState<"desktop" | "phone">("desktop");
  const demoUrl = `/demo/${slug}`;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e0] pb-4">
        <div
          className="inline-flex rounded-md border border-[#e4e4e0] bg-white p-0.5"
          role="group"
          aria-label="Preview viewport size"
        >
          <button
            type="button"
            onClick={() => setMode("desktop")}
            aria-pressed={mode === "desktop"}
            className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
              mode === "desktop"
                ? "bg-[#111111] text-white"
                : "text-[#575754] hover:text-[#111111]"
            }`}
          >
            Desktop
          </button>
          <button
            type="button"
            onClick={() => setMode("phone")}
            aria-pressed={mode === "phone"}
            className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
              mode === "phone"
                ? "bg-[#111111] text-white"
                : "text-[#575754] hover:text-[#111111]"
            }`}
          >
            Phone
          </button>
        </div>

        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-[#1d4ed8] hover:underline"
        >
          Open full preview
        </a>
      </div>

      <div className="mt-4 flex justify-center rounded-lg border border-[#e4e4e0] bg-[#f1f1ef] p-3 sm:p-6">
        <div
          className={`overflow-hidden rounded-md border border-[#e4e4e0] bg-white transition-all duration-200 ${
            mode === "phone" ? "w-[375px] max-w-full" : "w-full"
          }`}
        >
          <iframe
            src={demoUrl}
            title={`${name} live preview`}
            className="h-[580px] w-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
