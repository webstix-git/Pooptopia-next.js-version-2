import { isAdminLoggedIn } from "@/lib/admin-auth";
import {
  createBlogPost,
  deleteBlogCategory,
  deleteBlogPost,
  findCustomBlogPost,
  findExistingBlogPost,
  formatDateLabel,
  getBlogCategoryOptions,
  overrideKeyFromHref,
  writeBlogOverride,
  type BlogOverride,
} from "@/lib/blog-overrides";
import { getLocalBlogHref } from "@/lib/blog-href";

export async function GET() {
  if (!(await isAdminLoggedIn())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const categories = await getBlogCategoryOptions();
    return Response.json({ ok: true, categories });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load categories.";
    console.error("[admin/blog] categories failed:", error);
    return Response.json({ error: message }, { status: 500 });
  }
}

type UpdateBody = {
  key?: string;
  title?: string;
  description?: string;
  date?: string;
  dateLabel?: string;
  image?: string;
  caption?: string;
  content?: string;
  categories?: string[];
};

type CreateBody = {
  title?: string;
  description?: string;
  date?: string;
  image?: string;
  caption?: string;
  content?: string;
  categories?: string[];
};

type DeleteBody = {
  key?: string;
  category?: string;
};

export async function POST(request: Request) {
  if (!(await isAdminLoggedIn())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: CreateBody;
  try {
    body = (await request.json()) as CreateBody;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const title = String(body.title || "").trim();
  if (!title) {
    return Response.json({ error: "Title is required." }, { status: 400 });
  }

  try {
    const created = await createBlogPost({
      title,
      description: typeof body.description === "string" ? body.description : "",
      date: typeof body.date === "string" ? body.date : undefined,
      image: typeof body.image === "string" ? body.image : undefined,
      caption: typeof body.caption === "string" ? body.caption : undefined,
      content: typeof body.content === "string" ? body.content : "",
      categories: Array.isArray(body.categories) ? body.categories : [],
    });
    return Response.json({ ok: true, ...created });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not create post.";
    console.error("[admin/blog] create failed:", error);
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminLoggedIn())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: DeleteBody;
  try {
    body = (await request.json()) as DeleteBody;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const category = String(body.category || "").trim();
  if (category) {
    try {
      const result = await deleteBlogCategory(category);
      return Response.json(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not delete category.";
      console.error("[admin/blog] category delete failed:", error);
      return Response.json({ error: message }, { status: 500 });
    }
  }

  const key = String(body.key || "").trim();
  if (!key) {
    return Response.json({ error: "Blog key or category is required." }, { status: 400 });
  }

  try {
    const result = await deleteBlogPost(key);
    return Response.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not delete post.";
    console.error("[admin/blog] delete failed:", error);
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminLoggedIn())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: UpdateBody;
  try {
    body = (await request.json()) as UpdateBody;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const key = String(body.key || "").trim();
  if (!key) {
    return Response.json({ error: "Blog key is required." }, { status: 400 });
  }

  const post = findExistingBlogPost(key);
  const custom = await findCustomBlogPost(key);
  if (!post && !custom) {
    return Response.json({ error: "Only existing blog posts can be edited." }, { status: 404 });
  }

  const patch: BlogOverride = {};
  if (typeof body.title === "string") patch.title = body.title.trim();
  if (typeof body.description === "string") patch.description = body.description.trim();
  if (typeof body.image === "string") patch.image = body.image.trim();
  if (typeof body.caption === "string") patch.caption = body.caption.trim();
  if (typeof body.content === "string") patch.content = body.content;
  if (Array.isArray(body.categories)) patch.categories = body.categories;
  if (typeof body.date === "string" && body.date.trim()) {
    patch.date = body.date.trim();
    patch.dateLabel =
      typeof body.dateLabel === "string" && body.dateLabel.trim()
        ? body.dateLabel.trim()
        : formatDateLabel(patch.date);
  } else if (typeof body.dateLabel === "string") {
    patch.dateLabel = body.dateLabel.trim();
  }

  if (!Object.keys(patch).length) {
    return Response.json({ error: "No changes provided." }, { status: 400 });
  }

  try {
    const saveKey = post
      ? overrideKeyFromHref(getLocalBlogHref(post))
      : decodeURIComponent(key);
    const saved = await writeBlogOverride(saveKey, patch);
    return Response.json({ ok: true, override: saved });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save changes.";
    console.error("[admin/blog] save failed:", error);
    return Response.json({ error: message }, { status: 500 });
  }
}
