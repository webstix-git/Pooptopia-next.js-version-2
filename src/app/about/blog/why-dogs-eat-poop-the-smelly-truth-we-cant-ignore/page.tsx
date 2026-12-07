import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Why Dogs Eat Poop | Pooptopia',
  description: 'Why dogs eat poop, what may cause it, and practical steps owners can take to discourage the habit.',
  path: '/about/blog/why-dogs-eat-poop-the-smelly-truth-we-cant-ignore',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Why Dogs Eat Poop: The Smelly Truth We Can’t Ignore"
      currentHref="/about/blog/why-dogs-eat-poop-the-smelly-truth-we-cant-ignore"
      date="2025-01-12"
      dateLabel="January 12, 2025"
      description=""
      blocks={liveBlogArticles["why-dogs-eat-poop-the-smelly-truth-we-can’t-ignore"]}
    />
  );
}
