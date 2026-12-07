import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { ReferencePageHero } from "@/components/ReferencePageHero";

export const metadata: Metadata = pageMetadata({
  title: 'Request an Estimate | Pooptopia',
  description: 'Request dog waste removal from Pooptopia. Tell us about your yard and dogs in Kenosha, Racine, Walworth, or Lake County.',
  path: '/services/new-request',
});


export default function Page() {
  return (
    <main className="reference-page reference-request-page">
      <ReferencePageHero
        title="Request an estimate"
        lead="Request an estimate in about two minutes"
        description="Tell us about your yard and your dogs. We’ll follow up to schedule your free in-person estimate with Kim and David."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Request an estimate" },
        ]}
      />
      <section className="reference-request-content">
        <div className="wrap">
          <ServiceRequestForm />
        </div>
      </section>
    </main>
  );
}
