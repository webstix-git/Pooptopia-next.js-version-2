"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { useAdminPreview } from "@/components/admin-preview";
import { setAdminLoggedIn } from "@/components/admin-session";
import {
  BLOG_CATEGORY_OPTIONS,
  cleanBlogCategoryName,
  isBuiltInBlogCategory,
  mergeBlogCategoryOptions,
} from "@/lib/blog-categories";

export function AdminBlogBar({ showPreview = false }: { showPreview?: boolean }) {
  const router = useRouter();
  const { preview, setPreview } = useAdminPreview();
  const [pending, setPending] = useState(false);
  const [creating, setCreating] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [createError, setCreateError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [caption, setCaption] = useState("");
  const [content, setContent] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [availableCategories, setAvailableCategories] = useState<string[]>([
    ...BLOG_CATEGORY_OPTIONS,
  ]);
  const [newCategory, setNewCategory] = useState("");
  const [deletingCategory, setDeletingCategory] = useState("");
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const barRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const fileInputId = useId();
  const newCategoryId = useId();
  const previewEnabled = showPreview && preview;

  useLayoutEffect(() => {
    const bar = barRef.current;
    const spacer = spacerRef.current;
    if (!bar || !spacer) return;

    function syncHeight() {
      const height = bar?.offsetHeight ?? 0;
      spacer?.style.setProperty("height", `${height}px`);
      document.documentElement.style.setProperty("--admin-blog-bar-height", `${height}px`);
    }

    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(bar);
    window.addEventListener("resize", syncHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncHeight);
      document.documentElement.style.removeProperty("--admin-blog-bar-height");
    };
  }, [previewEnabled]);

  useEffect(() => {
    if (!pendingFile) {
      setPreviewUrl("");
      return;
    }
    const url = URL.createObjectURL(pendingFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [pendingFile]);

  useEffect(() => {
    if (!showCreate) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    titleInputRef.current?.focus();

    let cancelled = false;
    fetch("/api/admin/blog")
      .then((response) => response.json().catch(() => null))
      .then((data: { categories?: string[] } | null) => {
        if (cancelled || !Array.isArray(data?.categories)) return;
        setAvailableCategories((current) =>
          mergeBlogCategoryOptions(BLOG_CATEGORY_OPTIONS, data.categories, current),
        );
      })
      .catch(() => {
        /* keep default categories */
      });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !creating) {
        closeCreate();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelled = true;
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showCreate, creating]);

  function resetCreateForm() {
    setTitle("");
    setDescription("");
    setDate(new Date().toISOString().slice(0, 10));
    setCaption("");
    setContent("");
    setCategories([]);
    setNewCategory("");
    setPendingFile(null);
    setCreateError("");
  }

  function toggleCategory(category: string) {
    setCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    );
  }

  function addNewCategory() {
    const next = cleanBlogCategoryName(newCategory);
    if (!next) {
      setCreateError("Enter a category name first.");
      return;
    }

    const existing = availableCategories.find(
      (category) => category.toLowerCase() === next.toLowerCase(),
    );
    const resolved = existing || next;
    setAvailableCategories((current) => mergeBlogCategoryOptions(current, [resolved]));
    setCategories((current) =>
      current.some((category) => category.toLowerCase() === resolved.toLowerCase())
        ? current
        : [...current, resolved],
    );
    setNewCategory("");
    setCreateError("");
  }

  function dropCategoryLocally(category: string) {
    setAvailableCategories((current) =>
      current.filter((item) => item.toLowerCase() !== category.toLowerCase()),
    );
    setCategories((current) =>
      current.filter((item) => item.toLowerCase() !== category.toLowerCase()),
    );
  }

  async function removeCategory(category: string) {
    if (isBuiltInBlogCategory(category) || deletingCategory) return;
    const confirmed = window.confirm(
      `Delete category “${category}”? It will be removed from all posts.`,
    );
    if (!confirmed) return;

    setCreateError("");
    setDeletingCategory(category);
    try {
      const response = await fetch("/api/admin/blog", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category }),
      });
      const data = (await response.json().catch(() => null)) as
        | { error?: string; categories?: string[] }
        | null;

      // Brand-new unsaved categories only exist in the modal — drop locally.
      if (!response.ok && data?.error === "Category not found.") {
        dropCategoryLocally(category);
        return;
      }

      if (!response.ok) {
        setCreateError(data?.error || "Could not delete category.");
        return;
      }

      if (Array.isArray(data?.categories)) {
        setAvailableCategories(
          mergeBlogCategoryOptions(BLOG_CATEGORY_OPTIONS, data.categories),
        );
      } else {
        dropCategoryLocally(category);
      }
      setCategories((current) =>
        current.filter((item) => item.toLowerCase() !== category.toLowerCase()),
      );
      router.refresh();
    } catch {
      setCreateError("Could not delete category.");
    } finally {
      setDeletingCategory("");
    }
  }

  function closeCreate() {
    if (creating) return;
    setShowCreate(false);
    resetCreateForm();
  }

  async function logout() {
    setPending(true);
    try {
      setPreview(false);
      await fetch("/api/admin/logout", { method: "POST" });
      setAdminLoggedIn(false);
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  async function onCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCreateError("");
    setCreating(true);
    try {
      let imagePath = "";
      if (pendingFile) {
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
          setCreateError(uploadData?.error || "Could not upload image.");
          return;
        }
        imagePath = uploadData.path;
      }

      const response = await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          date,
          image: imagePath || undefined,
          content: content.trim(),
          caption: caption.trim() || title.trim(),
          categories,
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { error?: string; href?: string }
        | null;
      if (!response.ok || !data?.href) {
        setCreateError(data?.error || "Could not create the post.");
        return;
      }
      setShowCreate(false);
      resetCreateForm();
      router.push(data.href);
      router.refresh();
    } catch {
      setCreateError("Could not create the post.");
    } finally {
      setCreating(false);
    }
  }

  const bar = previewEnabled ? (
    <div ref={barRef} className="admin-blog-bar is-preview" role="status">
      <div className="admin-blog-bar-inner">
        <p>
          <strong>Preview mode</strong> viewing the live site layout. Edit controls are hidden.
        </p>
        <div className="admin-blog-bar-actions">
          <button type="button" className="is-preview-exit" onClick={() => setPreview(false)}>
            Exit preview
          </button>
          <button type="button" onClick={logout} disabled={pending}>
            {pending ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </div>
    </div>
  ) : (
    <div ref={barRef} className="admin-blog-bar" role="status">
      <div className="admin-blog-bar-inner">
        <p>
          Admin mode is on. Use <strong>Add post</strong>, or open a post to edit / remove it.
        </p>
        <div className="admin-blog-bar-actions">
          <button type="button" className="is-add" onClick={() => setShowCreate(true)}>
            Add post
          </button>
          {showPreview ? (
            <button type="button" className="is-preview" onClick={() => setPreview(true)}>
              Preview
            </button>
          ) : null}
          <button type="button" onClick={logout} disabled={pending}>
            {pending ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div ref={spacerRef} className="admin-blog-bar-spacer" aria-hidden="true" />
      {bar}
      {showCreate ? (
        <div
          className="admin-blog-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeCreate();
          }}
        >
          <div
            className="admin-blog-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <div className="admin-blog-modal-head">
              <div>
                <p className="admin-blog-modal-kicker">New blog post</p>
                <h2 id={titleId}>Add a post</h2>
              </div>
              <button type="button" className="admin-blog-modal-close" onClick={closeCreate}>
                Close
              </button>
            </div>

            <form className="admin-blog-modal-form" onSubmit={onCreate}>
              <label>
                <span>Heading / title</span>
                <input
                  ref={titleInputRef}
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Post heading"
                  required
                  disabled={creating}
                />
              </label>

              <div className="admin-blog-modal-row">
                <label>
                  <span>Publish date</span>
                  <input
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    required
                    disabled={creating}
                  />
                </label>
                <label>
                  <span>Short description</span>
                  <input
                    type="text"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Card summary"
                    disabled={creating}
                  />
                </label>
              </div>

              <fieldset
                className="admin-blog-modal-categories"
                disabled={creating || Boolean(deletingCategory)}
              >
                <legend>Categories</legend>
                <div className="admin-blog-modal-category-list">
                  {availableCategories.map((category) => {
                    const checked = categories.includes(category);
                    const canDelete = !isBuiltInBlogCategory(category);
                    return (
                      <div key={category} className="admin-blog-modal-category-row">
                        <label className="admin-blog-modal-category">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCategory(category)}
                          />
                          <span>{category}</span>
                        </label>
                        {canDelete ? (
                          <button
                            type="button"
                            className="admin-blog-modal-category-delete"
                            aria-label={`Delete ${category}`}
                            title="Delete category"
                            disabled={Boolean(deletingCategory)}
                            onClick={() => removeCategory(category)}
                          >
                            {deletingCategory === category ? "…" : "Delete"}
                          </button>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
                <div className="admin-blog-modal-new-category">
                  <label htmlFor={newCategoryId}>
                    <span>Add new category</span>
                    <input
                      id={newCategoryId}
                      type="text"
                      value={newCategory}
                      onChange={(event) => setNewCategory(event.target.value)}
                      placeholder="e.g. Seasonal Tips"
                      maxLength={48}
                      disabled={creating}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addNewCategory();
                        }
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    className="admin-blog-modal-add-category"
                    onClick={addNewCategory}
                    disabled={creating || !newCategory.trim()}
                  >
                    Add
                  </button>
                </div>
                <p className="admin-blog-modal-hint">
                  Select existing categories, or type a new one and click Add. Custom
                  categories can be deleted.
                </p>
              </fieldset>

              <div className="admin-blog-modal-image">
                <span className="admin-blog-modal-label">Featured image</span>
                <label className="admin-blog-modal-upload" htmlFor={fileInputId}>
                  <span>{pendingFile ? "Change image" : "Choose image"}</span>
                  <input
                    id={fileInputId}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    disabled={creating}
                    onChange={(event) => {
                      const file = event.target.files?.[0] ?? null;
                      setPendingFile(file);
                    }}
                  />
                </label>
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previewUrl} alt="" className="admin-blog-modal-preview" />
                ) : null}
                {pendingFile ? (
                  <p className="admin-blog-modal-hint">{pendingFile.name}</p>
                ) : (
                  <p className="admin-blog-modal-hint">JPG, PNG, WEBP, or GIF up to 5MB.</p>
                )}
              </div>

              <label>
                <span>Image caption</span>
                <input
                  type="text"
                  value={caption}
                  onChange={(event) => setCaption(event.target.value)}
                  placeholder="Optional text below the image"
                  disabled={creating}
                />
              </label>

              <label>
                <span>Content</span>
                <textarea
                  rows={12}
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  placeholder={"## Heading\n\nWrite your first paragraph here.\n\n### Subheading\n\n- List item"}
                  disabled={creating}
                />
              </label>
              <p className="admin-blog-modal-hint">
                Use blank lines between paragraphs. Headings: <code>## Heading</code> or{" "}
                <code>### Subheading</code>. Lists: <code>- item</code>.
              </p>

              {createError ? <p className="admin-blog-modal-error">{createError}</p> : null}

              <div className="admin-blog-modal-actions">
                <button type="button" className="is-ghost" onClick={closeCreate} disabled={creating}>
                  Cancel
                </button>
                <button type="submit" disabled={creating || !title.trim()}>
                  {creating ? "Creating…" : "Create post"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
