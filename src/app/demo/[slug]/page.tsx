import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWebsiteBySlug, WEBSITES } from "@/data/websites";
import { RestaurantDemo } from "@/components/demos/RestaurantDemo";
import { SalonDemo } from "@/components/demos/SalonDemo";
import { GymDemo } from "@/components/demos/GymDemo";
import { ClinicDemo } from "@/components/demos/ClinicDemo";

interface DemoPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return WEBSITES.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: DemoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const website = getWebsiteBySlug(slug);
  if (!website) {
    return { title: "Demo not found" };
  }
  return {
    title: website.name,
    description: website.shortDescription,
  };
}

export default async function DemoPage({ params }: DemoPageProps) {
  const { slug } = await params;

  switch (slug) {
    case "restaurant":
      return <RestaurantDemo />;
    case "salon":
      return <SalonDemo />;
    case "gym":
      return <GymDemo />;
    case "clinic":
      return <ClinicDemo />;
    default:
      notFound();
  }
}
