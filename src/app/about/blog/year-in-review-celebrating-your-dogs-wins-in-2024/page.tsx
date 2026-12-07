import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Celebrate Your Dog’s Year in Review | Pooptopia',
  description: 'Reflect on your dog’s milestones and wins from the past year with a simple, joyful year-in-review.',
  path: '/about/blog/year-in-review-celebrating-your-dogs-wins-in-2024',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Year in Review: Celebrating Your Dog’s Wins in 2024"
      currentHref="/about/blog/year-in-review-celebrating-your-dogs-wins-in-2024"
      date="2024-12-31"
      dateLabel="December 31, 2024"
      description=""
      blocks={liveBlogArticles["year-in-review-celebrating-your-dog%E2%80%99s-wins-in-2024"]}
    />
  );
}
