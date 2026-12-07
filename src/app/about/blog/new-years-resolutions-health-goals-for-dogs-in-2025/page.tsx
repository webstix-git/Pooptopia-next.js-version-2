import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Dog Health Goals for the New Year | Pooptopia',
  description: 'Set practical health goals for your dog in the new year, from exercise and weight to wellness routines.',
  path: '/about/blog/new-years-resolutions-health-goals-for-dogs-in-2025',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="New Year’s Resolutions: Health Goals for Dogs in 2025"
      currentHref="/about/blog/new-years-resolutions-health-goals-for-dogs-in-2025"
      date="2024-12-26"
      dateLabel="December 26, 2024"
      description=""
      blocks={liveBlogArticles["new-year%E2%80%99s-resolutions-health-goals-for-dogs-in-2025"]}
    />
  );
}
