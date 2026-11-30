import type { Metadata } from "next";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = {
  title: "Admin Edit Test Post - Pooptopia",
  description:
    "A simple test post for checking admin edit tools: heading, description, date, image, caption, and content.",
};

export default function Page() {
  return (
    <BlogDetailPage
      title="Admin Edit Test Post"
      currentHref="/about/blog/admin-edit-test-post"
      date="2024-05-01"
      dateLabel="May 1, 2024"
      description="A simple test post for checking admin edit tools: heading, description, date, image, caption, and content."
      blocks={liveBlogArticles["admin-edit-test-post"]}
    />
  );
}
