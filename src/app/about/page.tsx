import type { Metadata } from "next";
import { AboutReferencePage } from "@/components/AboutReferencePage";

export const metadata: Metadata = {
  title: "About Pooptopia | Family-owned dog waste removal",
  description: "Meet Kim and David, the family behind Pooptopia’s dog waste removal in Kenosha, WI, and the dog who started it all.",
};

export default function Page() {
  return <AboutReferencePage />;
}
