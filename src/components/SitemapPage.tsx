import Link from "next/link";
import { ReferencePageHero } from "@/components/ReferencePageHero";
import { CLIENT_LOGIN, DOG_PARK_URL, NOW_HIRING_URL } from "@/lib/site";

type SitemapLink = {
  href: string;
  label: string;
  external?: boolean;
};

type SitemapGroup = {
  title: string;
  href?: string;
  links?: SitemapLink[];
};

const groups: SitemapGroup[] = [
  { title: "Home", href: "/" },
  {
    title: "About",
    links: [
      { href: "/about", label: "Our why" },
      { href: "/about/videos", label: "Pooptopia videos" },
      { href: "/about/blog", label: "Woof to Waste Blog" },
      { href: "/reviews", label: "Reviews" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/services", label: "Pooptopia services" },
      { href: "/services/new-request", label: "New estimate request" },
    ],
  },
  { title: "Gallery", href: "/gallery" },
  {
    title: "Resources",
    links: [
      { href: CLIENT_LOGIN, label: "Client log-in", external: true },
      { href: DOG_PARK_URL, label: "Pooptopia dog park", external: true },
      { href: NOW_HIRING_URL, label: "Now hiring", external: true },
      { href: "/faq", label: "FAQs" },
    ],
  },
  { title: "Contact", href: "/contact" },
];

function SitemapAnchor({ item }: { item: SitemapLink }) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noreferrer">
        {item.label}
      </a>
    );
  }

  return <Link href={item.href}>{item.label}</Link>;
}

export function SitemapPage({
  title = "Sitemap",
  lede = "Every page on the Pooptopia site, from services and the service area to contact.",
}: {
  title?: string;
  lede?: string;
}) {
  return (
    <main className="reference-page sitemap-page">
      <ReferencePageHero
        eyebrow=""
        title={title}
        description={lede}
        crumbs={[
          { label: "Home", href: "/" },
          { label: title },
        ]}
      />
      <div className="wrap sitemap-list">
        <p className="sitemap-kicker">Site navigation</p>
        <h1>Pages</h1>
        {groups.map((group) => (
          <section key={group.title} className="sitemap-group">
            <h2>
              {group.href ? <Link href={group.href}>{group.title}</Link> : group.title}
            </h2>
            {group.links ? (
              <ul>
                {group.links.map((item) => (
                  <li key={item.label}>
                    <SitemapAnchor item={item} />
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </main>
  );
}
