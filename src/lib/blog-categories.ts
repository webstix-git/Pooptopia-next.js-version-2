export const BLOG_CATEGORY_OPTIONS = [
  "Dog Health",
  "Dog Poop",
  "Lawn Health & Dog Poop",
  "Our Why",
] as const;

export type BlogCategory = string;

const MAX_CATEGORY_LENGTH = 48;
const BUILT_IN_CATEGORY_KEYS = new Set(
  BLOG_CATEGORY_OPTIONS.map((category) => category.toLowerCase()),
);

export function cleanBlogCategoryName(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ").slice(0, MAX_CATEGORY_LENGTH);
}

export function isBuiltInBlogCategory(value: unknown) {
  const cleaned = cleanBlogCategoryName(value);
  return cleaned ? BUILT_IN_CATEGORY_KEYS.has(cleaned.toLowerCase()) : false;
}

export function normalizeBlogCategories(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const next: string[] = [];
  for (const value of input) {
    const trimmed = cleanBlogCategoryName(value);
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    next.push(trimmed);
  }
  return next;
}

export function mergeBlogCategoryOptions(...lists: Array<readonly string[] | string[] | undefined>) {
  const seen = new Set<string>();
  const next: string[] = [];
  for (const list of lists) {
    if (!list) continue;
    for (const value of list) {
      const trimmed = cleanBlogCategoryName(value);
      if (!trimmed) continue;
      const key = trimmed.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      next.push(trimmed);
    }
  }
  return next;
}
