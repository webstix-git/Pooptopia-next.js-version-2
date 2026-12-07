import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Winter Yard Tips for Dogs | Pooptopia',
  description: 'Winter yard tips to keep dogs safe and comfortable when snow, ice, and cold change outdoor routines.',
  path: '/about/blog/winter-yard-tips-keeping-your-dog-safe-and-comfortable',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Winter Yard Tips: Keeping Your Dog Safe and Comfortable"
      currentHref="/about/blog/winter-yard-tips-keeping-your-dog-safe-and-comfortable"
      date="2025-01-08"
      dateLabel="January 8, 2025"
      description=""
      blocks={liveBlogArticles["winter-yard-tips-keeping-your-dog-safe-and-comfortable"]}
    />
  );
}
