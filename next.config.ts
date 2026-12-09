import type { NextConfig } from "next";

type Redirect = {
  source: string;
  destination: string;
  permanent: boolean;
};

const pageRedirects: Redirect[] = [
  { source: "/about-us", destination: "/about", permanent: true },
  { source: "/our-why", destination: "/about", permanent: true },
  { source: "/about/our-why", destination: "/about", permanent: true },
  { source: "/pooptopia-videos", destination: "/about/videos", permanent: true },
  { source: "/pooptopia-services", destination: "/services", permanent: true },
  { source: "/premium-package", destination: "/services#premium", permanent: true },
  { source: "/prestige-package", destination: "/services#prestige", permanent: true },
  {
    source: "/pooptopia-precision-clean",
    destination: "/services#precision-clean",
    permanent: true,
  },
  {
    source: "/yard-sanitization",
    destination: "/services#paw-protection",
    permanent: true,
  },
  { source: "/service-area", destination: "/#area", permanent: true },
  {
    source: "/new-service-request",
    destination: "/services/new-request",
    permanent: true,
  },
  {
    source: "/privacy-policy",
    destination: "/our-terms-of-service",
    permanent: true,
  },
  { source: "/woof-to-waste-blog", destination: "/about/blog", permanent: true },
  {
    source: "/woof-to-waste-blog/f",
    destination: "/about/blog",
    permanent: true,
  },
];

/** Old Wix blog slugs that map to shorter/local paths on the new site. */
const blogSlugRedirects: Array<[string, string]> = [
  [
    "can-you-put-neosporin-on-a-dog-what-you-need-to-know",
    "can-you-put-neosporin-on-a-dog",
  ],
  [
    "how-to-stop-a-dog-from-barking-a-guide-to-sanity",
    "how-to-stop-a-dog-from-barking",
  ],
  [
    "how-to-get-rid-of-skunk-smell-on-your-dog",
    "how-to-get-rid-of-skunk-smell",
  ],
  [
    "protecting-your-dog%E2%80%99s-paws-in-winter-tips-for-happyhealthy-feet",
    "protecting-your-dogs-paws-in-winter-tips-for-happyhealthy-feet",
  ],
  [
    "why-dogs-eat-poop-the-smelly-truth-we-can%E2%80%99t-ignore",
    "why-dogs-eat-poop-the-smelly-truth-we-cant-ignore",
  ],
  [
    "year-in-review-celebrating-your-dog%E2%80%99s-wins-in-2024",
    "year-in-review-celebrating-your-dogs-wins-in-2024",
  ],
  [
    "new-year%E2%80%99s-resolutions-health-goals-for-dogs-in-2025",
    "new-years-resolutions-health-goals-for-dogs-in-2025",
  ],
  [
    "winter-weight-management-adjusting-your-dog%E2%80%99s-diet-and-exercise",
    "winter-weight-management-adjusting-your-dogs-diet-and-exercise",
  ],
  [
    "why-do-my-dog%E2%80%99s-feet-smell-like-fritos",
    "why-do-my-dogs-feet-smell-like-fritos",
  ],
  [
    "diy-cognitive-dog-toys-for-home-how-to-stimulate-your-dog%E2%80%99s-mind",
    "diy-cognitive-dog-toys-for-home-how-to-stimulate-your-dogs-mind",
  ],
  [
    "the-science-behind-dog-poop-what-your-dog%E2%80%99s-poop-can-tell-you",
    "the-science-behind-dog-poop-what-your-dogs-poop-can-tell-you",
  ],
  // Old posts not migrated as standalone pages yet → blog index
  [
    "top-winter-dog-toys-for-2025-keeping-your-pup-active-and-engaged",
    "",
  ],
];

const legacyBlogPathRedirects: Redirect[] = blogSlugRedirects.flatMap(
  ([from, to]) => {
    const destination = to ? `/about/blog/${to}` : "/about/blog";
    return [
      {
        source: `/woof-to-waste-blog/f/${from}`,
        destination,
        permanent: true,
      },
      {
        source: `/about/blog/${from}`,
        destination,
        permanent: true,
      },
    ];
  },
);

/** Long-lived browser/CDN cache for versioned or infrequently changed public files. */
const STATIC_ASSET_CACHE = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    localPatterns: [
      // Default: all local files without a query string
      { pathname: "**", search: "" },
      // Uploaded blog media is served through /api/blog/media?p=...
      { pathname: "/api/blog/media" },
    ],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: STATIC_ASSET_CACHE }],
      },
      {
        source:
          "/:file(favicon.ico|favicon.png|icon.png|apple-icon.png|web-app-manifest-192x192.png|web-app-manifest-512x512.png|file.svg|globe.svg|next.svg|vercel.svg|window.svg)",
        headers: [{ key: "Cache-Control", value: STATIC_ASSET_CACHE }],
      },
    ];
  },
  async redirects() {
    return [
      ...pageRedirects,
      ...legacyBlogPathRedirects,
      // Existing ascii-normalization redirects for already-migrated blog URLs
      {
        source: "/about/blog/why-do-my-dog%E2%80%99s-feet-smell-like-fritos",
        destination: "/about/blog/why-do-my-dogs-feet-smell-like-fritos",
        permanent: true,
      },
      {
        source:
          "/about/blog/diy-cognitive-dog-toys-for-home-how-to-stimulate-your-dog%E2%80%99s-mind",
        destination:
          "/about/blog/diy-cognitive-dog-toys-for-home-how-to-stimulate-your-dogs-mind",
        permanent: true,
      },
      {
        source:
          "/about/blog/new-year%E2%80%99s-resolutions-health-goals-for-dogs-in-2025",
        destination: "/about/blog/new-years-resolutions-health-goals-for-dogs-in-2025",
        permanent: true,
      },
      {
        source:
          "/about/blog/protecting-your-dog%E2%80%99s-paws-in-winter-tips-for-happyhealthy-feet",
        destination:
          "/about/blog/protecting-your-dogs-paws-in-winter-tips-for-happyhealthy-feet",
        permanent: true,
      },
      {
        source: "/about/blog/why-dogs-eat-poop-the-smelly-truth-we-can%E2%80%99t-ignore",
        destination: "/about/blog/why-dogs-eat-poop-the-smelly-truth-we-cant-ignore",
        permanent: true,
      },
      {
        source:
          "/about/blog/winter-weight-management-adjusting-your-dog%E2%80%99s-diet-and-exercise",
        destination:
          "/about/blog/winter-weight-management-adjusting-your-dogs-diet-and-exercise",
        permanent: true,
      },
      {
        source: "/about/blog/year-in-review-celebrating-your-dog%E2%80%99s-wins-in-2024",
        destination: "/about/blog/year-in-review-celebrating-your-dogs-wins-in-2024",
        permanent: true,
      },
      {
        source:
          "/about/blog/the-science-behind-dog-poop-what-your-dog%E2%80%99s-poop-can-tell-you",
        destination:
          "/about/blog/the-science-behind-dog-poop-what-your-dogs-poop-can-tell-you",
        permanent: true,
      },
      // Generic old Wix blog path → new blog path
      {
        source: "/woof-to-waste-blog/f/:slug*",
        destination: "/about/blog/:slug*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
