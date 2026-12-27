"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Is each school's data kept strictly isolated?",
    a: "Yes. Every school operates under its own isolated scope with role-based Row-Level Security policies so students, teachers, and admins only access records belonging to their campus.",
  },
  {
    q: "How do bank transfer fee receipts work?",
    a: "Students upload their payment receipt through their Fee Portal. Admins see the pending count right on their dashboard and can approve or reject transfers directly from the Fee Management queue.",
  },
  {
    q: "Can teachers manage both attendance and subjects?",
    a: "Yes. Teachers see classes assigned through either homeroom assignments or subject assignments, allowing them to mark daily attendance and monitor student trends in one place.",
  },
  {
    q: "Do we need to install anything on school computers?",
    a: "No. EduNexus runs in any modern web browser on desktop and mobile devices, with dedicated portals hosted on your cloud subdomain.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            FAQ
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Common questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-card"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-foreground transition-colors hover:bg-muted/40 sm:text-base"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border/60 px-6 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground">
                    {faq.a}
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