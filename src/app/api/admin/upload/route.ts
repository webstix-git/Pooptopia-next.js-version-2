import { randomBytes } from "node:crypto";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { storeUploadedImage } from "@/lib/blog-storage";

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

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const storedPath = await storeUploadedImage(filename, buffer, file.type);
    return Response.json({ ok: true, path: storedPath });
  } catch (error) {
    console.error("[admin/upload] failed:", error);
    const message = error instanceof Error ? error.message : "Could not upload image.";
    return Response.json({ error: message }, { status: 500 });
  }
}
