import type { Metadata } from "next";
import { SitemapPage } from "@/components/SitemapPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Page Not Found | Pooptopia",
  description: "That address is not a page on the Pooptopia site. Choose a page from the sitemap list.",
  path: "/",
  noIndex: true,
});

export default function NotFound() {
  return (
    <SitemapPage
      title="Page not found"
      lede="That address is not a page on the Pooptopia site. Choose a page from the list below."
    />
  );
}
