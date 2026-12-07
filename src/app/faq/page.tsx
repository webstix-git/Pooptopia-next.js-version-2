import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FaqPage } from "@/components/FaqPage";

export const metadata: Metadata = pageMetadata({
  title: 'Dog Waste Removal FAQs | Pooptopia',
  description: 'Answers about Pooptopia visits, winter pickup, waste haul-away, and how to request a free in-person estimate.',
  path: '/faq',
});


export default function Page() {
  return <FaqPage />;
}
