import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Why Are Dogs’ Noses Wet? | Pooptopia',
  description: 'Why are dogs’ noses wet? Learn what a cool, damp nose can tell you about scent and health.',
  path: '/about/blog/why-are-dogs-noses-wet-the-cool-sniff-tastic-truth',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Why Are Dogs’ Noses Wet? The Cool, Sniff-Tastic Truth"
      currentHref="/about/blog/why-are-dogs-noses-wet-the-cool-sniff-tastic-truth"
      date="2025-02-06"
      dateLabel="February 6, 2025"
      description=""
      blocks={liveBlogArticles["why-are-dogs-noses-wet-the-cool-sniff-tastic-truth"]}
    />
  );
}
