import { promises as fs } from "node:fs";
import path from "node:path";
import { get, put } from "@vercel/blob";

const OVERRIDES_PATHNAME = "blog/overrides.json";
const OVERRIDES_DISK_PATH = path.join(process.cwd(), "data", "blog-overrides.json");
const MEMORY_TTL_MS = 20_000;

type OverrideRecord = Record<string, unknown>;
type BlobAccessMode = "public" | "private";

let memoryCache: { data: OverrideRecord; expiresAt: number } | null = null;
let overridesAccess: BlobAccessMode = "private";

export function hasBlobStorage() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

function isReadOnlyFsError(error: unknown) {
  const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
  return code === "EROFS" || code === "EACCES" || code === "EPERM";
}

export function readOnlyStorageMessage() {
  return (
    "This host has a read-only filesystem. Add BLOB_READ_WRITE_TOKEN from a Vercel Blob store " +
    "(Vercel → Storage → Blob → .env.local) so blog edits and image uploads can persist."
  );
}

function setMemoryCache(data: OverrideRecord) {
  memoryCache = { data, expiresAt: Date.now() + MEMORY_TTL_MS };
}

async function readOverridesFromDisk(): Promise<OverrideRecord> {
  try {
    const raw = await fs.readFile(OVERRIDES_DISK_PATH, "utf8");
    const parsed = JSON.parse(raw) as OverrideRecord;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

async function writeOverridesToDisk(data: OverrideRecord) {
  await fs.mkdir(path.dirname(OVERRIDES_DISK_PATH), { recursive: true });
  await fs.writeFile(OVERRIDES_DISK_PATH, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

async function streamToString(stream: ReadableStream<Uint8Array>) {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) chunks.push(value);
  }
  const merged = new Uint8Array(chunks.reduce((sum, chunk) => sum + chunk.length, 0));
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.length;
  }
  return new TextDecoder().decode(merged);
}

async function readOverridesFromBlob(): Promise<OverrideRecord> {
  const modes: BlobAccessMode[] = [overridesAccess, overridesAccess === "private" ? "public" : "private"];
  for (const access of modes) {
    try {
      // useCache:false so reads after admin saves are not stale CDN copies
      const result = await get(OVERRIDES_PATHNAME, { access, useCache: false });
      if (!result || result.statusCode !== 200 || !result.stream) continue;
      const raw = await streamToString(result.stream);
      const parsed = JSON.parse(raw) as OverrideRecord;
      if (parsed && typeof parsed === "object") {
        overridesAccess = access;
        return parsed;
      }
    } catch {
      // try next access mode
    }
  }
  return {};
}

async function writeOverridesToBlob(data: OverrideRecord) {
  const body = `${JSON.stringify(data, null, 2)}\n`;
  const modes: BlobAccessMode[] = [overridesAccess, overridesAccess === "private" ? "public" : "private"];
  let lastError: unknown;
  for (const access of modes) {
    try {
      await put(OVERRIDES_PATHNAME, body, {
        access,
        contentType: "application/json",
        addRandomSuffix: false,
        allowOverwrite: true,
      });
      overridesAccess = access;
      return;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Could not write overrides to Blob.");
}

export async function readOverrideMap(): Promise<OverrideRecord> {
  if (memoryCache && memoryCache.expiresAt > Date.now()) {
    return memoryCache.data;
  }

  try {
    if (hasBlobStorage()) {
      const fromBlob = await readOverridesFromBlob();
      if (Object.keys(fromBlob).length > 0) {
        setMemoryCache(fromBlob);
        return fromBlob;
      }
      const fromDisk = await readOverridesFromDisk();
      setMemoryCache(fromDisk);
      return fromDisk;
    }
    const fromDisk = await readOverridesFromDisk();
    setMemoryCache(fromDisk);
    return fromDisk;
  } catch (error) {
    console.error("[blog-storage] readOverrideMap failed:", error);
    return memoryCache?.data ?? {};
  }
}

export async function writeOverrideMap(data: OverrideRecord) {
  if (hasBlobStorage()) {
    await writeOverridesToBlob(data);
    setMemoryCache(data);
    try {
      await writeOverridesToDisk(data);
    } catch {
      // Disk may be read-only in production; blob is the source of truth.
    }
    return;
  }

  try {
    await writeOverridesToDisk(data);
    setMemoryCache(data);
  } catch (error) {
    if (isReadOnlyFsError(error)) {
      throw new Error(readOnlyStorageMessage());
    }
    throw error instanceof Error ? error : new Error("Could not write blog overrides.");
  }
}

/** Site-relative URL that always works in <img>, including private Blob files. */
export function blogMediaUrl(pathname: string) {
  return `/api/blog/media?p=${encodeURIComponent(pathname)}`;
}

/**
 * Normalize saved image paths so private Vercel Blob URLs still render.
 * Accepts proxy URLs, Blob CDN URLs, and local /images/blog/uploads paths.
 */
export function resolveBlogMediaUrl(src: string) {
  const value = src.trim();
  if (!value) return value;
  if (value.startsWith("/api/blog/media?")) return value;

  if (value.startsWith("/images/blog/uploads/")) {
    const filename = value.slice("/images/blog/uploads/".length);
    return blogMediaUrl(`blog/uploads/${filename}`);
  }

  try {
    if (value.includes("blob.vercel-storage.com")) {
      const url = new URL(value);
      const pathname = url.pathname.replace(/^\/+/, "");
      if (pathname.startsWith("blog/uploads/")) {
        return blogMediaUrl(pathname);
      }
    }
  } catch {
    // keep original
  }

  return value;
}

export async function storeUploadedImage(filename: string, body: Buffer, contentType: string) {
  const pathname = `blog/uploads/${filename}`;

  if (hasBlobStorage()) {
    let lastError: unknown;
    // Prefer private (matches Vercel Blob docs); public also fine if the store allows it.
    for (const access of ["private", "public"] as const) {
      try {
        await put(pathname, body, {
          access,
          contentType,
          addRandomSuffix: false,
          allowOverwrite: true,
        });
        // Always return the proxy URL so <img> works for private blobs.
        return blogMediaUrl(pathname);
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError instanceof Error ? lastError : new Error("Could not upload image to Blob.");
  }

  const dir = path.join(process.cwd(), "public", "images", "blog", "uploads");
  try {
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, filename), body);
    return blogMediaUrl(pathname);
  } catch (error) {
    if (isReadOnlyFsError(error)) {
      throw new Error(readOnlyStorageMessage());
    }
    throw error instanceof Error ? error : new Error("Could not upload image.");
  }
}
