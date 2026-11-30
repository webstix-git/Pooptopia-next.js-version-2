"use client";

import { AdminBlogBar } from "@/components/AdminBlogBar";
import { useAdminSession } from "@/components/admin-session";

/** Client-side admin gate so blog navigations stay stable (no cookie/prerender flicker). */
export function AdminBlogBarSlot() {
  const { isAdmin } = useAdminSession();
  if (!isAdmin) return null;
  return <AdminBlogBar />;
}
