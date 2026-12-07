import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Hidden Dangers of Dog Poop in Winter | Pooptopia',
  description: 'Dog waste does not disappear in winter. Learn why frozen waste still risks pets, yards, and spring cleanup.',
  path: '/about/blog/the-hidden-dangers-of-dog-poop-in-winter',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="The Hidden Dangers of Dog Poop in Winter"
      currentHref="/about/blog/the-hidden-dangers-of-dog-poop-in-winter"
      date="2025-01-24"
      dateLabel="January 24, 2025"
      description=""
      blocks={liveBlogArticles["the-hidden-dangers-of-dog-poop-in-winter"]}
    />
  );
}
