import Link from "next/link";
import { Mail, FileText } from "lucide-react";
import { siteConfig } from "@/app/config/site";
import type { LegalSectionItem } from "./types";

interface LegalDocumentLayoutProps {
  sections: LegalSectionItem[];
  alternateLink: {
    label: string;
    href: string;
  };
}

export function LegalDocumentLayout({
  sections,
  alternateLink,
}: LegalDocumentLayoutProps) {
  return (
    <section className="bg-muted/40 px-6 py-14 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Sticky Table of Contents */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4 xl:col-span-3">
          <nav
            aria-label="Table of contents"
            className="rounded-2xl border border-border bg-card p-5 shadow-card"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              On this page
            </p>
            <ul className="mt-3 space-y-1.5">
              {sections.map((section, idx) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                  >
                    <span className="mr-1.5 tabular-nums opacity-70">
                      {idx + 1}.
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Related Document</span>
            </div>
            <Link
              href={alternateLink.href}
              className="mt-2 inline-block text-xs font-semibold text-primary hover:underline"
            >
              Read {alternateLink.label} →
            </Link>

            <div className="mt-4 border-t border-border/70 pt-4">
              <p className="text-xs text-muted-foreground">
                Questions about this policy?
              </p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="mt-1.5 inline-flex items-center gap-1.5 break-all text-xs font-semibold text-primary hover:underline"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{siteConfig.contactEmail}</span>
              </a>
            </div>
          </div>
        </aside>

        {/* Main Document Body */}
        <article className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-10 lg:col-span-8 xl:col-span-9">
          <div className="divide-y divide-border/70">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-24 ${idx === 0 ? "pb-8" : "py-8"} last:pb-0`}
              >
                <h2 className="text-lg font-bold tracking-tight text-card-foreground sm:text-xl">
                  <span className="mr-2 tabular-nums text-primary">
                    {idx + 1}.
                  </span>
                  {section.title}
                </h2>

                {section.paragraphs?.map((text, pIdx) => (
                  <p
                    key={pIdx}
                    className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
                  >
                    {text}
                  </p>
                ))}

                {section.subsections?.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="mt-4 rounded-xl border border-border/70 bg-muted/30 p-4"
                  >
                    {sub.heading && (
                      <h3 className="text-sm font-semibold text-foreground">
                        {sub.heading}
                      </h3>
                    )}
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {sub.body}
                    </p>
                  </div>
                ))}

                {section.bullets && (
                  <ul className="mt-4 space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground list-disc marker:text-primary">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}