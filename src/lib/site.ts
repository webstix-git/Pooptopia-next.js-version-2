export const REQUEST_URL = "/services/new-request";

/** Visible phone format — keep identical sitewide for local SEO NAP consistency. */
export const PHONE_DISPLAY = "(262) 351-2147";
export const PHONE_TEL_HREF = "tel:+12623512147";
export const PHONE_E164 = "+12623512147";

export const ADDRESS_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("6806 55th St., Kenosha, WI 53144");

/** Embeds the Google Business Profile listing, not just the street address. */
export const GBP_MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2930.5!2d-87.8893958!3d42.5860057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa2a30284adc28299%3A0xc27dba6483cd5a74!2sPooptopia!5e0!3m2!1sen!2sus!4v1730900000000!5m2!1sen!2sus";
export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/pooptopia/" },
  { label: "Instagram", href: "https://www.instagram.com/princessolive_n_sirlouie/" },
  { label: "X", href: "https://www.x.com/Pooptopia2023" },
  { label: "YouTube", href: "https://www.youtube.com/@Pooptopia2023" },
];

export const CLIENT_LOGIN =
  "https://clienthub.getjobber.com/client_hubs/c2c3283b-1fee-4b15-b250-b85c50bb9940/login/new?source=share_login";

export const DOG_PARK_URL =
  "https://www.sniffspot.com/listings/kenosha-wi/pooptopia-dog-park-in-kenosha-88111";

export const NOW_HIRING_URL =
  "https://jobs.gusto.com/postings/pooptopia-canine-clean-up-specialist-03c8934f-8158-48b4-b897-1738143169f7";

export type NavItem = {
  href?: string;
  label: string;
  openInNewTab?: boolean;
  children?: NavItem[];
};

export const headerNav: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Pooptopia services",
    children: [
      { href: "/services", label: "Pooptopia services" },
      { href: "/services/new-request", label: "New estimate request" },
    ],
  },
  { href: "/gallery", label: "Gallery" },
  {
    href: "/about",
    label: "About us",
    children: [
      { href: "/about", label: "Our why" },
      { href: "/about/videos", label: "Pooptopia videos" },
      { href: "/about/blog", label: "Woof to Waste Blog" },
      { href: "/reviews", label: "Reviews" },
    ],
  },
  {
    label: "Resources",
    children: [
      { href: CLIENT_LOGIN, label: "Client log-in" },
      { href: DOG_PARK_URL, label: "Pooptopia dog park" },
      { href: NOW_HIRING_URL, label: "Now hiring" },
    ],
  },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export const siteNav: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Pooptopia services",
    children: [
      { href: "/services", label: "Pooptopia services" },
      { href: "/services/new-request", label: "New estimate request" },
    ],
  },
  { href: "/gallery", label: "Gallery" },
  {
    href: "/about",
    label: "About us",
    children: [
      { href: "/about", label: "Our why" },
      { href: "/about/videos", label: "Pooptopia videos" },
      { href: "/about/blog", label: "Woof to Waste Blog" },
      { href: "/reviews", label: "Reviews" },
    ],
  },
  {
    label: "Resources",
    children: [
      { href: CLIENT_LOGIN, label: "Client log-in" },
      { href: DOG_PARK_URL, label: "Pooptopia dog park" },
      { href: NOW_HIRING_URL, label: "Now hiring" },
    ],
  },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export type GalleryCategory = "before-after" | "dogs" | "cleaning";

export type GalleryItem = {
  src: string;
  title: string;
  category: GalleryCategory;
};

export const gallery: GalleryItem[] = [
  { src: "/images/gallery/before-after-turf.webp", title: "Before and after turf", category: "before-after" },
  { src: "/images/gallery/before-after-planter.webp", title: "Before and after a backyard cleanup", category: "before-after" },
  { src: "/images/gallery/before-after-slope.webp", title: "Before and after a sloped yard", category: "before-after" },
  { src: "/images/gallery/before-after-tree.webp", title: "Before and after under a shade tree", category: "before-after" },
  { src: "/images/gallery/before-after-wide-yard.webp", title: "Before and after a wide backyard", category: "before-after" },
  { src: "/images/gallery/before-after-trampoline.webp", title: "Before and after a backyard with a trampoline", category: "before-after" },
  { src: "/images/gallery/before-after-fence.webp", title: "Before and after along the fence", category: "before-after" },
  { src: "/images/gallery/before-after-gravel.webp", title: "Before and after a gravel path", category: "before-after" },
  { src: "/images/gallery/before-after-snow-corner.webp", title: "Before and after a snowy corner", category: "before-after" },
  { src: "/images/gallery/before-after-marked-lawn.jpg", title: "Before and after a marked lawn", category: "before-after" },
  { src: "/images/gallery/before-after-fenced-lawn.jpg", title: "Before and after a fenced lawn", category: "before-after" },
  { src: "/images/gallery/before-after-abraham.jpg", title: "Before and after Abraham’s yard", category: "before-after" },
  { src: "/images/gallery/before-after-alexa.jpg", title: "Before and after Alexa’s yard", category: "before-after" },
  { src: "/images/gallery/before-after-billy.jpg", title: "Before and after Billy’s yard", category: "before-after" },
  { src: "/images/gallery/before-after-edwin.jpg", title: "Before and after Edwin’s yard", category: "before-after" },
  { src: "/images/gallery/before-after-nikki-kenosha.jpg", title: "Before and after Nikki’s Kenosha yard", category: "before-after" },
  { src: "/images/gallery/before-after-ray.jpg", title: "Before and after Ray’s yard", category: "before-after" },
  { src: "/images/gallery/before-after-shianne.jpg", title: "Before and after Shianne’s yard", category: "before-after" },
  { src: "/images/gallery/before-after-william.jpg", title: "Before and after William’s yard", category: "before-after" },
  { src: "/images/gallery/before-after-gravel-circle.jpg", title: "Before and after a gravel circle yard", category: "before-after" },
  { src: "/images/gallery/before-after-brian.jpg", title: "Before and after Brian’s yard", category: "before-after" },
  { src: "/images/gallery/dogs-with-supplies.webp", title: "Dogs beside sanitation supplies", category: "dogs" },
  { src: "/images/gallery/pickup-with-dog.webp", title: "A visit with a dog", category: "dogs" },
  { src: "/images/gallery/dog-with-team.webp", title: "A team member with a dog", category: "dogs" },
  { src: "/images/gallery/dogs-in-yard.webp", title: "Dogs in a clean yard", category: "dogs" },
  { src: "/images/gallery/team-curbside.webp", title: "Two-person team at the curb", category: "dogs" },
  { src: "/images/gallery/crew-with-dog.jpg", title: "A crew member with a happy dog", category: "dogs" },
  { src: "/images/gallery/family-with-dogs.jpg", title: "A family with their dogs", category: "dogs" },
  { src: "/images/gallery/child-with-dog.jpg", title: "A child relaxing with a dog", category: "dogs" },
  { src: "/images/gallery/man-with-dog-garden.jpg", title: "A dog enjoying the garden", category: "dogs" },
  { src: "/images/gallery/man-walking-dog.jpg", title: "A walk through the park", category: "dogs" },
  { src: "/images/gallery/dogs-at-home.jpg", title: "Two dogs at home", category: "dogs" },
  { src: "/images/gallery/family-with-dogs-gazebo.jpg", title: "Family time with dogs", category: "dogs" },
  { src: "/images/gallery/dog-pooptopia-beanie.jpg", title: "A Pooptopia pup", category: "dogs" },
  { src: "/images/gallery/dog-running-yard.jpg", title: "A dog running in the yard", category: "dogs" },
  { src: "/images/gallery/dog-with-pink-toy.jpg", title: "A dog with a favorite toy", category: "dogs" },
  { src: "/images/gallery/dog-by-lake.jpg", title: "A dog by the lake", category: "dogs" },
  { src: "/images/gallery/woman-with-dog.jpg", title: "A visit with a friendly dog", category: "dogs" },
  { src: "/images/gallery/team-member-portrait.jpg", title: "The Pooptopia team", category: "dogs" },
  { src: "/images/gallery/pooptopia-community-event.jpg", title: "Pooptopia in the community", category: "dogs" },
  { src: "/images/gallery/pooptopia-plush-toys.jpg", title: "Pooptopia plush friends", category: "dogs" },
  { src: "/images/gallery/family-with-dogs-autumn.jpg", title: "Family and dogs in autumn", category: "dogs" },
  { src: "/images/gallery/family-with-dogs-outdoors.jpg", title: "A family with dogs outdoors", category: "dogs" },
  { src: "/images/gallery/woman-with-dog-snow.jpg", title: "A winter visit with a dog", category: "dogs" },
  { src: "/images/gallery/man-with-dog-snow.jpg", title: "A snowy day with a dog", category: "dogs" },
  { src: "/images/gallery/sanitize-trampoline.webp", title: "Sanitizing under a trampoline", category: "cleaning" },
  { src: "/images/gallery/equipment-fence.webp", title: "Equipment along the fence", category: "cleaning" },
  { src: "/images/gallery/waste-bags-snow.webp", title: "Waste bagged to haul away", category: "cleaning" },
  { src: "/images/gallery/grass-closeup.webp", title: "A close look at the grass", category: "cleaning" },
  { src: "/images/gallery/late-winter-yard.webp", title: "A yard in late winter", category: "cleaning" },
  { src: "/images/gallery/team-rakes.webp", title: "The two-person team", category: "cleaning" },
  { src: "/images/gallery/riding-mower.webp", title: "A pass across the lawn", category: "cleaning" },
  { src: "/images/gallery/cleaning-with-dog.jpg", title: "Cleaning with a watchful dog nearby", category: "cleaning" },
  { src: "/images/gallery/yard-cleanup-with-dogs.jpg", title: "A yard cleanup with dogs nearby", category: "cleaning" },
  { src: "/images/gallery/sanitizing-with-dog.jpg", title: "Sanitizing a yard by the pool", category: "cleaning" },
  { src: "/images/gallery/crew-loading-supplies.jpg", title: "The crew loading sanitation supplies", category: "cleaning" },
  { src: "/images/gallery/pooptopia-cleanup-team-01.jpg", title: "Cleaning a lawn with Pooptopia equipment", category: "cleaning" },
  { src: "/images/gallery/pooptopia-cleanup-team-02.jpg", title: "Preparing a garden for cleanup", category: "cleaning" },
  { src: "/images/gallery/pooptopia-cleanup-team-03.jpg", title: "Pooptopia cleanup supplies on the lawn", category: "cleaning" },
  { src: "/images/gallery/pooptopia-cleanup-team-04.jpg", title: "A two-person Pooptopia cleanup team", category: "cleaning" },
  { src: "/images/gallery/pooptopia-cleanup-team-05.jpg", title: "Treating a garden bed", category: "cleaning" },
  { src: "/images/gallery/pooptopia-cleanup-team-06.jpg", title: "Cleaning around a garden", category: "cleaning" },
  { src: "/images/gallery/pooptopia-team-gloves.jpg", title: "Pooptopia team members ready to work", category: "cleaning" },
  { src: "/images/gallery/pooptopia-team-yard-collage.jpg", title: "Pooptopia team yard service", category: "cleaning" },
  { src: "/images/gallery/pooptopia-cleanup-team-09.jpg", title: "Cleaning a garden path", category: "cleaning" },
  { src: "/images/gallery/pooptopia-cleanup-team-10.jpg", title: "Sanitizing along a fence", category: "cleaning" },
];

export const serviceAreas = [
  {
    county: "Kenosha County",
    state: "Wisconsin",
    towns: [
      "Kenosha",
      "Pleasant Prairie",
      "Somers",
      "Bristol",
      "Salem",
      "Paddock Lake",
      "Silver Lake",
      "Twin Lakes",
    ],
  },
  {
    county: "Racine County",
    state: "Wisconsin",
    towns: ["Racine", "Mount Pleasant", "Caledonia", "Sturtevant", "Union Grove"],
  },
  {
    county: "Walworth County",
    state: "Wisconsin",
    towns: ["Lake Geneva", "East Troy", "Genoa City"],
  },
  {
    county: "Lake County",
    state: "Illinois",
    towns: ["Antioch", "Fox Lake", "Lindenhurst", "Wadsworth"],
  },
];

export const serviceCounties = serviceAreas.map(
  (area) => `${area.county}, ${area.state === "Wisconsin" ? "WI" : "IL"}`,
);

export const serviceTowns = serviceAreas.flatMap((area) => area.towns);

export type SearchItem = {
  href: string;
  title: string;
  text: string;
};

export const searchCatalog: SearchItem[] = [
  {
    href: "/",
    title: "Home",
    text: "dog waste removal yard sanitation Kenosha family visits",
  },
  {
    href: "/services",
    title: "Pooptopia services",
    text: "regular and one-time cleanup packages add-ons",
  },
  {
    href: "/services#premium",
    title: "Pooptopia Premium Package",
    text: "weekly full detailing two technicians sticky spots waste hauled away gate photo",
  },
  {
    href: "/services#prestige",
    title: "Pooptopia Prestige Package",
    text: "twice weekly dog waste removal two-person team",
  },
  {
    href: "/services#precision-clean",
    title: "Pooptopia Precision Clean",
    text: "one-time or spring cleanup after the thaw available any time of year",
  },
  {
    href: "/services#paw-protection",
    title: "Paw Protection by Pooptopia",
    text: "entire yard sanitization and deodorization ChlorTastic Wysiwash SDS",
  },
  {
    href: "/services",
    title: "Pooptopia Playtime Pickup",
    text: "dog let-out playtime waste pickup",
  },
  {
    href: "/services/new-request",
    title: "New estimate request",
    text: "request estimate get started",
  },
  {
    href: "/gallery",
    title: "Gallery",
    text: gallery.map((item) => item.title).join(" "),
  },
  {
    href: "/about",
    title: "About us",
    text: "locally owned family-run since 2023 family story Olive and Louie",
  },
  {
    href: "/reviews",
    title: "Reviews",
    text: "google reviews neighbors",
  },
  {
    href: "/about/videos",
    title: "Pooptopia videos",
    text: "videos",
  },
  {
    href: "/about/blog",
    title: "Woof to Waste Blog",
    text: "blog yard notes newsletter dog care tips",
  },
  {
    href: "/faq",
    title: "FAQs",
    text: "questions winter visit waste gate photo",
  },
  {
    href: "/contact",
    title: "Contact",
    text: "6806 55th St. Kenosha WI 53144 phone email admin@pooptopia.dog",
  },
  {
    href: "/sitemap",
    title: "Sitemap",
    text: "all pages on the site",
  },
  {
    href: "/service-index",
    title: "Pooptopia service index",
    text: "premium prestige precision clean paw protection playtime pickup packages",
  },
  {
    href: "/our-terms-of-service",
    title: "Our terms of service",
    text: "personal information email phone contact form",
  },
  {
    href: "/ai-policy",
    title: "AI policy",
    text: "people perform visits photos are from Pooptopia",
  },
];

export type FaqItem = {
  q: string;
  a: string;
  links?: { phrase: string; href: string }[];
};

export const homeFaqs: FaqItem[] = [
  {
    q: "What does Pooptopia do?",
    a: "Pooptopia is a locally owned, family-run dog waste removal and comprehensive yard-care service. Our trained teams provide thorough, year-round cleanup, targeted spot sanitization, and waste haul-away. We keep up with the mess so you have one less chore to think about.",
    links: [{ phrase: "dog waste removal", href: "/" }],
  },
  {
    q: "Why hire a dog waste removal service?",
    a: "Dog poop keeps accumulating, even when life gets busy. Regular cleanup helps prevent piles from building up and reduces the waste left behind for dogs or people to step in and track elsewhere. Hiring Pooptopia takes an unpleasant, repetitive chore off your to-do list.",
  },
  {
    q: "What makes Pooptopia different?",
    a: "Every visit is handled by a trained two-person team following a detailed cleaning process. We search in perpendicular directions, spot-sanitize affected areas, gather and tidy dog toys, bag and haul away the waste, and double-check our work before leaving.\n\nYou also receive service updates, a detailed recap, and a photo of your secured gate or completed yard. And when you have a question, you can reach the real people who run the business.",
  },
  {
    q: "How do you find waste that might be missed?",
    a: "We search each yard using a perpendicular grid pattern: working across the yard in one direction, then searching from another direction. Combined with two sets of eyes and a final check, this helps us find waste that a quick walk-through can overlook.",
  },
  {
    q: "What happens to the waste you collect?",
    a: "We bag it and haul it away. You don’t have to dispose of it yourself or leave it sitting in your trash bin between pickups.",
  },
  {
    q: "What does spot sanitization involve?",
    a: "If dog waste leaves residue, we sanitize the affected area, including appropriate grass and other affected surfaces. This targeted step supports yard hygiene and is part of our regular waste-removal process.",
  },
  {
    q: "Do you sanitize the entire yard at every visit?",
    a: "Our regular dog waste removal includes targeted spot sanitization of affected areas. Paw Protection by Pooptopia is a separate entire yard sanitization and deodorization service. We use ChlorTastic with the Wysiwash Professional Sanitizing System. We can explain the options at your in-person estimate.",
    links: [{ phrase: "Paw Protection by Pooptopia", href: "/services#paw-protection" }],
  },
  {
    q: "How do you clean your equipment?",
    a: "If residue gets on equipment during a job, we sanitize it on the spot. We also sanitize all equipment and footwear after every job, before moving to another property.",
  },
  {
    q: "What if you notice something unusual in my dog’s waste?",
    a: "We’ll let you know and share a photo so you can decide whether it needs further attention. We share observations, not diagnoses. We also report yard hazards and other unusual conditions we notice during service.",
  },
  {
    q: "How will I know my visit is complete and my gate is secured?",
    a: "You receive a notification when we arrive and another when the work is complete, along with a detailed recap. If your yard has a gate, we secure it and send a photo confirming it is latched. For yards without a gate, we send a photo of the completed yard.",
  },
  {
    q: "How often do you provide service?",
    a: "The Pooptopia Premium Package provides weekly dog waste removal. The Pooptopia Prestige Package provides twice-weekly visits. Both are recurring services that keep cleanup on a regular schedule throughout the year.",
    links: [
      { phrase: "Pooptopia Premium Package", href: "/services#premium" },
      { phrase: "Pooptopia Prestige Package", href: "/services#prestige" },
    ],
  },
  {
    q: "Do you offer one-time cleanups?",
    a: "Yes. Pooptopia Precision Clean is our one-time or spring cleanup for when you need to get caught up. Most clients book it after the spring thaw, but it’s available any time of year. We meet you for an in-person estimate, walk the yard, and discuss the cleanup needed.",
    links: [{ phrase: "Pooptopia Precision Clean", href: "/services#precision-clean" }],
  },
  {
    q: "How do I get started?",
    a: "Complete the estimate request form with a few details about your dogs and your yard. We’ll arrange an in-person estimate so we can meet you, walk the property, and answer your questions. Once you choose your service, we’ll confirm the next steps.",
    links: [{ phrase: "estimate request form", href: "/services/new-request" }],
  },
  {
    q: "How soon can my first cleanup happen?",
    a: "We’ll discuss availability when you contact us. The timing depends on your location, our current routes, and the cleanup your yard needs. We’ll confirm scheduling with you before service begins.",
    links: [{ phrase: "contact us", href: "/contact" }],
  },
  {
    q: "Can I choose my service day?",
    a: "Let us know your preferred day. We work established routes and will do our best to accommodate your request. If your service day needs to change, we’ll let you know in advance.",
  },
  {
    q: "Do you service yards in snow and bad weather?",
    a: "Yes. We provide service year-round, snow included. We pick up everything we can see, plus whatever our boots find under the snow. When the weather makes a visit unsafe, like heavy rain, thunderstorms or extreme cold, we’ll let you know and either come back as soon as conditions allow or catch up on your next visit.",
  },
  {
    q: "What areas do you serve?",
    a: "Pooptopia serves all of Kenosha County, plus select communities in Racine and Walworth counties and Lake County, IL. Include your address when you request an estimate so we can confirm availability in your neighborhood.",
  },
  {
    q: "Can I contact the people who run Pooptopia?",
    a: "Yes. Pooptopia is run by Kim and David Mendlik. You can call, text, or email with questions about your yard or your service. Getting to know our clients and their dogs is part of how we work.",
    links: [
      { phrase: "Kim and David Mendlik", href: "/about" },
      { phrase: "call, text, or email", href: "/contact" },
    ],
  },
];

export const faqs: FaqItem[] = [
  ...homeFaqs,
  {
    q: "Are you insured?",
    a: "Yes. Pooptopia carries business, liability, auto, and workers’ compensation insurance.",
  },
  {
    q: "How many dogs do you service?",
    a: "The Pooptopia Premium Package includes up to two dogs, with the option to add more. The Pooptopia Prestige Package covers a pack of one or more dogs.",
    links: [
      { phrase: "Pooptopia Premium Package", href: "/services#premium" },
      { phrase: "Pooptopia Prestige Package", href: "/services#prestige" },
    ],
  },
  {
    q: "Is your sanitizer safe for my dogs?",
    a: "Yes. We use ChlorTastic with the Wysiwash Professional Sanitizing System, a pet-safe sanitizing solution. Once treated areas are dry, typically within 30 minutes, your dogs are safe to return.",
  },
  {
    q: "Do I need to be home?",
    a: "No. If your gate has a code or lock, share it with us ahead of time. If we can’t get in when we arrive, we’ll contact you before we leave.",
  },
  {
    q: "What if my dog is outside when you arrive?",
    a: "Friendly dogs are welcome to stay out while we work. We’ll talk through what works best for your dogs at the in-person estimate.",
  },
  {
    q: "Do you clean areas besides the lawn?",
    a: "Yes. We clean anywhere your dog goes: front, back, and side yards, patios and decks, dog runs and gravel, and mulch and garden beds.",
  },
  {
    q: "Do you service commercial properties, HOAs, or apartments?",
    a: "Yes. Commercial properties, HOAs, and apartment communities can request an estimate, and we’ll walk the property with you.",
  },
  {
    q: "Do you offer every-other-week service?",
    a: "No. Pooptopia is about keeping your dogs and family as protected as we can, and a visit every other week doesn’t fit that purpose. Two weeks of dog waste builds up fast, so our recurring service starts at weekly with the Pooptopia Premium Package.",
    links: [{ phrase: "Pooptopia Premium Package", href: "/services#premium" }],
  },
];

for (const item of faqs) {
  searchCatalog.push({ href: "/faq", title: item.q, text: item.a });
}
