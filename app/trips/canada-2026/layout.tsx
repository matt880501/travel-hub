import type { Metadata } from "next";
import { HERO_URL } from "./hero";

export const metadata: Metadata = {
  title: "Canada — Matt Travels",
  description: "Autumn 2026 — Rocky Mountains · Banff · Jasper，10天加拿大初秋之旅。",
  openGraph: {
    title: "Canada",
    description: "Autumn 2026 — Rocky Mountains · Banff · Jasper，10天加拿大初秋之旅。",
    images: [
      {
        url: HERO_URL,
        alt: "Canadian Rockies",
      },
    ],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Canada",
    description: "Autumn 2026 — 10天加拿大 Rocky Mountains。",
    images: [HERO_URL],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
