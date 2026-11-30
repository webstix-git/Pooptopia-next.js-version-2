"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAdminPreview } from "@/components/admin-preview";
import { setAdminLoggedIn } from "@/components/admin-session";

export function AdminBlogBar({ showPreview = false }: { showPreview?: boolean }) {
  const router = useRouter();
  const { preview, setPreview } = useAdminPreview();
  const [pending, setPending] = useState(false);
  const previewEnabled = showPreview && preview;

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

  if (previewEnabled) {
    return (
      <div className="admin-blog-bar is-preview" role="status">
        <div className="admin-blog-bar-inner">
          <p>
            <strong>Preview mode</strong> — viewing the live site layout. Edit controls are hidden.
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
    );
  }

  return (
    <div className="admin-blog-bar" role="status">
      <div className="admin-blog-bar-inner">
        <p>
          Admin mode is on. Open any existing post and use <strong>Edit</strong> next to each field.
        </p>
        <div className="admin-blog-bar-actions">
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
}
