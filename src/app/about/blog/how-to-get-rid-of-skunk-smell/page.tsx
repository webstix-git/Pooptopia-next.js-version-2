import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Get Rid of Skunk Smell on Dogs | Pooptopia',
  description: 'Practical steps to remove skunk smell from your dog and keep the stink from spreading through your home.',
  path: '/about/blog/how-to-get-rid-of-skunk-smell',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="How to Get Rid of Skunk Smell on Your Dog"
      currentHref="/about/blog/how-to-get-rid-of-skunk-smell"
      date="2025-02-13"
      dateLabel="February 13, 2025"
      description=""
      blocks={liveBlogArticles["how-to-get-rid-of-skunk-smell-on-your-dog"]}
    />
  );
}
