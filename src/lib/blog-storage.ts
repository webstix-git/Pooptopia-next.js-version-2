import { promises as fs } from "node:fs";
import path from "node:path";
import { get, put } from "@vercel/blob";

const OVERRIDES_PATHNAME = "blog/overrides.json";
const OVERRIDES_DISK_PATH = path.join(process.cwd(), "data", "blog-overrides.json");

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

async function readOverridesFromDisk(): Promise<Record<string, unknown>> {
  try {
    await fs.access(OVERRIDES_DISK_PATH);
  } catch {
    await fs.mkdir(path.dirname(OVERRIDES_DISK_PATH), { recursive: true });
    await fs.writeFile(OVERRIDES_DISK_PATH, "{}\n", "utf8");
  }
  try {
    const raw = await fs.readFile(OVERRIDES_DISK_PATH, "utf8");
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

async function writeOverridesToDisk(data: Record<string, unknown>) {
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

async function readOverridesFromBlob(): Promise<Record<string, unknown>> {
  try {
    const result = await get(OVERRIDES_PATHNAME, { access: "public", useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) return {};
    const raw = await streamToString(result.stream);
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

async function writeOverridesToBlob(data: Record<string, unknown>) {
  await put(OVERRIDES_PATHNAME, `${JSON.stringify(data, null, 2)}\n`, {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

export async function readOverrideMap(): Promise<Record<string, unknown>> {
  if (hasBlobStorage()) {
    const fromBlob = await readOverridesFromBlob();
    // Prefer blob when configured; fall back to disk seed on first use.
    if (Object.keys(fromBlob).length > 0) return fromBlob;
    const fromDisk = await readOverridesFromDisk().catch(() => ({}));
    if (Object.keys(fromDisk).length > 0) {
      await writeOverridesToBlob(fromDisk);
      return fromDisk;
    }
    return {};
  }
  return readOverridesFromDisk();
}

export async function writeOverrideMap(data: Record<string, unknown>) {
  if (hasBlobStorage()) {
    await writeOverridesToBlob(data);
    try {
      await writeOverridesToDisk(data);
    } catch {
      // Disk may be read-only in production; blob is the source of truth.
    }
    return;
  }

  try {
    await writeOverridesToDisk(data);
  } catch (error) {
    if (isReadOnlyFsError(error)) {
      throw new Error(readOnlyStorageMessage());
    }
    throw error instanceof Error ? error : new Error("Could not write blog overrides.");
  }
}

export async function storeUploadedImage(filename: string, body: Buffer, contentType: string) {
  const pathname = `blog/uploads/${filename}`;

  if (hasBlobStorage()) {
    const result = await put(pathname, body, {
      access: "public",
      contentType,
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    return result.url;
  }

  const dir = path.join(process.cwd(), "public", "images", "blog", "uploads");
  try {
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, filename), body);
    return `/images/blog/uploads/${filename}`;
  } catch (error) {
    if (isReadOnlyFsError(error)) {
      throw new Error(readOnlyStorageMessage());
    }
    throw error instanceof Error ? error : new Error("Could not upload image.");
  }
}
