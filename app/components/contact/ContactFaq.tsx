"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const QUICK_FAQS = [
  {
    q: "How quickly do you reply to inquiries?",
    a: "We reply to most sales, onboarding, and support emails within one business day during support hours.",
  },
  {
    q: "Can you help migrate our existing student and fee data?",
    a: "Yes. Share a quick summary of your current spreadsheets or system when reaching out, and our onboarding team will guide you through structured import options.",
  },
  {
    q: "Where do existing school users log in?",
    a: "Existing Admins, Teachers, and Students can log in directly through the portal link in the top navigation bar.",
  },
];

export function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-border/60 bg-background px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Quick Answers
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Before you write in
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {QUICK_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-card"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-foreground transition-colors hover:bg-muted/40 sm:text-base"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border/60 px-6 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}