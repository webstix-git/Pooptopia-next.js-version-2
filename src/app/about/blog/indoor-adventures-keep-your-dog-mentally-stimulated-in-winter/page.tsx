import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Indoor Dog Enrichment in Winter | Pooptopia',
  description: 'Keep your dog mentally stimulated indoors during winter with games, training, and enrichment ideas.',
  path: '/about/blog/indoor-adventures-keep-your-dog-mentally-stimulated-in-winter',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Indoor Adventures: Keep Your Dog Mentally Stimulated In Winter"
      currentHref="/about/blog/indoor-adventures-keep-your-dog-mentally-stimulated-in-winter"
      date="2024-12-10"
      dateLabel="December 10, 2024"
      description=""
      blocks={liveBlogArticles["indoor-adventures-keep-your-dog-mentally-stimulated-in-winter"]}
    />
  );
}
