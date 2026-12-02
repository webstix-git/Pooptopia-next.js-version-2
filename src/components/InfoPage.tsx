import type { ReactNode } from "react";
import { ReferencePageHero } from "@/components/ReferencePageHero";
import type { BreadcrumbItem } from "@/components/PageBreadcrumb";

export function InfoPage({
  title,
  lead,
  lede,
  crumbs,
  children,
}: {
  title: string;
  lead?: ReactNode;
  lede?: ReactNode;
  crumbs?: BreadcrumbItem[];
  children: ReactNode;
}) {
  return (
    <main className="reference-page info-page">
      <ReferencePageHero
        title={title}
        lead={lead}
        description={lede ?? ""}
        crumbs={
          crumbs ?? [
            { label: "Home", href: "/" },
            { label: title },
          ]
        }
      />
      <section className="info-body">
        <div className="wrap info-copy">{children}</div>
      </section>
    </main>
  );
}
