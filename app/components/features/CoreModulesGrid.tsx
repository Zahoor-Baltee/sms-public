import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  CreditCard,
  BookOpen,
  ShieldCheck,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

interface FeatureModule {
  title: string;
  tag: string;
  description: string;
  href: string;
  icon: LucideIcon;
  toneClass: string;
  capabilities: string[];
}

const CORE_MODULES: FeatureModule[] = [
  {
    title: "Student & Teacher Attendance",
    tag: "Daily Operations",
    description:
      "Streamline daily roll calls for classes and sections while tracking faculty check-in/check-out punctuality with timezone-accurate monthly summaries.",
    href: "/features/attendance",
    icon: CalendarCheck2,
    toneClass: "border-success/20 bg-success-surface text-success",
    capabilities: [
      "Present, absent, late & half-day tracking",
      "Monthly calendar & yearly percentage reports",
      "Teacher self check-in & check-out logs",
      "Automated at-risk student flags below 75%",
    ],
  },
  {
    title: "Fee Management & Receipts",
    tag: "Finance",
    description:
      "Define class-level fee rules, monitor pending and overdue balances in real time, and verify uploaded student bank transfer receipts from one queue.",
    href: "/features/fee-management",
    icon: CreditCard,
    toneClass: "border-warning/20 bg-warning-surface text-warning",
    capabilities: [
      "Flexible class & section fee structures",
      "Student balance & payment status filtering",
      "Private signed-URL bank transfer receipts",
      "Admin approve/reject verification workflow",
    ],
  },
  {
    title: "Exams, Homework & Timetables",
    tag: "Academics",
    description:
      "Keep teaching structured with digital homework assignments, submission tracking, exam mark sheets, grades, and organized class schedules.",
    href: "/features/academics",
    icon: BookOpen,
    toneClass: "border-info/20 bg-info-surface text-info",
    capabilities: [
      "Exam types, schedules & grade calculations",
      "Homework posting with file attachments",
      "Student submission & grading status tracking",
      "Structured weekly section timetables",
    ],
  },
  {
    title: "Role-Based Portals & Analytics",
    tag: "Dashboards",
    description:
      "Give every user a focused workspace powered by pre-aggregated PostgreSQL charts—from principal oversight to student progress and multi-campus management.",
    href: "/features/portals",
    icon: ShieldCheck,
    toneClass: "border-primary/20 bg-accent text-accent-foreground",
    capabilities: [
      "Dedicated Admin, Teacher & Student views",
      "Multi-school Super Admin SaaS console",
      "Live KPI cards, trend lines & breakdown charts",
      "Strict school-scoped navigation & permissions",
    ],
  },
];

export function CoreModulesGrid() {
  return (
    <section className="bg-muted/40 px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Core Modules
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Deep-dive into what EduNexus handles
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every module shares the same clean design language and reads from one
            unified school database—so updates happen instantly across roles.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {CORE_MODULES.map((mod) => (
            <article
              key={mod.href}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-7 shadow-card transition-all hover:border-primary/40 hover:shadow-card-hover sm:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${mod.toneClass}`}
                  >
                    <mod.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-border bg-muted px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {mod.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-card-foreground">
                  {mod.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {mod.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {mod.capabilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-foreground sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-border/70 pt-5">
                <Link
                  href={mod.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Explore {mod.title.split("&")[0].trim()}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}