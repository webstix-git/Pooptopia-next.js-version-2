import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ReviewsPage } from "@/components/ReviewsPage";

export const metadata: Metadata = pageMetadata({
  title: 'Customer Reviews | Pooptopia',
  description: 'Read Pooptopia customer reviews for dog waste removal in Kenosha, WI and nearby communities.',
  path: '/reviews',
});


export default async function Page() {
  return <ReviewsPage />;
}
