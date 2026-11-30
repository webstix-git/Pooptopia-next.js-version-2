"use client";

import Link from "next/link";
import { useAdminPreview } from "@/components/admin-preview";
import { useAdminSession } from "@/components/admin-session";
import { IconEdit } from "@/components/Icons";

export function BlogCardEditButton({ href }: { href: string }) {
  const { isAdmin } = useAdminSession();
  const { preview } = useAdminPreview();

  if (!isAdmin || preview) return null;

  return (
    <Link
      href={href}
      className="blog-card-edit"
      aria-label="Edit blog post"
      title="Edit post"
      prefetch
    >
      <IconEdit size={14} />
      <span>Edit</span>
    </Link>
  );
}
