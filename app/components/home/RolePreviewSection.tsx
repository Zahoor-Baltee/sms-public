"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Building2,
  GraduationCap,
  Users,
  ShieldCheck,
} from "lucide-react";

type RoleKey = "admin" | "teacher" | "student" | "super-admin";

const ROLE_TABS: {
  key: RoleKey;
  label: string;
  headline: string;
  description: string;
  bullets: string[];
  metrics: { label: string; value: string }[];
  icon: typeof Building2;
}[] = [
  {
    key: "admin",
    label: "Admin",
    headline: "Complete visibility over school finances and daily attendance",
    description:
      "Principals and administrators get real-time charts for fee collections, unpaid class balances, staff attendance, and bank transfer approvals.",
    bullets: [
      "Stacked monthly fee collection vs pending and overdue trends",
      "Dual-line student and faculty attendance comparison",
      "One-click access to pending bank transfer receipts",
    ],
    metrics: [
      { label: "Fee Collection", value: "88%" },
      { label: "Staff Present", value: "24 / 26" },
    ],
    icon: Building2,
  },
  {
    key: "teacher",
    label: "Teacher",
    headline: "Faster roll calls and instant awareness of struggling students",
    description:
      "Teachers log their own attendance, compare attendance across assigned sections, and immediately see students dropping below the 75% threshold.",
    bullets: [
      "Personal daily check-in/check-out status and punctuality donut",
      "Grouped class attendance comparison across assigned subjects",
      "Automated at-risk student list for early intervention",
    ],
    metrics: [
      { label: "Classes Marked", value: "4 / 4" },
      { label: "Class Avg.", value: "93.2%" },
    ],
    icon: Users,
  },
  {
    key: "student",
    label: "Student",
    headline: "Clear academic progress, deadlines, and fee receipt history",
    description:
      "Students track their yearly attendance, upcoming homework due dates, exam percentages, and submitted bank transfer receipts in one place.",
    bullets: [
      "Monthly attendance trend and overall percentage progress",
      "Recent subject exam performance chart",
      "Clear status badges for homework and fee payments",
    ],
    metrics: [
      { label: "Attendance", value: "95%" },
      { label: "Exam Average", value: "84%" },
    ],
    icon: GraduationCap,
  },
  {
    key: "super-admin",
    label: "Super Admin",
    headline: "Monitor every onboarded school from one SaaS command view",
    description:
      "Track multi-school platform growth, subscription plans, offline payment approvals, and 30-day attendance benchmarks across tenants.",
    bullets: [
      "Month-over-month growth for new schools and enrolled students",
      "School-by-school attendance comparison and directory summary",
      "Subscription plan distribution and offline approval queue",
    ],
    metrics: [
      { label: "Active Tenants", value: "Multi" },
      { label: "Isolation", value: "RLS" },
    ],
    icon: ShieldCheck,
  },
];

export function RolePreviewSection() {
  const [activeRole, setActiveRole] = useState<RoleKey>("admin");
  const current = ROLE_TABS.find((t) => t.key === activeRole) ?? ROLE_TABS[0];

  return (
    <section className="px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Role-Based Experience
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tailored dashboards for every person on campus
          </h2>
        </div>

        {/* Role Selector Tabs */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Dashboard role previews"
        >
          {ROLE_TABS.map((tab) => {
            const isActive = tab.key === activeRole;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveRole(tab.key)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-card"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <tab.icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Role Detail Card */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-2xl border border-border bg-card p-7 shadow-card sm:p-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-primary/20 bg-accent px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent-foreground">
              {current.label} Portal
            </span>
            <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {current.headline}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {current.description}
            </p>
            <ul className="space-y-2.5">
              {current.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/features/portals"
              className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary hover:underline"
            >
              <span>See all portal capabilities</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {current.metrics.map((m) => (
              <div
                key={m.label}
                className="flex flex-col justify-between rounded-2xl border border-border bg-muted/40 p-6"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {m.label}
                </span>
                <span className="mt-4 text-3xl font-extrabold tabular-nums text-foreground">
                  {m.value}
                </span>
              </div>
            ))}
            <div className="col-span-2 rounded-2xl border border-primary/20 bg-accent p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-foreground">
                Built for speed
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Powered by pre-aggregated PostgreSQL RPC queries so charts load cleanly even as attendance and fee logs grow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}