import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Thanksgiving Pet Safety Tips | Pooptopia',
  description: 'Thanksgiving pet safety tips for foods, decorations, and gatherings that can put dogs at risk.',
  path: '/about/blog/thanksgiving-pet-safety-how-to-keep-your-pets-safe',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Thanksgiving Pet Safety: How to Keep Your Pets Safe"
      currentHref="/about/blog/thanksgiving-pet-safety-how-to-keep-your-pets-safe"
      date="2024-11-26"
      dateLabel="November 26, 2024"
      description=""
      blocks={liveBlogArticles["thanksgiving-pet-safety-how-to-keep-your-pets-safe"]}
    />
  );
}
