import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Why a Poop-Free Lawn Matters | Pooptopia',
  description: 'A cleaner yard protects pets and family year-round. Learn why regular dog waste removal matters.',
  path: '/about/blog/why-a-poop-free-lawn-matters-year-round',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Why a Poop-Free Lawn Matters Year-Round"
      currentHref="/about/blog/why-a-poop-free-lawn-matters-year-round"
      date="2025-01-22"
      dateLabel="January 22, 2025"
      description=""
      blocks={liveBlogArticles["why-a-poop-free-lawn-matters-year-round"]}
    />
  );
}
