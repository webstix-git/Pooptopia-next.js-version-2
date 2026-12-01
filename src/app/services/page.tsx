import type { Metadata } from "next";
import { ServicesPage } from "@/components/ServicesPage";

export const metadata: Metadata = {
  title: "Dog waste removal services & packages | Pooptopia",
  description:
    "Weekly, twice-weekly, and one-time dog poop pickup in Kenosha, WI, plus whole-yard sanitization. Every plan starts with a free in-person estimate.",
};

export default function Page() {
  return <ServicesPage />;
}
