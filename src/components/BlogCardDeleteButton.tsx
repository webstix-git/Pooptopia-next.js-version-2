"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAdminPreview } from "@/components/admin-preview";
import { useAdminSession } from "@/components/admin-session";

function keyFromHref(href: string) {
  return decodeURIComponent(href.split("/").pop() || "");
}

export function BlogCardDeleteButton({ href }: { href: string }) {
  const router = useRouter();
  const { isAdmin } = useAdminSession();
  const { preview } = useAdminPreview();
  const [pending, setPending] = useState(false);

  if (!isAdmin || preview) return null;

  async function onDelete() {
    const key = keyFromHref(href);
    const confirmed = window.confirm(
      "Remove this blog post from the site? You can still recreate it later.",
    );
    if (!confirmed) return;

    setPending(true);
    try {
      const response = await fetch("/api/admin/blog", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        window.alert(data?.error || "Could not remove this post.");
        return;
      }
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      className="blog-card-delete"
      onClick={onDelete}
      disabled={pending}
      aria-label="Remove blog post"
      title="Remove post"
    >
      {pending ? "Removing…" : "Remove"}
    </button>
  );
}
