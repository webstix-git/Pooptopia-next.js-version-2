import { promises as fs } from "node:fs";
import path from "node:path";
import { get } from "@vercel/blob";
import { NextResponse, type NextRequest } from "next/server";
import { hasBlobStorage } from "@/lib/blog-storage";

function isSafePathname(pathname: string) {
  if (!pathname || pathname.includes("..") || pathname.startsWith("/") || pathname.includes("\\")) {
    return false;
  }
  return pathname.startsWith("blog/uploads/");
}

export async function GET(request: NextRequest) {
  const pathname = request.nextUrl.searchParams.get("p")?.trim() || "";
  if (!isSafePathname(pathname)) {
    return NextResponse.json({ error: "Invalid media path." }, { status: 400 });
  }

  if (hasBlobStorage()) {
    for (const access of ["private", "public"] as const) {
      try {
        const result = await get(pathname, { access, useCache: true });
        if (!result || result.statusCode !== 200 || !result.stream) continue;
        return new NextResponse(result.stream, {
          headers: {
            "Content-Type": result.blob.contentType || "application/octet-stream",
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-Content-Type-Options": "nosniff",
          },
        });
      } catch {
        // try next access mode
      }
    }
  }

  // Local/dev fallback for files under public/images/blog/uploads
  const filename = pathname.slice("blog/uploads/".length);
  const localPath = path.join(process.cwd(), "public", "images", "blog", "uploads", filename);
  try {
    const data = await fs.readFile(localPath);
    const ext = path.extname(filename).toLowerCase();
    const type =
      ext === ".png"
        ? "image/png"
        : ext === ".webp"
          ? "image/webp"
          : ext === ".gif"
            ? "image/gif"
            : "image/jpeg";
    return new NextResponse(data, {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
}
