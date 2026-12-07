import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AiPolicyPage } from "@/components/AiPolicyPage";

export const metadata: Metadata = pageMetadata({
  title: 'AI Policy | Pooptopia',
  description: 'Pooptopia visits and follow-up are done by our team. Photographs on this website are Pooptopia photographs.',
  path: '/ai-policy',
});


export default function Page() {
  return <AiPolicyPage />;
}
