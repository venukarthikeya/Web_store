export type BusinessType = "Restaurant" | "Salon" | "Gym" | "Clinic";

export interface WebsiteItem {
  name: string;
  slug: string;
  businessType: BusinessType;
  shortDescription: string;
  features: string[];
  screenshot: string;
  deliveryTime?: string;
}

export const BUSINESS_TYPES: BusinessType[] = [
  "Restaurant",
  "Salon",
  "Gym",
  "Clinic",
];

export const WEBSITES: WebsiteItem[] = [
  {
    name: "Demo — Osteria Verde",
    slug: "restaurant",
    businessType: "Restaurant",
    shortDescription:
      "Warm editorial menu layout with table reservation flow and daily specials.",
    features: [
      "Categorized food & drink menu",
      "Table reservation request section",
      "Opening hours & neighborhood map",
      "Mobile-first tap-to-call & directions",
    ],
    screenshot: "/screenshots/restaurant.png",
    deliveryTime: "5 business days",
  },
  {
    name: "Demo — Atelier Hair & Skin",
    slug: "salon",
    businessType: "Salon",
    shortDescription:
      "Calm, high-whitespace service catalog with stylist profiles and booking.",
    features: [
      "Service & treatment directory",
      "Stylist & specialist roster",
      "Appointment booking request",
      "Gallery & studio atmosphere section",
    ],
    screenshot: "/screenshots/salon.png",
    deliveryTime: "5 business days",
  },
  {
    name: "Demo — Ironhouse Training",
    slug: "gym",
    businessType: "Gym",
    shortDescription:
      "Bold, structured class timetable with membership tiers and trial pass.",
    features: [
      "Weekly class & coaching schedule",
      "Facility & equipment overview",
      "Free trial pass signup",
      "Coach bios & training focus",
    ],
    screenshot: "/screenshots/gym.png",
    deliveryTime: "5 business days",
  },
  {
    name: "Demo — Northside Family Clinic",
    slug: "clinic",
    businessType: "Clinic",
    shortDescription:
      "Clear, accessible medical practice site with practitioner directory and intake.",
    features: [
      "Practitioner & specialty directory",
      "Patient visit & preparation guide",
      "Appointment request form",
      "High-contrast accessible typography",
    ],
    screenshot: "/screenshots/clinic.png",
    deliveryTime: "7 business days",
  },
];

export function getWebsiteBySlug(slug: string): WebsiteItem | undefined {
  return WEBSITES.find((w) => w.slug === slug);
}
