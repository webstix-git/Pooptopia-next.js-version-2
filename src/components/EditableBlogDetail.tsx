"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import { useAdminPreview } from "@/components/admin-preview";
import { useAdminSession } from "@/components/admin-session";
import { AdminBlogBar } from "@/components/AdminBlogBar";
import { BlogArticle } from "@/components/BlogArticle";
import { BlogPostLayout } from "@/components/BlogPostLayout";
import { IconEdit } from "@/components/Icons";
import { ReferencePageHero } from "@/components/ReferencePageHero";
import { contentTextToBlocks } from "@/lib/blog-content";
import type { ArticleBlock } from "@/lib/neosporin-article";

type SavedOverride = {
  title?: string;
  description?: string;
  image?: string;
  caption?: string;
  content?: string;
};

type EditableField = "title" | "description" | "image" | "caption" | "content";

type EditableBlogDetailProps = {
  postKey: string;
  isAdmin?: boolean;
  detectAdmin?: boolean;
  hideAdminBar?: boolean;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  image: string;
  caption: string;
  contentText: string;
  currentHref: string;
  blocks: ArticleBlock[];
};

function FieldEditButton({
  label,
  onClick,
  className = "",
}: {
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button type="button" className={`admin-field-edit ${className}`.trim()} onClick={onClick}>
      <IconEdit size={13} />
      <span>Edit {label}</span>
    </button>
  );
}

function InlineEditActions({
  pending,
  error,
  onCancel,
  onSave,
}: {
  pending: boolean;
  error: string;
  onCancel: () => void;
  onSave: () => void;
}) {
  return (
    <>
      <div className="admin-inline-edit-actions">
        <button type="button" className="is-ghost" onClick={onCancel} disabled={pending}>
          Cancel
        </button>
        <button type="button" className="is-ghost" onClick={onSave} disabled={pending}>
          {pending ? "Saving…" : "Save"}
        </button>
      </div>
      {error ? <p className="admin-inline-edit-error">{error}</p> : null}
    </>
  );
}

function InlineEditBox({
  title,
  children,
  onCancel,
  onSave,
  pending,
  error,
}: {
  title: string;
  children: ReactNode;
  onCancel: () => void;
  onSave: () => void;
  pending: boolean;
  error: string;
}) {
  return (
    <div className="admin-inline-edit" role="dialog" aria-label={`Edit ${title}`}>
      <div className="admin-inline-edit-head">
        <strong>Edit {title}</strong>
        <InlineEditActions pending={pending} error="" onCancel={onCancel} onSave={onSave} />
      </div>
      {children}
      {error ? <p className="admin-inline-edit-error">{error}</p> : null}
    </div>
  );
}

function AutoGrowTextarea({
  value,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { value: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  return <textarea ref={ref} className={className} value={value} rows={1} {...props} />;
}

function runsText(runs: { text: string }[]) {
  return runs.map((run) => run.text).join("").trim();
}

function splitHeroImage(blocks: ArticleBlock[]) {
  const first = blocks[0];
  const second = blocks[1];

  if (first?.type === "image") {
    return { heroImage: first, bodyBlocks: blocks.slice(1) };
  }

  if (first?.type === "p" && second?.type === "image") {
    const captionText = runsText(first.inlines);
    return {
      heroImage: {
        ...second,
        alt: second.alt || captionText,
        caption: second.caption?.trim() ? second.caption : captionText,
      },
      bodyBlocks: blocks.slice(2),
    };
  }

  return { heroImage: null, bodyBlocks: blocks };
}

export function EditableBlogDetail({
  postKey,
  isAdmin: isAdminProp = false,
  detectAdmin = false,
  hideAdminBar = false,
  title,
  description,
  date,
  dateLabel,
  image,
  caption,
  contentText,
  currentHref,
  blocks,
}: EditableBlogDetailProps) {
  const router = useRouter();
  const { preview } = useAdminPreview();
  const session = useAdminSession();
  const isAdmin = detectAdmin ? session.isAdmin : isAdminProp || session.isAdmin;
  const showTools = isAdmin && !preview;
  const fileInputId = useId();
  const imagePopoverRef = useRef<HTMLDivElement>(null);
  const captionPopoverRef = useRef<HTMLDivElement>(null);
  const [editing, setEditing] = useState<EditableField | null>(null);
  const [liveTitle, setLiveTitle] = useState(title);
  const [liveDescription, setLiveDescription] = useState(description);
  const [liveImage, setLiveImage] = useState(image);
  const [liveCaption, setLiveCaption] = useState(caption);
  const [liveContent, setLiveContent] = useState(contentText);
  const [liveBlocks, setLiveBlocks] = useState(blocks);
  const [draftTitle, setDraftTitle] = useState(title);
  const [draftDescription, setDraftDescription] = useState(description);
  const [draftImage, setDraftImage] = useState(image);
  const [draftCaption, setDraftCaption] = useState(caption);
  const [draftContent, setDraftContent] = useState(contentText);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  // Keeps the last successful save so stale router.refresh() props cannot wipe it.
  const pendingSaveRef = useRef<SavedOverride | null>(null);

  const { heroImage, bodyBlocks } = splitHeroImage(liveBlocks);
  const displayImage = liveImage || heroImage?.src || "";
  const displayCaption = liveCaption || heroImage?.caption || "";

  function sameText(a: string | undefined, b: string | undefined) {
    return (a ?? "").trim() === (b ?? "").trim();
  }

  function sameMedia(a: string | undefined, b: string | undefined) {
    const left = decodeURIComponent((a ?? "").trim());
    const right = decodeURIComponent((b ?? "").trim());
    return left === right;
  }

  useEffect(() => {
    const saved = pendingSaveRef.current;
    const nextTitle = saved?.title ?? title;
    const nextDescription = saved?.description ?? description;
    const nextImage = saved?.image ?? image;
    const nextCaption = saved?.caption ?? caption;
    const nextContent = saved?.content ?? contentText;

    setLiveTitle(nextTitle);
    setLiveDescription(nextDescription);
    setLiveImage(nextImage);
    setLiveCaption(nextCaption);
    setLiveContent(nextContent);
    setDraftTitle(nextTitle);
    setDraftDescription(nextDescription);
    setDraftImage(nextImage);
    setDraftCaption(nextCaption);
    setDraftContent(nextContent);

    // Always rebuild from the live content text when we have a pending save,
    // otherwise trust the server blocks.
    if (saved) {
      setLiveBlocks(
        contentTextToBlocks(nextContent, {
          src: nextImage || image,
          alt: nextTitle,
          caption: nextCaption,
        }),
      );
    } else {
      setLiveBlocks(blocks);
    }

    // Drop the pending save once the server props match what we saved.
    if (
      saved &&
      (saved.title === undefined || sameText(saved.title, title)) &&
      (saved.description === undefined || sameText(saved.description, description)) &&
      (saved.image === undefined || sameMedia(saved.image, image)) &&
      (saved.caption === undefined || sameText(saved.caption, caption)) &&
      (saved.content === undefined || sameText(saved.content, contentText))
    ) {
      pendingSaveRef.current = null;
    }
  }, [title, description, image, caption, contentText, blocks]);

  useEffect(() => {
    if (preview || !isAdmin) setEditing(null);
  }, [preview, isAdmin]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    if (editing !== "image" && editing !== "caption") return;

    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      const active =
        editing === "image" ? imagePopoverRef.current : captionPopoverRef.current;
      if (!active?.contains(target)) {
        setEditing(null);
        setPendingFile(null);
        setPreviewUrl((current) => {
          if (current) URL.revokeObjectURL(current);
          return "";
        });
        setError("");
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [editing]);

  function resetDrafts() {
    setDraftTitle(liveTitle);
    setDraftDescription(liveDescription);
    setDraftImage(liveImage || heroImage?.src || "");
    setDraftCaption(liveCaption || heroImage?.caption || "");
    setDraftContent(liveContent);
    setPendingFile(null);
    setPreviewUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return "";
    });
    setError("");
  }

  function applySavedOverride(override: SavedOverride) {
    const merged: SavedOverride = {
      ...pendingSaveRef.current,
      ...override,
    };
    pendingSaveRef.current = merged;

    const nextTitle = merged.title ?? liveTitle;
    const nextDescription = merged.description ?? liveDescription;
    const nextImage = merged.image ?? liveImage;
    const nextCaption = merged.caption ?? liveCaption;
    const nextContent = merged.content ?? liveContent;

    setLiveTitle(nextTitle);
    setLiveDescription(nextDescription);
    setLiveImage(nextImage);
    setLiveCaption(nextCaption);
    setLiveContent(nextContent);
    setDraftTitle(nextTitle);
    setDraftDescription(nextDescription);
    setDraftImage(nextImage);
    setDraftCaption(nextCaption);
    setDraftContent(nextContent);
    setLiveBlocks(
      contentTextToBlocks(nextContent, {
        src: nextImage || displayImage,
        alt: nextTitle,
        caption: nextCaption,
      }),
    );
  }

  function openEdit(field: EditableField) {
    resetDrafts();
    setEditing(field);
  }

  function onImageFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    setError("");
    setPendingFile(file);
    setPreviewUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return file ? URL.createObjectURL(file) : "";
    });
  }

  async function save(field: EditableField) {
    setPending(true);
    setError("");

    try {
      let imagePath = draftImage;
      if (field === "image") {
        if (!pendingFile) {
          setError("Choose an image to upload.");
          return;
        }
        const form = new FormData();
        form.append("file", pendingFile);
        const uploadRes = await fetch("/api/admin/upload", {
          method: "POST",
          body: form,
        });
        const uploadData = (await uploadRes.json().catch(() => null)) as
          | { error?: string; path?: string }
          | null;
        if (!uploadRes.ok || !uploadData?.path) {
          setError(uploadData?.error || "Could not upload image.");
          return;
        }
        imagePath = uploadData.path;
      }

      const body: Record<string, string> = { key: postKey };
      const optimistic: SavedOverride = {};
      if (field === "title") {
        body.title = draftTitle;
        optimistic.title = draftTitle;
      }
      if (field === "description") {
        body.description = draftDescription;
        optimistic.description = draftDescription;
      }
      if (field === "image") {
        body.image = imagePath;
        optimistic.image = imagePath;
      }
      if (field === "caption") {
        body.caption = draftCaption;
        optimistic.caption = draftCaption;
      }
      if (field === "content") {
        body.content = draftContent;
        optimistic.content = draftContent;
      }

      const response = await fetch("/api/admin/blog", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await response.json().catch(() => null)) as
        | { error?: string; override?: SavedOverride }
        | null;
      if (!response.ok) {
        setError(data?.error || "Could not save changes.");
        return;
      }
      // Prefer server override, fall back to what we just sent so the UI never blanks.
      applySavedOverride({ ...optimistic, ...data?.override });
      setEditing(null);
      setPendingFile(null);
      setPreviewUrl((current) => {
        if (current) URL.revokeObjectURL(current);
        return "";
      });
      // Soft refresh in the background; pendingSaveRef prevents stale props from wiping UI.
      router.refresh();
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="reference-page reference-blog-detail-page">
      {isAdmin && !hideAdminBar ? <AdminBlogBar /> : null}
      <ReferencePageHero
        eyebrow="Woof to Waste Blog"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About us", href: "/about" },
          { label: "Blog", href: "/about/blog" },
          { label: liveTitle },
        ]}
        title={
          showTools ? (
            <span
              className={`admin-editable-field admin-hero-heading admin-hero-field-box${
                editing === "title" ? " is-editing" : ""
              }`}
            >
              {editing === "title" ? (
                <>
                  <span className="admin-hero-field-corner">
                    <InlineEditActions
                      pending={pending}
                      error={error}
                      onCancel={() => setEditing(null)}
                      onSave={() => save("title")}
                    />
                  </span>
                  <AutoGrowTextarea
                    className="admin-white-tab admin-white-tab-title"
                    value={draftTitle}
                    onChange={(event) => setDraftTitle(event.target.value)}
                    aria-label="Edit heading"
                    autoFocus
                  />
                </>
              ) : (
                <>
                  <FieldEditButton
                    label="heading"
                    className="admin-field-edit-on-hero admin-hero-field-corner"
                    onClick={() => openEdit("title")}
                  />
                  <span className="admin-hero-text">{liveTitle}</span>
                </>
              )}
            </span>
          ) : (
            liveTitle
          )
        }
        description={
          showTools ? (
            <span
              className={`admin-editable-field admin-hero-description admin-hero-field-box${
                editing === "description" ? " is-editing" : ""
              }`}
            >
              {editing === "description" ? (
                <>
                  <span className="admin-hero-field-corner">
                    <InlineEditActions
                      pending={pending}
                      error={error}
                      onCancel={() => setEditing(null)}
                      onSave={() => save("description")}
                    />
                  </span>
                  <AutoGrowTextarea
                    className="admin-white-tab admin-white-tab-description"
                    value={draftDescription}
                    onChange={(event) => setDraftDescription(event.target.value)}
                    aria-label="Edit description"
                    autoFocus
                  />
                </>
              ) : (
                <>
                  <FieldEditButton
                    label="description"
                    className="admin-field-edit-on-hero admin-hero-field-corner"
                    onClick={() => openEdit("description")}
                  />
                  <span className="admin-hero-text">{liveDescription || "No description yet."}</span>
                </>
              )}
            </span>
          ) : (
            liveDescription
          )
        }
      />

      <section className="reference-blog-detail-content">
        <div className="wrap">
          <BlogPostLayout currentHref={currentHref}>
            <div className="reference-blog-detail-date">
              <time dateTime={date}>{dateLabel}</time>
            </div>

            {heroImage || displayImage ? (
              <figure className={`admin-hero-figure${showTools ? " is-admin" : ""}`}>
                <img
                  src={previewUrl || heroImage?.src || displayImage}
                  alt={heroImage?.alt || liveTitle}
                />
                {showTools ? (
                  <div className="admin-image-edit-anchor" ref={imagePopoverRef}>
                    <div className="admin-image-edit-bar">
                      <FieldEditButton
                        label="image"
                        className="admin-image-edit-btn"
                        onClick={() =>
                          editing === "image" ? setEditing(null) : openEdit("image")
                        }
                      />
                    </div>
                    {editing === "image" ? (
                      <div className="admin-image-popover" role="dialog" aria-label="Upload image">
                        <strong>Update image</strong>
                        <label className="admin-upload-label" htmlFor={fileInputId}>
                          <span>Choose image</span>
                          <input
                            id={fileInputId}
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            onChange={onImageFileChange}
                          />
                        </label>
                        {pendingFile ? (
                          <p className="admin-upload-filename">{pendingFile.name}</p>
                        ) : (
                          <p className="admin-inline-edit-hint">JPG, PNG, WEBP, or GIF up to 5MB.</p>
                        )}
                        <InlineEditActions
                          pending={pending}
                          error={error}
                          onCancel={() => {
                            setEditing(null);
                            setPendingFile(null);
                            setPreviewUrl((current) => {
                              if (current) URL.revokeObjectURL(current);
                              return "";
                            });
                            setError("");
                          }}
                          onSave={() => save("image")}
                        />
                      </div>
                    ) : null}
                  </div>
                ) : null}
                {displayCaption || showTools ? (
                  <figcaption className="admin-caption-row admin-editable-field">
                    <span className="admin-caption-text">
                      {displayCaption || (showTools ? "No caption yet." : "")}
                    </span>
                    {showTools ? (
                      <div className="admin-caption-edit" ref={captionPopoverRef}>
                        <FieldEditButton
                          label="caption"
                          onClick={() =>
                            editing === "caption" ? setEditing(null) : openEdit("caption")
                          }
                        />
                        {editing === "caption" ? (
                          <div
                            className="admin-image-popover admin-caption-popover"
                            role="dialog"
                            aria-label="Edit image caption"
                          >
                            <strong>Edit caption</strong>
                            <label>
                              <span>Text below image</span>
                              <textarea
                                rows={3}
                                value={draftCaption}
                                onChange={(event) => setDraftCaption(event.target.value)}
                                autoFocus
                              />
                            </label>
                            <InlineEditActions
                              pending={pending}
                              error={error}
                              onCancel={() => {
                                setEditing(null);
                                setError("");
                              }}
                              onSave={() => save("caption")}
                            />
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </figcaption>
                ) : null}
              </figure>
            ) : null}

            <div className="admin-content-block">
              {showTools ? (
                <div className="admin-content-toolbar">
                  <FieldEditButton label="content" onClick={() => openEdit("content")} />
                </div>
              ) : null}

              {showTools && editing === "content" ? (
                <InlineEditBox
                  title="content"
                  pending={pending}
                  error={error}
                  onCancel={() => setEditing(null)}
                  onSave={() => save("content")}
                >
                  <label>
                    <span>Content</span>
                    <textarea
                      rows={18}
                      value={draftContent}
                      onChange={(event) => setDraftContent(event.target.value)}
                    />
                  </label>
                  <p className="admin-inline-edit-hint">
                    Use blank lines between paragraphs. Headings: <code>## Heading</code> or{" "}
                    <code>### Subheading</code>. Lists: <code>- item</code>.
                  </p>
                </InlineEditBox>
              ) : (
                <BlogArticle blocks={bodyBlocks} />
              )}
            </div>
          </BlogPostLayout>
        </div>
      </section>
    </main>
  );
}
