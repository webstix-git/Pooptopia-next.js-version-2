import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Safe Winter Fun with Your Dog | Pooptopia',
  description: 'Enjoy safe winter adventures with your dog, with tips for cold weather play, walks, and outdoor bonding.',
  path: '/about/blog/frosty-frolics-safe-winter-fun-with-your-dog',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Frosty Frolics: Safe Winter Fun with Your Dog"
      currentHref="/about/blog/frosty-frolics-safe-winter-fun-with-your-dog"
      date="2024-12-24"
      dateLabel="December 24, 2024"
      description=""
      blocks={liveBlogArticles["frosty-frolics-safe-winter-fun-with-your-dog"]}
    />
  );
}
