import Link from "next/link";
import { BlogCardDeleteButton } from "@/components/BlogCardDeleteButton";
import { BlogCardEditButton } from "@/components/BlogCardEditButton";
import type { BlogPost } from "@/lib/blog";
import { getLocalBlogHref, liveSlugForLocalHref } from "@/lib/blog-href";
import { liveBlogCategories } from "@/lib/live-blog-categories";
import { liveBlogDescriptions } from "@/lib/live-blog-descriptions";
import { liveBlogImages } from "@/lib/live-blog-images";
import { SmartImage } from "@/components/SmartImage";

type BlogCardPost = BlogPost & { description?: string };

function getBlogImage(post: BlogCardPost) {
  const liveSlug = liveSlugForLocalHref(post.href);
  return post.image || liveBlogImages[liveSlug] || "";
}

function getBlogDescription(post: BlogCardPost) {
  if (post.description) return post.description;
  const liveSlug = liveSlugForLocalHref(post.href);
  return liveBlogDescriptions[liveSlug] ?? "Read helpful tips for happier dogs and cleaner yards.";
}

function getBlogCategories(post: BlogPost) {
  if (post.categories?.length) return post.categories;
  const liveSlug = liveSlugForLocalHref(post.href);
  return liveBlogCategories[liveSlug] ?? [];
}

export function BlogCards({ posts }: { posts: BlogCardPost[] }) {
  return (
    <ul className="blog-grid">
      {posts.map((post) => {
        const href = getLocalBlogHref(post);
        return (
          <li key={post.href} className="blog-card-item">
            <Link className="blog-card" href={href} prefetch>
              <SmartImage src={getBlogImage(post)} alt="" />
              <div className="blog-card-body">
                <div className="blog-card-meta">
                  <time dateTime={post.date}>{post.dateLabel}</time>
                  {getBlogCategories(post).length ? (
                    <span>{getBlogCategories(post).join(", ")}</span>
                  ) : null}
                </div>
                <h3>{post.title}</h3>
                <p className="blog-card-description">{getBlogDescription(post)}</p>
              </div>
            </Link>
            <div className="blog-card-admin-actions">
              <BlogCardEditButton href={href} />
              <BlogCardDeleteButton href={href} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
