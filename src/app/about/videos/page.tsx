import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { VideosPage } from "@/components/VideosPage";

export const metadata: Metadata = pageMetadata({
  title: 'Pooptopia Videos | Meet the Family',
  description: 'Watch Pooptopia videos about our Kenosha dog waste removal story, team, and how we keep yards cleaner.',
  path: '/about/videos',
});


export default function Page() {
  return <VideosPage />;
}
