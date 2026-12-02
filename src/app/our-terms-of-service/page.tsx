import type { Metadata } from "next";
import { PrivacyPolicyPage } from "@/components/PrivacyPolicyPage";

export const metadata: Metadata = {
  title: "Our terms of service - Pooptopia",
  description:
    "Pooptopia Terms of Service for Get Healthy for You LLC, revised November 28, 2026.",
};

export default function Page() {
  return <PrivacyPolicyPage />;
}
