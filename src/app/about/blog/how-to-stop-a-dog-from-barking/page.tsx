import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'How to Stop a Dog from Barking | Pooptopia',
  description: 'Practical tips to calm excessive barking and help your dog (and household) find more peace and quiet.',
  path: '/about/blog/how-to-stop-a-dog-from-barking',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="How to Stop a Dog from Barking: A Guide to Sanity"
      currentHref="/about/blog/how-to-stop-a-dog-from-barking"
      date="2025-02-20"
      dateLabel="February 20, 2025"
      description=""
      blocks={liveBlogArticles["how-to-stop-a-dog-from-barking-a-guide-to-sanity"]}
    />
  );
}
