import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutReferencePage } from "@/components/AboutReferencePage";

export const metadata: Metadata = pageMetadata({
  title: 'About Pooptopia | Family Dog Waste Removal',
  description: 'Meet Kim and David, the family behind Pooptopia dog waste removal in Kenosha, WI, and the dog who inspired it.',
  path: '/about',
});


export default function Page() {
  return <AboutReferencePage />;
}
