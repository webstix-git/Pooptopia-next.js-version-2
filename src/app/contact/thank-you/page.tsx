import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ReferencePageHero } from "@/components/ReferencePageHero";

export const metadata: Metadata = pageMetadata({
  title: "Thank You | Pooptopia",
  description:
    "Thanks for contacting Pooptopia. We will get in touch with you shortly about your yard and estimate.",
  path: "/contact/thank-you",
});

export default function Page() {
  return (
    <main className="reference-page reference-contact-page">
      <ReferencePageHero
        title="Contact – Thank you"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
          { label: "Thank you" },
        ]}
      />

      <section className="reference-contact-content">
        <div className="wrap">
          <div className="reference-contact-card reference-contact-thank-you">
            <p className="reference-section-eyebrow">Request received</p>
            <h2>Thanks for contacting us!</h2>
            <p className="reference-contact-thank-you-note">We will get in touch with you shortly.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
