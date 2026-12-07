import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Holiday Travel Tips with Dogs | Pooptopia',
  description: 'Holiday travel tips to keep dogs comfortable and safe on road trips, flights, and family visits.',
  path: '/about/blog/traveling-tails-holiday-tips-for-trips-with-your-dog',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Traveling Tails: Holiday Tips for Trips with Your Dog"
      currentHref="/about/blog/traveling-tails-holiday-tips-for-trips-with-your-dog"
      date="2024-12-19"
      dateLabel="December 19, 2024"
      description=""
      blocks={liveBlogArticles["traveling-tails-holiday-tips-for-trips-with-your-dog"]}
    />
  );
}
