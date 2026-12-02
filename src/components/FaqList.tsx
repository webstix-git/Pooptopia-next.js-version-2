"use client";

import { useEffect, useState } from "react";
import { faqs, type FaqItem } from "@/lib/site";

export function FaqAnswer({ item }: { item: FaqItem }) {
  const matches = (item.links ?? [])
    .map((link) => ({ ...link, index: item.a.indexOf(link.phrase) }))
    .filter((link) => link.index !== -1)
    .sort((a, b) => a.index - b.index);

  if (matches.length === 0) {
    return <p className="faq-page-answer">{item.a}</p>;
  }

  const nodes = [];
  let cursor = 0;

  for (const link of matches) {
    if (link.index < cursor) continue;
    nodes.push(item.a.slice(cursor, link.index));
    nodes.push(
      <a key={`${link.href}-${link.phrase}`} href={link.href}>
        {link.phrase}
      </a>,
    );
    cursor = link.index + link.phrase.length;
  }

  nodes.push(item.a.slice(cursor));

  return <p className="faq-page-answer">{nodes}</p>;
}

export function FaqList({ items = faqs }: { items?: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 769px)");
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <div className="faq-page-list">
      {items.map((item, index) => {
        const isOpen = isDesktop || openIndex === index;
        const panelId = `faq-panel-${index}`;
        const triggerId = `faq-trigger-${index}`;

        return (
          <div key={item.q} className={isOpen ? "faq-page-item is-open" : "faq-page-item"}>
            <h3 className="faq-page-heading">
              <button
                id={triggerId}
                type="button"
                className="faq-page-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  if (isDesktop) return;
                  setOpenIndex(isOpen ? null : index);
                }}
              >
                <span>{item.q}</span>
                <svg className="faq-page-chevron" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="faq-page-panel"
              hidden={!isOpen}
            >
              <FaqAnswer item={item} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
