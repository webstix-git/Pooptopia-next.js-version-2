import { isAdminLoggedIn } from "@/lib/admin-auth";
import {
  findExistingBlogPost,
  formatDateLabel,
  overrideKeyFromHref,
  writeBlogOverride,
  type BlogOverride,
} from "@/lib/blog-overrides";
import { getLocalBlogHref } from "@/lib/blog-href";

type UpdateBody = {
  key?: string;
  title?: string;
  description?: string;
  date?: string;
  dateLabel?: string;
  image?: string;
  caption?: string;
  content?: string;
};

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
  if (!post) {
    return Response.json({ error: "Only existing blog posts can be edited." }, { status: 404 });
  }

  const patch: BlogOverride = {};
  if (typeof body.title === "string") patch.title = body.title.trim();
  if (typeof body.description === "string") patch.description = body.description.trim();
  if (typeof body.image === "string") patch.image = body.image.trim();
  if (typeof body.caption === "string") patch.caption = body.caption.trim();
  if (typeof body.content === "string") patch.content = body.content;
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
    const saved = await writeBlogOverride(overrideKeyFromHref(getLocalBlogHref(post)), patch);
    return Response.json({ ok: true, override: saved });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not save changes.";
    console.error("[admin/blog] save failed:", error);
    return Response.json({ error: message }, { status: 500 });
  }
}
