import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'What Dog Poop Reveals About Health | Pooptopia',
  description: 'Dog poop can reveal a lot about health. Learn what changes in stool may mean for your pet.',
  path: '/about/blog/the-secret-language-of-dog-poop-what-it-reveals-about-your-dog',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="The Secret Language of Dog Poop: What It Reveals About Your Dog"
      currentHref="/about/blog/the-secret-language-of-dog-poop-what-it-reveals-about-your-dog"
      date="2025-01-29"
      dateLabel="January 29, 2025"
      description=""
      blocks={liveBlogArticles["the-secret-language-of-dog-poop-what-it-reveals-about-your-dog"]}
    />
  );
}
