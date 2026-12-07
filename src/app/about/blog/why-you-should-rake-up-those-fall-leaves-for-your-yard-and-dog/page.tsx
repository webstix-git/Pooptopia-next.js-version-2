import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Rake Fall Leaves for Dogs & Yards | Pooptopia',
  description: 'Why raking fall leaves helps your yard and dog, from safer play space to fewer hidden messes.',
  path: '/about/blog/why-you-should-rake-up-those-fall-leaves-for-your-yard-and-dog',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Why You Should Rake Up Those Fall Leaves (For Your Yard and Dog)"
      currentHref="/about/blog/why-you-should-rake-up-those-fall-leaves-for-your-yard-and-dog"
      date="2024-11-10"
      dateLabel="November 10, 2024"
      description=""
      blocks={liveBlogArticles["why-you-should-rake-up-those-fall-leaves-for-your-yard-and-dog"]}
    />
  );
}
