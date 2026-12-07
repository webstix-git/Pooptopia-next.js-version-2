import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Winter Dog Paw, Coat & Nose Care | Pooptopia',
  description: 'Winter tips for protecting your dog’s paws, coat, and nose from cold, salt, and dry air.',
  path: '/about/blog/caring-for-your-dogs-paws-coat-and-nose-in-the-winter',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Caring for Your Dog’s Paws, Coat, and Nose in the Winter"
      currentHref="/about/blog/caring-for-your-dogs-paws-coat-and-nose-in-the-winter"
      date="2024-11-07"
      dateLabel="November 7, 2024"
      description=""
      blocks={liveBlogArticles["caring-for-your-dogs-paws-coat-and-nose-in-the-winter"]}
    />
  );
}
