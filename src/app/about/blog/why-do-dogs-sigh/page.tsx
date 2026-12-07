import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Why Do Dogs Sigh? | Pooptopia',
  description: 'Understanding your dog’s sighs and what contentment, stress, or communication may mean.',
  path: '/about/blog/why-do-dogs-sigh',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Why Do Dogs Sigh?"
      currentHref="/about/blog/why-do-dogs-sigh"
      date="2024-11-06"
      dateLabel="November 6, 2024"
      description=""
      blocks={liveBlogArticles["why-do-dogs-sigh"]}
    />
  );
}
