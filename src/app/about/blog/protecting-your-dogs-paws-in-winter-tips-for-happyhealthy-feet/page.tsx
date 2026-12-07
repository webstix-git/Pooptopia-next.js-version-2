import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Winter Paw Care Tips for Dogs | Pooptopia',
  description: 'Winter paw care tips to keep your dog’s feet happy and healthy through snow, salt, and ice.',
  path: '/about/blog/protecting-your-dogs-paws-in-winter-tips-for-happyhealthy-feet',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Protecting Your Dog’s Paws in Winter: Tips for Happy/Healthy Feet"
      currentHref="/about/blog/protecting-your-dogs-paws-in-winter-tips-for-happyhealthy-feet"
      date="2025-01-15"
      dateLabel="January 15, 2025"
      description=""
      blocks={liveBlogArticles["protecting-your-dog’s-paws-in-winter-tips-for-happyhealthy-feet"]}
    />
  );
}
