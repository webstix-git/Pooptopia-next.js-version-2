import type { Metadata } from "next";
import { FaqPage } from "@/components/FaqPage";

export const metadata: Metadata = {
  title: "Dog Waste Removal FAQs | Kenosha, WI | Pooptopia",
  description:
    "Answers about Pooptopia visits, winter pickup, waste haul-away, and how to request an estimate. Serving all of Kenosha County, plus select communities in Racine and Walworth counties and Lake County, IL.",
};

export default function Page() {
  return <FaqPage />;
}
