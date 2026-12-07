import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Reverse Sneezing in Dogs | Pooptopia',
  description: 'Learn what reverse sneezing in dogs sounds like, common triggers, and when to call your veterinarian.',
  path: '/about/blog/understanding-reverse-sneezing-in-dogs',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Understanding Reverse Sneezing in Dogs"
      currentHref="/about/blog/understanding-reverse-sneezing-in-dogs"
      date="2024-11-12"
      dateLabel="November 12, 2024"
      description=""
      blocks={liveBlogArticles["understanding-reverse-sneezing-in-dogs"]}
    />
  );
}
