import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactReferencePage } from "@/components/ContactReferencePage";

export const metadata: Metadata = pageMetadata({
  title: 'Contact Pooptopia | Kenosha, WI',
  description: 'Contact Pooptopia in Kenosha, WI. Call (262) 351-2147, email admin@pooptopia.dog, or send a note about your yard.',
  path: '/contact',
});


export default function Page() {
  return <ContactReferencePage />;
}
