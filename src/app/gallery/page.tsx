import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { GalleryPage } from "@/components/GalleryPage";

export const metadata: Metadata = pageMetadata({
  title: 'Before & After Gallery | Pooptopia',
  description: 'See real Pooptopia before-and-after yard cleanups. Dog waste removal results from Kenosha-area homes.',
  path: '/gallery',
});


export default function Page() {
  return <GalleryPage />;
}
