import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { liveBlogArticles } from "@/lib/live-blog-articles";

export const metadata: Metadata = pageMetadata({
  title: 'Winter Dog Weight Management | Pooptopia',
  description: 'Adjust diet and exercise in winter to help dogs stay fit when cold weather lowers activity levels.',
  path: '/about/blog/winter-weight-management-adjusting-your-dogs-diet-and-exercise',
});


export default function Page() {
  return (
    <BlogDetailPage
      title="Winter Weight Management: Adjusting Your Dog’s Diet and Exercise"
      currentHref="/about/blog/winter-weight-management-adjusting-your-dogs-diet-and-exercise"
      date="2024-12-17"
      dateLabel="December 17, 2024"
      description=""
      blocks={liveBlogArticles["winter-weight-management-adjusting-your-dog%E2%80%99s-diet-and-exercise"]}
    />
  );
}
