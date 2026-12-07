import type { ReactNode } from "react";
import { BlogSignupForm } from "@/components/BlogSignupForm";
import { blogPosts } from "@/lib/blog";
import { BLOG_CATEGORY_OPTIONS } from "@/lib/blog-categories";
import { REQUEST_URL } from "@/lib/site";
import { SmartImage } from "@/components/SmartImage";

export function BlogPostLayout({
  children,
  currentHref,
  categoryOptions,
}: {
  children: ReactNode;
  currentHref?: string;
  categoryOptions?: string[];
}) {
  const recent = blogPosts.filter((post) => post.href !== currentHref).slice(0, 3);
  const categories = [
    "All Posts",
    ...(categoryOptions?.length ? categoryOptions : BLOG_CATEGORY_OPTIONS),
  ];

  return (
    <div className="blog-layout">
      <div className="blog-main">
        {children}
        <div className="blog-aside-card is-help blog-post-estimate-cta">
          <p className="blog-aside-kicker">Pooptopia Services</p>
          <h2>Need a cleaner yard?</h2>
          <p>Request a free in-person estimate in about two minutes.</p>
          <a className="blog-aside-cta" href={REQUEST_URL}>
            Request Estimate
          </a>
        </div>
      </div>
      <aside className="blog-aside">
        <div className="blog-aside-card blog-category-card">
          <h2>Categories</h2>
          <ul className="blog-category-list">
            {categories.map((category, index) => (
              <li key={category}>
                <a className={index === 0 ? "is-active" : ""} href="/about/blog">
                  {category}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="blog-aside-card blog-signup-card">
          <h2>Sign up for blog updates!</h2>
          <p>Join my email list to receive updates and information.</p>
          <BlogSignupForm />
        </div>

        <div className="blog-aside-card blog-recent-card">
          <h2>Recent posts</h2>
          <ul className="blog-related">
            {recent.map((post) => (
              <li key={post.href}>
                <a
                  href={post.href}
                  {...(post.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <SmartImage src={post.image} alt="" />
                  <span>
                    <time dateTime={post.date}>{post.dateLabel}</time>
                    <strong>{post.title}</strong>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
