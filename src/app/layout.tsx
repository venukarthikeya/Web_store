import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "LocalSite — Website Store for Local Businesses",
    template: "%s | LocalSite",
  },
  description:
    "Browse ready-to-launch websites for local businesses, try them live, and request one tailored to your business.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#f9f9f8] text-[#111111]">
        {children}
      </body>
    </html>
  );
}
