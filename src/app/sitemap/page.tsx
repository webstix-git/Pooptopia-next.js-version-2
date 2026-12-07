import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SitemapPage } from "@/components/SitemapPage";

export const metadata: Metadata = pageMetadata({
  title: 'Sitemap | Pooptopia',
  description: 'Browse every Pooptopia page, from services and resources to contact, blog posts, and policies.',
  path: '/sitemap',
});


export default function Page() {
  return <SitemapPage />;
}
