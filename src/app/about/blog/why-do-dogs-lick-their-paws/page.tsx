import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Why Do Dogs Lick Their Paws? | Pooptopia',
  description: 'Occasional paw licking is normal, but excessive licking can signal irritation, allergy, or injury.',
  path: '/about/blog/why-do-dogs-lick-their-paws',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Why Do Dogs Lick Their Paws?"
      currentHref="/about/blog/why-do-dogs-lick-their-paws"
      date="2024-11-20"
      dateLabel="November 20, 2024"
      description=""
      blocks={liveBlogArticles["why-do-dogs-lick-their-paws"]}
    />
  );
}
