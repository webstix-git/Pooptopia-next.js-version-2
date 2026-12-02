import { GalleryListing } from "@/components/GalleryListing";
import { ReferencePageHero } from "@/components/ReferencePageHero";

export function GalleryPage() {
  return (
    <main className="reference-page reference-gallery-page">
      <ReferencePageHero
        title="Gallery"
        lead="A cleaner yard tells the story."
        description={
          <>
            See the before-and-after results, the dogs we work around, and the details that make
            <br />
            every Pooptopia visit feel complete.
          </>
        }
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Gallery" },
        ]}
      />
      <section className="reference-gallery-content">
        <div className="wrap">
          <GalleryListing />
        </div>
      </section>
    </main>
  );
}
