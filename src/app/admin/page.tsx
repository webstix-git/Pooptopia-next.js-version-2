import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { redirect } from "next/navigation";

export const metadata: Metadata = pageMetadata({
  title: 'Admin | Pooptopia',
  description: 'Pooptopia admin tools for managing Woof to Waste blog content.',
  path: '/admin',
  noIndex: true,
});

export default function AdminRedirectPage() {
  redirect("/login");
}
