import { revalidatePath, revalidateTag } from "next/cache";
import { connection } from "next/server";
import { blogPosts, type BlogPost } from "@/lib/blog";
import {
  BLOG_CATEGORY_OPTIONS,
  cleanBlogCategoryName,
  isBuiltInBlogCategory,
  mergeBlogCategoryOptions,
  normalizeBlogCategories,
} from "@/lib/blog-categories";
import { blocksToContentText, contentTextToBlocks } from "@/lib/blog-content";
import { blogSlug, getLocalBlogHref, liveSlugForLocalHref } from "@/lib/blog-href";
import { readOverrideMap, resolveBlogMediaUrl, writeOverrideMap } from "@/lib/blog-storage";
import { liveBlogCategories } from "@/lib/live-blog-categories";
import { liveBlogDescriptions } from "@/lib/live-blog-descriptions";
import { liveBlogImages } from "@/lib/live-blog-images";
import { liveBlogArticles } from "@/lib/live-blog-articles";
import type { ArticleBlock, ArticleRun } from "@/lib/neosporin-article";

export { blocksToContentText, contentTextToBlocks } from "@/lib/blog-content";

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
  categories?: string[];
};

export type CustomBlogPost = {
  title: string;
  description?: string;
  date: string;
  dateLabel: string;
  image: string;
  caption?: string;
  content?: string;
  categories?: string[];
};

type OverrideMap = Record<string, BlogOverride>;

type BlogStore = {
  version: 2;
  overrides: OverrideMap;
  customPosts: Record<string, CustomBlogPost>;
  customCategories: string[];
  removedKeys: string[];
};

function runsToText(runs: ArticleRun[]) {
  return runs.map((run) => run.text).join("");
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

export function slugifyBlogTitle(title: string) {
  const slug = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || `post-${Date.now()}`;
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

function emptyStore(): BlogStore {
  return { version: 2, overrides: {}, customPosts: {}, customCategories: [], removedKeys: [] };
}

function normalizeStore(raw: Record<string, unknown>): BlogStore {
  if (raw && typeof raw === "object" && raw.version === 2) {
    return {
      version: 2,
      overrides:
        raw.overrides && typeof raw.overrides === "object"
          ? (raw.overrides as OverrideMap)
          : {},
      customPosts:
        raw.customPosts && typeof raw.customPosts === "object"
          ? (raw.customPosts as Record<string, CustomBlogPost>)
          : {},
      customCategories: normalizeBlogCategories(raw.customCategories),
      removedKeys: Array.isArray(raw.removedKeys)
        ? raw.removedKeys.filter((key): key is string => typeof key === "string")
        : [],
    };
  }

  // Legacy flat overrides map
  const { version: _version, overrides: _overrides, customPosts: _custom, removedKeys: _removed, ...rest } =
    raw as Record<string, unknown>;
  return {
    version: 2,
    overrides: rest as OverrideMap,
    customPosts: {},
    customCategories: [],
    removedKeys: [],
  };
}

function rememberCategories(store: BlogStore, categories: string[]) {
  const next = normalizeBlogCategories(categories);
  if (!next.length) return store;
  store.customCategories = mergeBlogCategoryOptions(
    BLOG_CATEGORY_OPTIONS,
    store.customCategories,
    next,
  ).filter((category) => !(BLOG_CATEGORY_OPTIONS as readonly string[]).includes(category));
  return store;
}

export async function getBlogCategoryOptions() {
  let store = emptyStore();
  try {
    store = await readBlogStore();
  } catch (error) {
    console.error("[blog-overrides] category read failed:", error);
  }

  const fromPosts = Object.values(store.customPosts).flatMap((post) => post.categories || []);
  const fromOverrides = Object.values(store.overrides).flatMap((override) => override.categories || []);

  return mergeBlogCategoryOptions(
    BLOG_CATEGORY_OPTIONS,
    store.customCategories,
    fromPosts,
    fromOverrides,
  );
}

function stripCategory(list: string[] | undefined, categoryKey: string) {
  return normalizeBlogCategories(list).filter(
    (item) => item.toLowerCase() !== categoryKey,
  );
}

export async function deleteBlogCategory(categoryName: string) {
  const category = cleanBlogCategoryName(categoryName);
  if (!category) throw new Error("Category is required.");
  if (isBuiltInBlogCategory(category)) {
    throw new Error("Built-in categories can’t be deleted.");
  }

  const store = await readBlogStore();
  const categoryKey = category.toLowerCase();
  let changed = false;

  const nextCustomCategories = stripCategory(store.customCategories, categoryKey);
  if (nextCustomCategories.length !== store.customCategories.length) {
    store.customCategories = nextCustomCategories;
    changed = true;
  }

  for (const [key, post] of Object.entries(store.customPosts)) {
    const nextCategories = stripCategory(post.categories, categoryKey);
    if ((post.categories || []).length !== nextCategories.length) {
      store.customPosts[key] = { ...post, categories: nextCategories };
      changed = true;
    }
  }

  for (const [key, override] of Object.entries(store.overrides)) {
    if (!override.categories?.length) continue;
    const nextCategories = stripCategory(override.categories, categoryKey);
    if (override.categories.length !== nextCategories.length) {
      store.overrides[key] = { ...override, categories: nextCategories };
      changed = true;
    }
  }

  if (!changed) {
    throw new Error("Category not found.");
  }

  await writeBlogStore(store);
  try {
    revalidatePath("/about/blog");
    revalidatePath("/");
  } catch {
    // Save still succeeds outside a request store.
  }

  return { ok: true, category, categories: await getBlogCategoryOptions() };
}

async function readBlogStore(): Promise<BlogStore> {
  await connection();
  const raw = await readOverrideMap();
  return normalizeStore(raw as Record<string, unknown>);
}

async function writeBlogStore(store: BlogStore) {
  await writeOverrideMap(store as unknown as Record<string, unknown>);
}

export async function readBlogOverrides(): Promise<OverrideMap> {
  const store = await readBlogStore();
  return store.overrides;
}

function revalidateBlogViews(key: string) {
  try {
    revalidateTag(BLOG_OVERRIDES_TAG, { expire: 0 });
  } catch {
    // Route handlers can lack the static-generation store; storage is source of truth.
  }
  try {
    revalidatePath("/about/blog");
    revalidatePath(`/about/blog/${encodeURIComponent(key)}`);
    revalidatePath("/");
  } catch {
    // Same as above — save must still succeed.
  }
}

function cleanOverridePatch(next: BlogOverride, patch: BlogOverride) {
  if (next.date && !patch.dateLabel) {
    next.dateLabel = formatDateLabel(next.date);
  }
  if (patch.categories) {
    next.categories = normalizeBlogCategories(patch.categories);
  }
  for (const field of Object.keys(next) as (keyof BlogOverride)[]) {
    if (next[field] === undefined) {
      delete next[field];
      continue;
    }
    if (field === "caption" || field === "categories") continue;
    if (next[field] === "") delete next[field];
  }
  return next;
}

export function getLiveCategoriesForHref(href: string) {
  const liveSlug = liveSlugForLocalHref(getLocalBlogHref({ href }));
  return liveBlogCategories[liveSlug] ?? [];
}

export async function writeBlogOverride(key: string, patch: BlogOverride) {
  const store = await readBlogStore();
  const existing = findExistingBlogPost(key);
  const custom = store.customPosts[key];

  if (!existing && !custom) {
    throw new Error("Only existing blog posts can be edited.");
  }

  if (custom) {
    const nextCustom: CustomBlogPost = {
      ...custom,
      ...patch,
      title: (patch.title ?? custom.title).trim(),
      date: (patch.date ?? custom.date).trim(),
      dateLabel: (patch.dateLabel ?? custom.dateLabel).trim(),
      image: (patch.image ?? custom.image).trim(),
      categories:
        patch.categories !== undefined
          ? normalizeBlogCategories(patch.categories)
          : custom.categories,
    };
    if (patch.date && !patch.dateLabel) {
      nextCustom.dateLabel = formatDateLabel(nextCustom.date);
    }
    if (patch.categories !== undefined) {
      rememberCategories(store, nextCustom.categories || []);
    }
    store.customPosts[key] = nextCustom;
    await writeBlogStore(store);
    revalidateBlogViews(key);
    return {
      ...nextCustom,
      image: nextCustom.image ? resolveBlogMediaUrl(nextCustom.image) : nextCustom.image,
    };
  }

  const next = cleanOverridePatch({ ...store.overrides[key], ...patch }, patch);
  if (patch.categories !== undefined) {
    rememberCategories(store, next.categories || []);
  }
  store.overrides[key] = next;
  await writeBlogStore(store);
  revalidateBlogViews(key);
  return {
    ...next,
    image: next.image ? resolveBlogMediaUrl(next.image) : next.image,
  };
}

export async function createBlogPost(input: {
  title: string;
  description?: string;
  date?: string;
  image?: string;
  caption?: string;
  content?: string;
  categories?: string[];
}) {
  const title = input.title.trim();
  if (!title) throw new Error("Title is required.");

  const store = await readBlogStore();
  let key = slugifyBlogTitle(title);
  let suffix = 2;
  while (
    store.customPosts[key] ||
    findExistingBlogPost(key) ||
    store.removedKeys.includes(key)
  ) {
    key = `${slugifyBlogTitle(title)}-${suffix}`;
    suffix += 1;
  }

  const date = (input.date || new Date().toISOString().slice(0, 10)).trim();
  const post: CustomBlogPost = {
    title,
    description: input.description?.trim() || "",
    date,
    dateLabel: formatDateLabel(date),
    image: input.image?.trim() || "/images/blog/olive-and-louie.jpg",
    caption: input.caption?.trim() || title,
    content: input.content?.trim() || "",
    categories: normalizeBlogCategories(input.categories),
  };

  store.customPosts[key] = post;
  rememberCategories(store, post.categories || []);
  store.removedKeys = store.removedKeys.filter((item) => item !== key);
  await writeBlogStore(store);
  revalidateBlogViews(key);

  return {
    key,
    href: `/about/blog/${encodeURIComponent(key)}`,
    post: {
      ...post,
      image: resolveBlogMediaUrl(post.image),
    },
  };
}

export async function deleteBlogPost(key: string) {
  const decoded = decodeURIComponent(key.trim());
  if (!decoded) throw new Error("Blog key is required.");

  const store = await readBlogStore();
  const existing = findExistingBlogPost(decoded);
  const custom = store.customPosts[decoded];

  if (!existing && !custom) {
    throw new Error("Blog post not found.");
  }

  if (custom) {
    delete store.customPosts[decoded];
    delete store.overrides[decoded];
  } else {
    if (!store.removedKeys.includes(decoded)) {
      store.removedKeys.push(decoded);
    }
    delete store.overrides[decoded];
  }

  await writeBlogStore(store);
  revalidateBlogViews(decoded);
  return { ok: true, key: decoded };
}

export async function isBlogPostRemoved(key: string) {
  const store = await readBlogStore();
  return store.removedKeys.includes(decodeURIComponent(key));
}

export async function findCustomBlogPost(key: string) {
  const store = await readBlogStore();
  const decoded = decodeURIComponent(key);
  const custom = store.customPosts[decoded];
  if (!custom) return null;
  return {
    key: decoded,
    post: {
      title: custom.title,
      href: `/about/blog/${encodeURIComponent(decoded)}`,
      date: custom.date,
      dateLabel: custom.dateLabel,
      image: resolveBlogMediaUrl(custom.image),
      description: custom.description || "",
      categories: normalizeBlogCategories(custom.categories),
    } satisfies BlogPost & { description: string },
    detail: custom,
  };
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
  const image = override?.image ?? getBaseImage(post);
  return {
    ...post,
    title: override?.title ?? post.title,
    date: override?.date ?? post.date,
    dateLabel: override?.dateLabel ?? post.dateLabel,
    image: resolveBlogMediaUrl(image),
    description: override?.description ?? getBaseDescription(post),
    categories: override?.categories?.length
      ? normalizeBlogCategories(override.categories)
      : post.categories,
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
  const image = resolveBlogMediaUrl(override?.image ?? base.image ?? firstImage?.src ?? "");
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
          src: resolveBlogMediaUrl(override?.image ?? block.src),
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
  let store = emptyStore();
  try {
    store = await readBlogStore();
  } catch (error) {
    console.error("[blog-overrides] read failed:", error);
  }

  const removed = new Set(store.removedKeys);
  const builtIn = blogPosts
    .filter((post) => {
      const key = overrideKeyFromHref(getLocalBlogHref(post));
      return !removed.has(key);
    })
    .map((post) => {
      const key = overrideKeyFromHref(getLocalBlogHref(post));
      return applyPostOverride(post, store.overrides[key]);
    });

  const custom = Object.entries(store.customPosts).map(([key, post]) => ({
    title: post.title,
    href: `/about/blog/${encodeURIComponent(key)}`,
    date: post.date,
    dateLabel: post.dateLabel,
    image: resolveBlogMediaUrl(post.image),
    description: post.description || "",
    categories: normalizeBlogCategories(post.categories),
  }));

  const withCategories = [...custom, ...builtIn].map((post) => {
    if (post.categories?.length) return post;
    const key = overrideKeyFromHref(getLocalBlogHref(post));
    const stored =
      store.customPosts[key]?.categories ?? store.overrides[key]?.categories;
    return {
      ...post,
      categories: stored?.length
        ? normalizeBlogCategories(stored)
        : getLiveCategoriesForHref(post.href),
    };
  });

  return withCategories.sort((a, b) => b.date.localeCompare(a.date));
}
