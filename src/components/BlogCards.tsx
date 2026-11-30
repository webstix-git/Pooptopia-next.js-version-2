import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import { getLocalBlogHref, liveSlugForLocalHref } from "@/lib/blog-href";
import { liveBlogCategories } from "@/lib/live-blog-categories";
import { liveBlogDescriptions } from "@/lib/live-blog-descriptions";
import { liveBlogImages } from "@/lib/live-blog-images";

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
  const liveSlug = liveSlugForLocalHref(post.href);
  return liveBlogCategories[liveSlug] ?? [];
}

export function BlogCards({ posts }: { posts: BlogCardPost[] }) {
  return (
    <ul className="blog-grid">
      {posts.map((post) => (
        <li key={post.href}>
          <Link className="blog-card" href={getLocalBlogHref(post)} prefetch>
            <img src={getBlogImage(post)} alt="" />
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
        </li>
      ))}
    </ul>
  );
}
