import Link from "next/link";
import { FooterNewsletter } from "@/components/FooterNewsletter";
import { IconCalendarPlain, IconMail, IconPhone, IconPin, IconFacebook, IconInstagram, IconX, IconYouTube } from "@/components/Icons";
import { ADDRESS_MAPS_URL, PHONE_DISPLAY, PHONE_TEL_HREF, socials } from "@/lib/site";
import { SmartImage } from "@/components/SmartImage";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/reviews", label: "Reviews" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

const socialIcons = {
  Facebook: IconFacebook,
  Instagram: IconInstagram,
  X: IconX,
  YouTube: IconYouTube,
};

export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="footer-logo-lockup">
              <SmartImage
                src="/images/logo-header-wordmark.png"
                alt="Pooptopia"
                width={903}
                height={222}
                className="footer-logo-wordmark"
              />
              <SmartImage
                src="/images/logo-header-mark.png"
                alt=""
                width={698}
                height={698}
                className="footer-logo-mark"
              />
            </span>
            <span className="footer-blurb">
              Family-operated dog waste removal and comprehensive yard care in southeastern Wisconsin
              and northern Illinois. Thorough cleanup, targeted spot sanitization, waste haul-away, and
              clear communication. One less chore for you.
            </span>
            <div className="footer-reach">
              <div className="footer-socials">
                {socials.map((item) => {
                  const Icon = socialIcons[item.label as keyof typeof socialIcons];
                  return (
                    <a key={item.label} href={item.href} aria-label={item.label} target="_blank" rel="noreferrer">
                      <Icon />
                    </a>
                  );
                })}
              </div>
              <div className="footer-reach-lines">
                <a className="footer-contact-item" href={PHONE_TEL_HREF}>
                  <IconPhone size={18} />
                  <span>{PHONE_DISPLAY}</span>
                </a>
                <a className="footer-contact-item" href="mailto:admin@pooptopia.dog">
                  <IconMail size={18} />
                  <span>admin@pooptopia.dog</span>
                </a>
                <span className="footer-contact-item">
                  <IconCalendarPlain size={18} />
                  <span>Mon–Fri, 9:00 a.m.–5:00 p.m.</span>
                </span>
              </div>
            </div>
          </div>
          <div className="footer-col">
            <strong>Quick Links</strong>
            {quickLinks.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="footer-col">
            <strong>Address</strong>
            <div className="footer-contact-item">
              <IconPin size={18} />
              <span>
                <a href={ADDRESS_MAPS_URL} target="_blank" rel="noreferrer">
                  6806 55th St.
                </a>
                <br />
                <a href={ADDRESS_MAPS_URL} target="_blank" rel="noreferrer">
                  Kenosha, WI 53144
                </a>
              </span>
            </div>
            <div className="footer-newsletter-block">
              <strong>Newsletter</strong>
              <FooterNewsletter />
              <p className="footer-newsletter-note">Tips, updates, and a little Pooptopia personality.</p>
            </div>
          </div>
        </div>
        <div className="footer-bar">
          <span>© 2026 Get Healthy for You LLC, doing business as Pooptopia. All rights reserved.</span>
          <div className="footer-links">
            <Link href="/sitemap">Sitemap</Link>
            <Link href="/service-index">Service index</Link>
            <Link href="/our-terms-of-service">Our terms of service</Link>
            <Link href="/ai-policy">AI policy</Link>
            <a
              className="footer-credit"
              href="https://www.webstix.com/"
              target="_blank"
              rel="noreferrer"
            >
              Website Designed by
              <SmartImage src="/images/wsx-logo.png" alt="webstix" width={1039} height={227} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
