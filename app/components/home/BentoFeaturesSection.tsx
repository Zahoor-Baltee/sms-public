import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  CreditCard,
  BookOpen,
  ShieldCheck,
} from "lucide-react";

const FEATURE_CARDS = [
  {
    title: "Real-Time Attendance Tracking",
    description:
      "Daily student roll calls by class and section, paired with faculty check-in/check-out logs, monthly punctuality charts, and automatic at-risk alerts below 75%.",
    href: "/features/attendance",
    icon: CalendarCheck2,
    tone: "bg-success-surface text-success border-success/20",
    span: "lg:col-span-7",
    highlights: ["Student & teacher attendance", "At-risk student flags", "Timezone-safe daily logs"],
  },
  {
    title: "Automated Fee Management",
    description:
      "Create class-level fee rules, monitor unpaid balances by grade, and approve or reject uploaded bank transfer receipts from one queue.",
    href: "/features/fee-management",
    icon: CreditCard,
    tone: "bg-warning-surface text-warning border-warning/20",
    span: "lg:col-span-5",
    highlights: ["Class fee structures", "Receipt verification queue", "Defaulter breakdown"],
  },
  {
    title: "Exams, Homework & Timetables",
    description:
      "Publish exam schedules and marks, assign digital homework, track student submissions, and organize daily class timetables.",
    href: "/features/academics",
    icon: BookOpen,
    tone: "bg-info-surface text-info border-info/20",
    span: "lg:col-span-5",
    highlights: ["Grades & percentages", "Homework submissions", "Section timetables"],
  },
  {
    title: "Multi-Role Dashboards & Isolation",
    description:
      "Dedicated workspaces for Super Admin, Admin, Teacher, and Student roles backed by strict school-level data isolation.",
    href: "/features/portals",
    icon: ShieldCheck,
    tone: "bg-accent text-accent-foreground border-primary/20",
    span: "lg:col-span-7",
    highlights: ["4 role-specific dashboards", "Row-level security", "Multi-campus ready"],
  },
];

export function BentoFeaturesSection() {
  return (
    <section className="bg-muted/40 px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Core Platform
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Built for daily school operations, not spreadsheets
            </h2>
          </div>
          <Link
            href="/features"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <span>Explore all features</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {FEATURE_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className={`group flex flex-col justify-between rounded-2xl border border-border bg-card p-7 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card-hover ${card.span}`}
            >
              <div>
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${card.tone}`}>
                  <card.icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-card-foreground">
                  {card.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {card.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-muted px-3 py-1 text-[11px] font-medium text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <span className="mt-7 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                Learn more
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}