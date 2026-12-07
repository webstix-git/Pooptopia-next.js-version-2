import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Protect Dog Paws in Winter | Pooptopia',
  description: 'Protect your dog’s paws from winter salt, ice, and cold with simple seasonal care tips.',
  path: '/about/blog/paw-dicure-101-protecting-your-dogs-paws-from-winters-wrath',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Paw-dicure 101: Protecting Your Dog’s Paws from Winter’s Wrath"
      currentHref="/about/blog/paw-dicure-101-protecting-your-dogs-paws-from-winters-wrath"
      date="2024-12-03"
      dateLabel="December 3, 2024"
      description=""
      blocks={liveBlogArticles["paw-dicure-101-protecting-your-dogs-paws-from-winters-wrath"]}
    />
  );
}
