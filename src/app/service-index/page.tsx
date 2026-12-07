import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ServiceIndexPage } from "@/components/ServiceIndexPage";

export const metadata: Metadata = pageMetadata({
  title: 'Service Index | Pooptopia Packages',
  description: 'Browse Pooptopia dog poop pickup packages: Premium, Prestige, Precision Clean, Paw Protection, and Playtime Pickup.',
  path: '/service-index',
});


export default function Page() {
  return <ServiceIndexPage />;
}
