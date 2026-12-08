import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { ReferencePageHero } from "@/components/ReferencePageHero";
import { faqs, PHONE_DISPLAY, PHONE_TEL_HREF } from "@/lib/site";

export function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <main className="reference-page reference-faq-page">
      <JsonLd data={faqJsonLd} />
      <ReferencePageHero
        eyebrow="FAQs"
        title="Frequently asked questions"
        description={
          <>
            Have a question about your yard or our service? Email{" "}
            <a href="mailto:admin@pooptopia.dog">admin@pooptopia.dog</a> or
            <br />
            call <a href={PHONE_TEL_HREF}>{PHONE_DISPLAY}</a>. You’ll hear from the real people behind
            Pooptopia.
          </>
        }
        crumbs={[
          { label: "Home", href: "/" },
          { label: "FAQs" },
        ]}
      />

      <section className="faq-page reference-faq-content" data-screen-label="FAQs list">
        <div className="wrap">
          <FaqList items={faqs} />
        </div>
      </section>

      <section className="services-page-cta faq-page-cta">
        <div className="wrap">
          <h2>Ready to stop scooping?</h2>
          <p>Start with a free in-person estimate. It takes about two minutes to request.</p>
          <a
            className="services-package-cta"
            href="https://form.jotform.com/pooptopia2023/pooptopia-serivce-request-form"
            target="_blank"
            rel="noreferrer"
          >
            Request Estimate
            <svg className="hero-btn-arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </section>
    </main>
  );
}
