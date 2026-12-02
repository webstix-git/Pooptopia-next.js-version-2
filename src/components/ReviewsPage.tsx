import { ReferencePageHero } from "@/components/ReferencePageHero";
import { ReviewsGrid } from "@/components/ReviewsGrid";
import { getGoogleReviews } from "@/lib/google-reviews";

export async function ReviewsPage() {
  const feed = await getGoogleReviews();

  return (
    <main className="reference-page reference-reviews-page">
      <ReferencePageHero
        title="Pooptopia reviews"
        lead="Don’t Just Take Our Word for It."
        description="We love helping local dog owners enjoy cleaner yards, and it means a lot when they share their experience with us. Here’s what our customers have to say about Pooptopia."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About us", href: "/about" },
          { label: "Reviews" },
        ]}
      />
      <section className="reference-reviews-content">
        <div className="wrap">
          <ReviewsGrid reviews={feed?.reviews ?? []} />
        </div>
      </section>
    </main>
  );
}
