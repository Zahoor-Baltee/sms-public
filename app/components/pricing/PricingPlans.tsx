"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, Users } from "lucide-react";
import type { SubscriptionPlan } from "@/app/lib/pricing";

interface PricingPlansProps {
  plans: SubscriptionPlan[];
}

const ANNUAL_DISCOUNT = 0.2;

const formatPrice = (amount: number) =>
  `Rs. ${Math.round(amount).toLocaleString("en-PK")}`;

export function PricingPlans({ plans }: PricingPlansProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  return (
    <section className="bg-muted/40 px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Billing Cycle Toggle */}
        <div className="flex flex-col items-center justify-center gap-3">
          <div
            className="inline-flex items-center rounded-xl border border-border bg-card p-1 shadow-card"
            role="group"
            aria-label="Billing cycle"
          >
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`cursor-pointer rounded-lg px-5 py-2 text-xs font-semibold transition-colors ${
                billingCycle === "monthly"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2 text-xs font-semibold transition-colors ${
                billingCycle === "annual"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>Annual</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  billingCycle === "annual"
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-success-surface text-success"
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>
          <p className="text-xs text-muted-foreground">
            All prices shown in PKR per school. Custom multi-campus pricing available on request.
          </p>
        </div>

        {/* Plan Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const effectiveMonthly =
              billingCycle === "annual"
                ? plan.price_monthly * (1 - ANNUAL_DISCOUNT)
                : plan.price_monthly;

            const isPopular = plan.popular;

            return (
              <article
                key={plan.id}
                className={`relative flex flex-col rounded-2xl border p-7 transition-all sm:p-8 ${
                  isPopular
                    ? "border-primary bg-card shadow-card-hover ring-1 ring-primary/20"
                    : "border-border bg-card shadow-card hover:border-primary/40"
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3 left-7 inline-flex items-center rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-card">
                    Most Popular
                  </span>
                )}

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-card-foreground">
                      {plan.name}
                    </h2>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>
                        {plan.max_users
                          ? `Up to ${plan.max_users.toLocaleString()} users`
                          : "Unlimited users"}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="mt-6 border-y border-border/70 py-5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold tabular-nums tracking-tight text-foreground sm:text-4xl">
                      {formatPrice(effectiveMonthly)}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                      / {plan.period || "month"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {billingCycle === "annual"
                      ? `Billed annually at ${formatPrice(effectiveMonthly * 12)}/year`
                      : "Billed monthly — switch to annual anytime"}
                  </p>
                </div>

                {/* Features */}
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-surface text-success">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/request-demo?plan=${encodeURIComponent(plan.id)}&billing=${billingCycle}`}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isPopular
                      ? "bg-primary text-primary-foreground shadow-card hover:bg-primary-hover"
                      : "border border-border bg-muted/40 text-foreground hover:border-primary/40 hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}