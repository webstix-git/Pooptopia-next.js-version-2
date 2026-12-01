import type { Metadata } from "next";
import { VideosPage } from "@/components/VideosPage";

export const metadata: Metadata = {
  title: "Pooptopia videos - Pooptopia",
};

export default function Page() {
  return <VideosPage />;
}
