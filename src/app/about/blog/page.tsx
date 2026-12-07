import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { BlogPage } from "@/components/BlogPage";

export const metadata: Metadata = pageMetadata({
  title: 'Woof to Waste Blog | Pooptopia',
  description: 'Dog-care tips and yard-cleanup advice from Pooptopia’s Woof to Waste blog for happier pets and cleaner lawns.',
  path: '/about/blog',
});


type BlogSearchParams = Promise<{
  blogcategory?: string | string[];
  page?: string | string[];
  q?: string | string[];
}>;

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

async function BlogListing({ searchParams }: { searchParams: BlogSearchParams }) {
  const params = await searchParams;
  const page = Number.parseInt(firstParam(params.page) || "1", 10);
  return (
    <BlogPage
      selectedCategory={firstParam(params.blogcategory) || undefined}
      currentPage={Number.isFinite(page) && page > 0 ? page : 1}
      query={firstParam(params.q)}
    />
  );
}

function BlogListingFallback() {
  return (
    <main className="reference-page reference-blog-page">
      <section className="reference-page-hero">
        <div className="wrap reference-page-hero-inner">
          <h1>Woof to Waste Blog</h1>
          <h2 className="reference-page-lead">Tips for Happier Dogs and Cleaner Yards</h2>
        </div>
      </section>
      <section className="reference-blog-content">
        <div className="wrap">
          <p className="blog-search-status">Loading posts…</p>
        </div>
      </section>
    </main>
  );
}

export default function Page({ searchParams }: { searchParams: BlogSearchParams }) {
  return (
    <Suspense fallback={<BlogListingFallback />}>
      <BlogListing searchParams={searchParams} />
    </Suspense>
  );
}
