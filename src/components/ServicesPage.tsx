import type { ReactNode } from "react";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { REQUEST_URL } from "@/lib/site";
import { SmartImage } from "@/components/SmartImage";

const CHLORTASTIC_SDS_URL = "https://www.wysiwash.com/downloads/ChlorTastic_SDS.pdf";

type ServicePoint =
  | [string, string]
  | [string, string, { href: string; label: string }];

const packages: {
  label: string;
  title: string;
  frequency: string;
  description: ReactNode | ReactNode[];
  idealFor?: string[];
  closing?: string;
  image: string;
  imageAlt: string;
  points: ServicePoint[];
}[] = [
  {
    label: "Most popular",
    title: "Pooptopia Premium Package",
    frequency: "Weekly dog waste removal",
    description: "Comprehensive weekly dog waste removal that keeps your dogs safer and your yard cleaner. Our team performs a thorough search, removes the waste, and sanitizes the affected area. Available year-round: spring, summer, fall, and winter.",
    image: "/images/plans/premium.jpg",
    imageAlt: "Before and after a Pooptopia Premium Package visit",
    points: [
      [
        "Weekly scheduled visits.",
        "A regular weekly cleanup you do not have to keep adding to your calendar. Each visit covers the full search, removal, and spot sanitization routine so the yard stays ready for your dogs year-round.",
      ],
      [
        "Cross-grid search.",
        "A trained two-person crew searches the yard in perpendicular directions. That cross-grid walk helps catch waste that a single path can miss.",
      ],
      [
        "Waste bagged and hauled away.",
        "We do not just scoop and leave it for you. Waste is bagged and hauled away so you never have to handle disposal.",
      ],
      [
        "Spot sanitization.",
        "When residue is left behind, we sanitize the affected area. That step helps reduce bacteria and odor so the outdoor space is safer and cleaner for pets and family.",
      ],
      [
        "Toy pickup.",
        "Dogs love their toys, and a clear play area matters. We gather toys left in the yard and return them to one spot, usually the patio or deck.",
      ],
      [
        "In-person estimate.",
        "We meet you first and walk the yard before service begins. You meet Kim and David, who assess your yard’s needs and recommend the right plan.",
      ],
      [
        "Includes up to two dogs.",
        "This package includes services for two dogs, with the option to add more dogs.",
      ],
      [
        "Equipment sanitization.",
        "If residue gets on equipment, we sanitize it on the spot. All equipment is sanitized after every job, so nothing carries into the next yard.",
      ],
      [
        "Security photo after every visit.",
        "After every visit we send a security photo for peace of mind: your latched gate, or the completed yard if there is no gate. You know when we were there and that the job was finished.",
      ],
    ],
  },
  {
    label: "Best value",
    title: "Pooptopia Prestige Package",
    frequency: "Twice-weekly dog waste removal",
    description: "Twice-weekly dog waste removal for busy households. Each visit includes a thorough search, waste removal, and sanitizing and deodorizing every spot where waste is picked up, so buildup stays under control.",
    image: "/images/plans/prestige.jpg",
    imageAlt: "Pooptopia team member picking up dog waste in a garden bed.",
    points: [
      [
        "Twice-weekly scheduled visits.",
        "Two visits each week mean less buildup and less odor. The yard stays fresh and ready to use between cleanups.",
      ],
      [
        "Cross-grid search.",
        "A trained two-person crew searches the yard in perpendicular directions. That cross-grid walk helps catch waste that a single path can miss.",
      ],
      [
        "Waste bagged and hauled away.",
        "We do not just scoop and leave it for you. Waste is bagged and hauled away so you never have to handle disposal.",
      ],
      [
        "Every pickup spot sanitized and deodorized.",
        "With Prestige, every spot where waste is picked up is sprayed to sanitize and deodorize it, not only the spots where residue is left behind. That step helps reduce bacteria and odor so the outdoor space is safer and cleaner for pets and family.",
      ],
      [
        "Toy pickup.",
        "Dogs love their toys, and a clear play area matters. We gather toys left in the yard and return them to one spot, usually the patio or deck.",
      ],
      [
        "In-person estimate.",
        "We meet you first and walk the yard before service begins. You meet Kim and David, who assess your yard’s needs and recommend the right plan.",
      ],
      [
        "Equipment sanitization.",
        "Your dog’s health is the priority. If residue gets on equipment during a job, we sanitize it on the spot. Tools and equipment are also sanitized after each job so nothing is carried from one yard to another.",
      ],
      [
        "Security photo after every visit.",
        "After every visit we send a security photo for peace of mind: your latched gate, or the completed yard if there is no gate. You know when we were there and that the job was finished.",
      ],
      [
        "Includes a pack of one or more dogs.",
        "One dog or several, Prestige covers the dogs in your household.",
      ],
    ],
  },
  {
    label: "One time",
    title: "Pooptopia Precision Clean",
    frequency: "One-time or spring cleanup",
    description: "Need to get caught up? Precision Clean is mostly booked for spring pickup after the thaw, but it’s available any time of year. One thorough visit gets you caught up and gets the lawn ready for the first mow of the season.",
    image: "/images/plans/precision-clean.jpg",
    imageAlt: "Before and after a Pooptopia Precision Clean spring cleanup.",
    points: [
      [
        "One-time or spring cleanup.",
        "Need to get caught up? Precision Clean is mostly booked for spring pickup after the thaw, but it’s available any time of year. One thorough visit clears the backlog so the lawn is ready for the first mow of the season.",
      ],
      [
        "Cross-grid search.",
        "A trained two-person crew searches the yard in perpendicular directions. That cross-grid walk helps catch waste that a single path can miss.",
      ],
      [
        "Waste bagged and hauled away.",
        "We do not just scoop and leave it for you. Waste is bagged and hauled away so you never have to handle disposal.",
      ],
      [
        "Spot sanitization.",
        "When residue is left behind, we sanitize the affected area. That step helps reduce bacteria and odor so the outdoor space is safer and cleaner for pets and family.",
      ],
      [
        "Toy pickup.",
        "Dogs love their toys, and a clear play area matters. We gather toys left in the yard and return them to one spot, usually the patio or deck.",
      ],
      [
        "In-person estimate.",
        "We meet you first and walk the yard before service begins. You meet Kim and David, who assess your yard’s needs and recommend the right plan.",
      ],
      [
        "Equipment sanitization.",
        "If residue gets on equipment, we sanitize it on the spot. All equipment is sanitized after every job, so nothing carries into the next yard.",
      ],
      [
        "Security photo after every visit.",
        "After every visit we send a security photo for peace of mind: your latched gate, or the completed yard if there is no gate. You know when we were there and that the job was finished.",
      ],
    ],
  },

  {
    label: "Paw protection",
    title: "Paw Protection by Pooptopia",
    frequency: "Added level of protection",
    description: [
      "Most dog owners don’t think twice about what their dog picks up in the yard, but the truth is, what’s out there doesn’t stay out there. Parasites, bacteria, and harmful pathogens can live in soil and grass long after waste has been removed. Every time your dog walks through a contaminated area and licks their paws, they’re at risk, and so is everyone in your home.",
      "That’s where Paw Protection by Pooptopia comes in.",
      <>
        <strong>Our entire-yard sanitization and deodorization</strong> service treats every
        inch of the area your dog uses, not just the spots where waste was found.
      </>,
    ],
    idealFor: [
      "Families welcoming a new dog or puppy",
      "Households fostering dogs or litters",
      "Yards recovering from illness or parasite exposure",
      "Pet owners who simply want the peace of mind that their yard is as safe as their home",
    ],
    closing: "Because what touches their paws ends up everywhere else.",
    image: "/images/plans/paw-protection.jpg",
    imageAlt: "Cute dog resting her head on the floor.",
    points: [
      [
        "ChlorTastic with Wysiwash.",
        "We use ChlorTastic with the Wysiwash Professional Sanitizing System, a trusted pet-safe sanitizing solution, for a thorough treatment that helps reduce harmful contaminants throughout your yard.",
        { href: CHLORTASTIC_SDS_URL, label: "View the ChlorTastic SDS" },
      ],
      [
        "Back when dry.",
        "Once the yard is dry, typically within 30 minutes, your dogs are safe to return and enjoy the space they love.",
      ],
      [
        "Pairs with Precision Clean.",
        "Add it to Precision Clean when you want a catch-up cleanup plus full-yard sanitization and deodorization.",
      ],
    ],
  },
];

const comparison = [
  {
    id: "premium",
    label: "Most popular",
    name: "Premium",
    frequency: "Weekly",
    mode: "base" as const,
    summary: null,
    includes: [
      "Weekly scheduled visits",
      "Two-person cross-grid search",
      "Waste bagged and hauled away",
      "Spot sanitization",
      "Toy pickup",
      "In-person estimate",
      "Up to two dogs",
      "Equipment sanitization",
      "Security photo after every visit",
    ],
  },
  {
    id: "prestige",
    label: "Best value",
    name: "Prestige",
    frequency: "Twice a week",
    mode: "plus" as const,
    summary: "Everything in the Premium package, plus:",
    includes: [
      "Twice-weekly visits",
      "Every pickup spot sanitized and deodorized",
      "Covers a pack of one or more dogs",
    ],
  },
  {
    id: "precision-clean",
    label: "One time",
    name: "Precision Clean",
    frequency: "One-time or spring cleanup, available any time of year",
    mode: "plus" as const,
    summary: "One Premium-quality visit, when you need it:",
    includes: [
      "One-time or spring cleanup",
      "Available any time of the year when you need to get caught up",
    ],
  },
  {
    id: "paw-protection",
    label: "Add-on",
    name: "Paw Protection",
    frequency: "Entire-yard sanitization",
    mode: "addon" as const,
    summary: "Add-on (not a scooping package):",
    includes: ["Entire-yard sanitization & deodorization", "Pairs with Precision Clean"],
  },
] as const;

export function ServicesPage() {
  return (
    <main className="services-page">
      <section className="services-page-hero">
        <div className="wrap services-page-hero-inner">
          <h1>Dog poop removal services &amp; packages</h1>
          <h2 className="services-page-lead">Pick the plan. We handle the rest.</h2>
          <p>Every Pooptopia package starts with a free in-person estimate. Same two-person crew, same sanitized equipment, same photo proof after every visit.</p>
        </div>
      </section>

      <PageBreadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />

      <section className="services-compare" aria-labelledby="services-compare-heading">
        <div className="wrap">
          <div className="services-compare-intro">
            <h2 id="services-compare-heading">Compare packages at a glance</h2>
            <p>Start with Premium, then see what each plan adds. Full details are below.</p>
          </div>
          <div className="services-compare-grid">
            {comparison.map((plan) => (
              <article className={`services-compare-card is-${plan.mode}`} key={plan.id}>
                <p className="services-compare-label">{plan.label}</p>
                <h3>{plan.name}</h3>
                <p className="services-compare-frequency">{plan.frequency}</p>
                {plan.summary ? <p className="services-compare-summary">{plan.summary}</p> : null}
                <ul>
                  {plan.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a className="services-compare-link" href={`#${plan.id}`}>
                  See full details
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-page-list">
        <div className="wrap">
          {packages.map((plan, index) => (
            <article
              id={index === 0 ? "premium" : index === 1 ? "prestige" : index === 2 ? "precision-clean" : "paw-protection"}
              className={`services-package${index % 2 === 1 ? " is-reversed is-tinted" : ""}`}
              key={plan.title}
            >
              <div className="services-package-media"><SmartImage src={plan.image} alt={plan.imageAlt} /></div>
              <div className="services-package-copy">
                <p className="services-package-label">{plan.label}</p>
                <h2>{plan.title}</h2>
                <p className="services-package-frequency">{plan.frequency}</p>
                <div className="services-package-prose">
                  {(Array.isArray(plan.description) ? plan.description : [plan.description]).map((paragraph, i) => (
                    <p className="services-package-description" key={i}>
                      {paragraph}
                    </p>
                  ))}
                  {plan.idealFor ? (
                    <>
                      <p className="services-package-description">Paw Protection by Pooptopia is ideal for:</p>
                      <ul className="services-package-ideal">
                        {plan.idealFor.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                  {plan.closing ? <p className="services-package-description">{plan.closing}</p> : null}
                </div>
                <ul className="services-package-points">
                  {plan.points.map(([title, text, link]) => (
                    <li key={title}>
                      <strong>{title}</strong> {text}
                      {link ? (
                        <>
                          {" "}
                          <a href={link.href} target="_blank" rel="noopener noreferrer">
                            {link.label}
                          </a>
                          .
                        </>
                      ) : null}
                    </li>
                  ))}
                </ul>
                <a className="services-package-cta" href={REQUEST_URL}>
                  Request Estimate
                  <svg className="hero-btn-arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12h15M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="services-page-cta">
        <div className="wrap">
          <h2>Not sure which plan fits your yard?</h2>
          <p>That’s exactly what the free in-person estimate is for. Kim and David will walk your yard with you and recommend the right schedule, with no pressure.</p>
          <a className="services-package-cta" href={REQUEST_URL}>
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
