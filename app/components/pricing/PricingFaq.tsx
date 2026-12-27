"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const BILLING_FAQS = [
  {
    q: "How does the free trial work?",
    a: "When you request a demo, we set up a staging school profile calibrated to your classes and roles so your team can test attendance, fee rules, and portals before committing.",
  },
  {
    q: "Can our school pay via bank transfer instead of a card?",
    a: "Yes. EduNexus supports both online checkout and offline bank transfer billing. You can upload your transfer receipt and our team activates your subscription after verification.",
  },
  {
    q: "What happens if we cross our plan's user limit?",
    a: "You'll never lose student or attendance data. Your admin dashboard will prompt you to upgrade to the next plan tier so you can continue adding new accounts.",
  },
  {
    q: "Do we get a discount for paying annually?",
    a: "Yes. Switching to annual billing saves 20% compared to paying month-to-month across all standard plans.",
  },
];

export function PricingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-border/60 bg-muted/40 px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Billing FAQ
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Questions about plans & billing
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {BILLING_FAQS.map((item, idx) => {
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
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-foreground transition-colors hover:bg-muted/40 sm:text-base"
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