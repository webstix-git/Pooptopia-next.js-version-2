import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Holiday Hazards for Dogs | Pooptopia',
  description: 'Keep dogs safe during the holidays from toxic foods, decorations, and common seasonal household dangers.',
  path: '/about/blog/holiday-hazards-keeping-your-dog-safe-from-foods-and-decorations',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Holiday Hazards: Keeping Your Dog Safe from Foods and Decorations"
      currentHref="/about/blog/holiday-hazards-keeping-your-dog-safe-from-foods-and-decorations"
      date="2024-12-12"
      dateLabel="December 12, 2024"
      description=""
      blocks={liveBlogArticles["holiday-hazards-keeping-your-dog-safe-from-foods-and-decorations"]}
    />
  );
}
