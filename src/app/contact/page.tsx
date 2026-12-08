import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactReferencePage } from "@/components/ContactReferencePage";
import { PHONE_DISPLAY } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Pooptopia | Kenosha, WI",
  description: `Contact Pooptopia in Kenosha, WI. Call ${PHONE_DISPLAY}, email admin@pooptopia.dog, or send a note about your yard.`,
  path: "/contact",
});


export default function Page() {
  return <ContactReferencePage />;
}
