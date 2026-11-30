import { promises as fs } from "node:fs";
import path from "node:path";
import { revalidatePath, revalidateTag } from "next/cache";
import { connection } from "next/server";
import { blogPosts, type BlogPost } from "@/lib/blog";
import { blogSlug, getLocalBlogHref, liveSlugForLocalHref } from "@/lib/blog-href";
import { liveBlogDescriptions } from "@/lib/live-blog-descriptions";
import { liveBlogImages } from "@/lib/live-blog-images";
import { liveBlogArticles } from "@/lib/live-blog-articles";
import type { ArticleBlock, ArticleRun } from "@/lib/neosporin-article";

const BLOG_OVERRIDES_TAG = "blog-overrides";

export type BlogOverride = {
  title?: string;
  description?: string;
  date?: string;
  dateLabel?: string;
  image?: string;
  /** Caption / text under the hero image */
  caption?: string;
  /** Plain-text body used by the admin editor */
  content?: string;
};

type OverrideMap = Record<string, BlogOverride>;

const OVERRIDES_PATH = path.join(process.cwd(), "data", "blog-overrides.json");

function runsToText(runs: ArticleRun[]) {
  return runs.map((run) => run.text).join("");
}

export function blocksToContentText(blocks: ArticleBlock[]) {
  const lines: string[] = [];
  for (const block of blocks) {
    if (block.type === "image") continue;
    if (block.type === "h2") {
      lines.push(`## ${runsToText(block.inlines)}`);
      lines.push("");
      continue;
    }
    if (block.type === "h3") {
      lines.push(`### ${runsToText(block.inlines)}`);
      lines.push("");
      continue;
    }
    if (block.type === "li") {
      const indent = "  ".repeat(block.depth ?? 0);
      const bullet = block.ordered ? "1." : "-";
      lines.push(`${indent}${bullet} ${runsToText(block.inlines)}`);
      continue;
    }
    lines.push(runsToText(block.inlines));
    lines.push("");
  }
  return lines.join("\n").trim();
}

export function contentTextToBlocks(content: string, image?: { src: string; alt: string; caption?: string }) {
  const blocks: ArticleBlock[] = [];
  if (image?.src) {
    blocks.push({
      type: "image",
      src: image.src,
      alt: image.alt || "",
      caption: image.caption || image.alt || "",
    });
  }

  const lines = content.replace(/\r\n/g, "\n").split("\n");
  let paragraph: string[] = [];

  function flushParagraph() {
    const text = paragraph.join(" ").trim();
    paragraph = [];
    if (!text) return;
    blocks.push({ type: "p", inlines: [{ text }] });
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();
    if (!trimmed) {
      flushParagraph();
      continue;
    }
    if (trimmed.startsWith("## ")) {
      flushParagraph();
      blocks.push({ type: "h2", inlines: [{ text: trimmed.slice(3).trim(), bold: true }] });
      continue;
    }
    if (trimmed.startsWith("### ")) {
      flushParagraph();
      blocks.push({ type: "h3", inlines: [{ text: trimmed.slice(4).trim() }] });
      continue;
    }
    const listMatch = /^( *)([-*]|\d+\.)\s+(.*)$/.exec(line);
    if (listMatch) {
      flushParagraph();
      const depth = Math.floor(listMatch[1].length / 2);
      const ordered = /^\d+\./.test(listMatch[2]);
      blocks.push({
        type: "li",
        depth,
        ordered,
        inlines: [{ text: listMatch[3] }],
      });
      continue;
    }
    paragraph.push(trimmed);
  }
  flushParagraph();
  return blocks;
}

export function formatDateLabel(date: string) {
  const parsed = new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function overrideKeyFromHref(href: string) {
  if (href.startsWith("/about/blog/")) {
    return decodeURIComponent(blogSlug(href));
  }
  return getLocalBlogHref({ href }).replace(/^\/about\/blog\//, "");
}

export function findExistingBlogPost(key: string) {
  const decoded = decodeURIComponent(key);
  return blogPosts.find((post) => {
    const local = getLocalBlogHref(post);
    const localKey = decodeURIComponent(blogSlug(local));
    return localKey === decoded || blogSlug(post.href) === decoded;
  });
}

async function ensureOverridesFile() {
  try {
    await fs.access(OVERRIDES_PATH);
  } catch {
    await fs.mkdir(path.dirname(OVERRIDES_PATH), { recursive: true });
    await fs.writeFile(OVERRIDES_PATH, "{}\n", "utf8");
  }
}

async function readBlogOverridesFromDisk(): Promise<OverrideMap> {
  await ensureOverridesFile();
  try {
    const raw = await fs.readFile(OVERRIDES_PATH, "utf8");
    const parsed = JSON.parse(raw) as OverrideMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export async function readBlogOverrides(): Promise<OverrideMap> {
  // Request-time read so admin saves show up immediately (no stale "use cache").
  await connection();
  return readBlogOverridesFromDisk();
}

function revalidateBlogViews(key: string) {
  try {
    revalidateTag(BLOG_OVERRIDES_TAG, { expire: 0 });
  } catch {
    // Route handlers can lack the static-generation store; disk is source of truth.
  }
  try {
    revalidatePath("/about/blog");
    revalidatePath(`/about/blog/${encodeURIComponent(key)}`);
  } catch {
    // Same as above — save must still succeed.
  }
}

export async function writeBlogOverride(key: string, patch: BlogOverride) {
  const existing = findExistingBlogPost(key);
  if (!existing) {
    throw new Error("Only existing blog posts can be edited.");
  }

  const overrides = await readBlogOverridesFromDisk();
  const next: BlogOverride = { ...overrides[key], ...patch };
  if (next.date && !patch.dateLabel) {
    next.dateLabel = formatDateLabel(next.date);
  }
  // Drop empty keys (keep explicit empty caption so it can clear the original)
  for (const field of Object.keys(next) as (keyof BlogOverride)[]) {
    if (next[field] === undefined) {
      delete next[field];
      continue;
    }
    if (field === "caption") continue;
    if (next[field] === "") delete next[field];
  }
  overrides[key] = next;
  try {
    await fs.mkdir(path.dirname(OVERRIDES_PATH), { recursive: true });
    await fs.writeFile(OVERRIDES_PATH, `${JSON.stringify(overrides, null, 2)}\n`, "utf8");
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      throw new Error(
        "Server filesystem is read-only. Blog edits cannot be saved on this host. Use a writable Node host or attach persistent storage for data/blog-overrides.json.",
      );
    }
    throw error instanceof Error ? error : new Error("Could not write blog overrides.");
  }
  revalidateBlogViews(key);
  return next;
}

export function getBaseDescription(post: BlogPost) {
  const liveSlug = liveSlugForLocalHref(getLocalBlogHref(post));
  return liveBlogDescriptions[liveSlug] ?? "";
}

export function getBaseImage(post: BlogPost) {
  const liveSlug = liveSlugForLocalHref(getLocalBlogHref(post));
  return liveBlogImages[liveSlug] ?? post.image;
}

export function getBaseBlocks(post: BlogPost): ArticleBlock[] {
  const liveSlug = liveSlugForLocalHref(getLocalBlogHref(post));
  const encoded = encodeURIComponent(liveSlug);
  return (
    liveBlogArticles[liveSlug] ??
    liveBlogArticles[encoded] ?? [
      {
        type: "image",
        src: getBaseImage(post),
        alt: post.title,
        caption: post.title,
      },
    ]
  );
}

export function applyPostOverride(post: BlogPost, override?: BlogOverride): BlogPost & { description: string } {
  return {
    ...post,
    title: override?.title ?? post.title,
    date: override?.date ?? post.date,
    dateLabel: override?.dateLabel ?? post.dateLabel,
    image: override?.image ?? getBaseImage(post),
    description: override?.description ?? getBaseDescription(post),
  };
}

function normalizeLeadingCaption(blocks: ArticleBlock[]): ArticleBlock[] {
  const first = blocks[0];
  const second = blocks[1];
  if (first?.type === "p" && second?.type === "image") {
    const captionText = runsToText(first.inlines).trim();
    return [
      {
        ...second,
        alt: second.alt || captionText,
        caption: second.caption?.trim() ? second.caption : captionText,
      },
      ...blocks.slice(2),
    ];
  }
  return blocks;
}

export function applyDetailOverride(
  base: {
    title: string;
    description: string;
    date: string;
    dateLabel: string;
    blocks: ArticleBlock[];
    image?: string;
  },
  override?: BlogOverride,
) {
  const normalizedBlocks = normalizeLeadingCaption(base.blocks);
  const firstImage = normalizedBlocks.find((block) => block.type === "image") as
    | Extract<ArticleBlock, { type: "image" }>
    | undefined;
  const image = override?.image ?? base.image ?? firstImage?.src ?? "";
  const caption = override?.caption ?? firstImage?.caption ?? "";

  const blocks = override?.content
    ? contentTextToBlocks(override.content, {
        src: image,
        alt: firstImage?.alt || override.title || base.title,
        caption,
      })
    : normalizedBlocks.map((block) => {
        if (block.type !== "image") return block;
        return {
          ...block,
          src: override?.image ?? block.src,
          caption: override?.caption ?? block.caption,
        };
      });

  return {
    title: override?.title ?? base.title,
    description: override?.description ?? base.description,
    date: override?.date ?? base.date,
    dateLabel: override?.dateLabel ?? base.dateLabel,
    image,
    caption,
    blocks,
    contentText: override?.content ?? blocksToContentText(normalizedBlocks),
  };
}

export async function getBlogPostsWithOverrides() {
  const overrides = await readBlogOverrides();
  return blogPosts.map((post) => {
    const key = overrideKeyFromHref(getLocalBlogHref(post));
    return applyPostOverride(post, overrides[key]);
  });
}
