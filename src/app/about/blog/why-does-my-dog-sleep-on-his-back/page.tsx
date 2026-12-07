import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Why Dogs Sleep on Their Back | Pooptopia',
  description: 'Why does your dog sleep on his back? Learn what belly-up sleep can mean for comfort and trust.',
  path: '/about/blog/why-does-my-dog-sleep-on-his-back',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Why Does My Dog Sleep on His Back?"
      currentHref="/about/blog/why-does-my-dog-sleep-on-his-back"
      date="2024-11-28"
      dateLabel="November 28, 2024"
      description=""
      blocks={liveBlogArticles["why-does-my-dog-sleep-on-his-back"]}
    />
  );
}
