import { randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { isAdminLoggedIn } from "@/lib/admin-auth";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const EXT_BY_TYPE: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

export async function POST(request: Request) {
  if (!(await isAdminLoggedIn())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Invalid upload." }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return Response.json({ error: "Choose an image file to upload." }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return Response.json({ error: "Use a JPG, PNG, WEBP, or GIF image." }, { status: 400 });
  }

  if (file.size > 5 * 1024 * 1024) {
    return Response.json({ error: "Image must be 5MB or smaller." }, { status: 400 });
  }

  const ext = EXT_BY_TYPE[file.type] || ".jpg";
  const filename = `upload-${Date.now()}-${randomBytes(4).toString("hex")}${ext}`;
  const dir = path.join(process.cwd(), "public", "images", "blog", "uploads");
  try {
    await fs.mkdir(dir, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(dir, filename), buffer);
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
    console.error("[admin/upload] failed:", error);
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      return Response.json(
        {
          error:
            "Server filesystem is read-only. Image uploads need a writable public/images/blog/uploads directory.",
        },
        { status: 500 },
      );
    }
    return Response.json({ error: "Could not upload image." }, { status: 500 });
  }

  return Response.json({ ok: true, path: `/images/blog/uploads/${filename}` });
}
