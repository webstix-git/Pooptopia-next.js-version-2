import type { Metadata } from "next";
import { ServiceIndexPage } from "@/components/ServiceIndexPage";

export const metadata: Metadata = {
  title: "Pooptopia service index - Dog poop pickup services",
  description:
    "Pooptopia dog poop pickup services in Kenosha, WI: Premium weekly, Prestige twice-weekly, Precision Clean one-time or spring cleanup available any time of the year, Paw Protection yard sanitization, and Playtime Pickup.",
};

export default function Page() {
  return <ServiceIndexPage />;
}
