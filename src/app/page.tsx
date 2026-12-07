import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HomePage } from "@/components/HomePage";

export const metadata: Metadata = pageMetadata({
  title: 'Dog Poop Pickup in Kenosha, WI | Pooptopia',
  description: 'Family-run dog waste removal in Kenosha, WI. Two-person crews, in-person estimates, and a photo recap after every visit.',
  path: '/',
});

export default function Page() {
  return <HomePage />;
}
