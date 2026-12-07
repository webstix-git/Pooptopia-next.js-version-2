import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ServicesPage } from "@/components/ServicesPage";

export const metadata: Metadata = pageMetadata({
  title: 'Dog Waste Removal Services | Pooptopia',
  description: 'Weekly, twice-weekly, and one-time dog poop pickup in Kenosha, WI, plus yard sanitization. Free in-person estimates.',
  path: '/services',
});


export default function Page() {
  return <ServicesPage />;
}
