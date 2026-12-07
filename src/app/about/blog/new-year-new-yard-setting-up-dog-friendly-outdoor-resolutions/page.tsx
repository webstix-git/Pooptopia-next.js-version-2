import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Dog-Friendly Yard Resolutions | Pooptopia',
  description: 'Start the year with dog-friendly outdoor resolutions that keep yards cleaner, safer, and more enjoyable.',
  path: '/about/blog/new-year-new-yard-setting-up-dog-friendly-outdoor-resolutions',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="New Year, New Yard: Setting Up Dog-Friendly Outdoor Resolutions"
      currentHref="/about/blog/new-year-new-yard-setting-up-dog-friendly-outdoor-resolutions"
      date="2025-01-03"
      dateLabel="January 3, 2025"
      description=""
      blocks={liveBlogArticles["new-year-new-yard-setting-up-dog-friendly-outdoor-resolutions"]}
    />
  );
}
