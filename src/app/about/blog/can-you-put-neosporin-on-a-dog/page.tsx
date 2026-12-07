import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Can You Put Neosporin on a Dog? | Pooptopia',
  description: 'Learn when Neosporin is safe for dogs, when to skip it, and how to care for scrapes, scratches, and cuts.',
  path: '/about/blog/can-you-put-neosporin-on-a-dog',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Can You Put Neosporin on a Dog? What You Need to Know"
      currentHref="/about/blog/can-you-put-neosporin-on-a-dog"
      date="2025-02-27"
      dateLabel="February 27, 2025"
      description=""
      blocks={liveBlogArticles["can-you-put-neosporin-on-a-dog-what-you-need-to-know"]}
    />
  );
}
