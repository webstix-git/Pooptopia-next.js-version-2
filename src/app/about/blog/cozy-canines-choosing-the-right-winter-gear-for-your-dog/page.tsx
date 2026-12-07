import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Winter Gear for Dogs | Pooptopia',
  description: 'Choose the right winter gear for your dog, from coats to booties, for safer cold-weather walks.',
  path: '/about/blog/cozy-canines-choosing-the-right-winter-gear-for-your-dog',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Cozy Canines: Choosing the Right Winter Gear for Your Dog"
      currentHref="/about/blog/cozy-canines-choosing-the-right-winter-gear-for-your-dog"
      date="2024-12-05"
      dateLabel="December 5, 2024"
      description=""
      blocks={liveBlogArticles["cozy-canines-choosing-the-right-winter-gear-for-your-dog"]}
    />
  );
}
