import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Can Dogs See TV? | Pooptopia',
  description: 'Can dogs see and understand TV? Learn how dogs perceive screens and what catches their attention.',
  path: '/about/blog/can-dogs-see-tv-understanding-how-dogs-perceive-television',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Can Dogs See TV? Understanding How Dogs Perceive Television"
      currentHref="/about/blog/can-dogs-see-tv-understanding-how-dogs-perceive-television"
      date="2024-11-14"
      dateLabel="November 14, 2024"
      description=""
      blocks={liveBlogArticles["can-dogs-see-tv-understanding-how-dogs-perceive-television"]}
    />
  );
}
