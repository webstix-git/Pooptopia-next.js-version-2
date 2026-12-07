import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PrivacyPolicyPage } from "@/components/PrivacyPolicyPage";

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Service | Pooptopia',
  description: 'Pooptopia Terms of Service for Get Healthy for You LLC, including service terms and account policies.',
  path: '/our-terms-of-service',
});


export default function Page() {
  return <PrivacyPolicyPage />;
}
