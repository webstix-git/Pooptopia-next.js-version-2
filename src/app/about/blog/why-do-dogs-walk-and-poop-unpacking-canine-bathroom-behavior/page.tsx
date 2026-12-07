import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Why Dogs Walk and Poop | Pooptopia',
  description: 'Why do dogs circle, sniff, and walk while pooping? Unpack common canine bathroom behaviors.',
  path: '/about/blog/why-do-dogs-walk-and-poop-unpacking-canine-bathroom-behavior',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Why Do Dogs Walk and Poop? Unpacking Canine Bathroom Behavior"
      currentHref="/about/blog/why-do-dogs-walk-and-poop-unpacking-canine-bathroom-behavior"
      date="2025-01-10"
      dateLabel="January 10, 2025"
      description=""
      blocks={liveBlogArticles["why-do-dogs-walk-and-poop-unpacking-canine-bathroom-behavior"]}
    />
  );
}
