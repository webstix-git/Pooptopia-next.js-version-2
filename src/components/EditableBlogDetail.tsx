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
import type { ArticleBlock } from "@/lib/neosporin-article";

type EditableField = "title" | "description" | "date" | "image" | "caption" | "content";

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
  const [draftTitle, setDraftTitle] = useState(title);
  const [draftDescription, setDraftDescription] = useState(description);
  const [draftDate, setDraftDate] = useState(date);
  const [draftImage, setDraftImage] = useState(image);
  const [draftCaption, setDraftCaption] = useState(caption);
  const [draftContent, setDraftContent] = useState(contentText);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const { heroImage, bodyBlocks } = splitHeroImage(blocks);
  const displayImage = image || heroImage?.src || "";
  const displayCaption = caption || heroImage?.caption || "";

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
    setDraftTitle(title);
    setDraftDescription(description);
    setDraftDate(date);
    setDraftImage(image || heroImage?.src || "");
    setDraftCaption(caption || heroImage?.caption || "");
    setDraftContent(contentText);
    setPendingFile(null);
    setPreviewUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return "";
    });
    setError("");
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
      if (field === "title") body.title = draftTitle;
      if (field === "description") body.description = draftDescription;
      if (field === "date") body.date = draftDate;
      if (field === "image") body.image = imagePath;
      if (field === "caption") body.caption = draftCaption;
      if (field === "content") body.content = draftContent;

      const response = await fetch("/api/admin/blog", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setError(data?.error || "Could not save changes.");
        return;
      }
      setEditing(null);
      setPendingFile(null);
      setPreviewUrl((current) => {
        if (current) URL.revokeObjectURL(current);
        return "";
      });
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
        title={
          showTools ? (
            <span
              className={`admin-editable-field admin-hero-heading${
                editing === "title" ? " is-editing" : ""
              }`}
            >
              {editing === "title" ? (
                <span className="admin-white-tab-wrap">
                  <AutoGrowTextarea
                    className="admin-white-tab admin-white-tab-title"
                    value={draftTitle}
                    onChange={(event) => setDraftTitle(event.target.value)}
                    aria-label="Edit heading"
                    autoFocus
                  />
                  <InlineEditActions
                    pending={pending}
                    error={error}
                    onCancel={() => setEditing(null)}
                    onSave={() => save("title")}
                  />
                </span>
              ) : (
                <>
                  <span className="admin-hero-text">{title}</span>
                  <FieldEditButton
                    label="heading"
                    className="admin-field-edit-on-hero"
                    onClick={() => openEdit("title")}
                  />
                </>
              )}
            </span>
          ) : (
            title
          )
        }
        description={
          showTools ? (
            <span
              className={`admin-editable-field admin-hero-description${
                editing === "description" ? " is-editing" : ""
              }`}
            >
              {editing === "description" ? (
                <span className="admin-white-tab-wrap">
                  <AutoGrowTextarea
                    className="admin-white-tab admin-white-tab-description"
                    value={draftDescription}
                    onChange={(event) => setDraftDescription(event.target.value)}
                    aria-label="Edit description"
                    autoFocus
                  />
                  <InlineEditActions
                    pending={pending}
                    error={error}
                    onCancel={() => setEditing(null)}
                    onSave={() => save("description")}
                  />
                </span>
              ) : (
                <>
                  <span className="admin-hero-text">{description || "No description yet."}</span>
                  <FieldEditButton
                    label="description"
                    className="admin-field-edit-on-hero"
                    onClick={() => openEdit("description")}
                  />
                </>
              )}
            </span>
          ) : (
            description
          )
        }
      />

      <section className="reference-blog-detail-content">
        <div className="wrap">
          <BlogPostLayout currentHref={currentHref}>
            <div className="reference-blog-detail-date admin-editable-field">
              <time dateTime={date}>{dateLabel}</time>
              {showTools ? (
                <FieldEditButton label="day and date" onClick={() => openEdit("date")} />
              ) : null}
            </div>

            {showTools && editing === "date" ? (
              <InlineEditBox
                title="day and date"
                pending={pending}
                error={error}
                onCancel={() => setEditing(null)}
                onSave={() => save("date")}
              >
                <label>
                  <span>Date</span>
                  <input
                    type="date"
                    value={draftDate}
                    onChange={(event) => setDraftDate(event.target.value)}
                  />
                </label>
              </InlineEditBox>
            ) : null}

            {heroImage || displayImage ? (
              <figure className={`admin-hero-figure${showTools ? " is-admin" : ""}`}>
                <img
                  src={previewUrl || heroImage?.src || displayImage}
                  alt={heroImage?.alt || title}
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
              ) : null}

              <BlogArticle blocks={heroImage ? bodyBlocks : blocks} />
            </div>
          </BlogPostLayout>
        </div>
      </section>
    </main>
  );
}
