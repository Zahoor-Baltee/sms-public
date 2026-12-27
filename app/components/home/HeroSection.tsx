import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Users,
  CreditCard,
  Clock,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/app/config/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-background px-6 pb-20 pt-16 lg:px-8 lg:pb-24 lg:pt-24">
      {/* Subtle ambient glow using central accent token */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-accent/60 blur-3xl"
      />

      <div className="mx-auto max-w-7xl">
        {/* Centered Header Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3.5 py-1 text-accent-foreground">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              Cloud School Operating System
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Run your entire school from{" "}
            <span className="text-primary">one clear command center</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            EduNexus brings student attendance, automated fee tracking, exam
            results, and dedicated Admin, Teacher, and Student portals together
            in a single fast platform.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/request-demo"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
            >
              <span>Request a Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.loginUrl}
              className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted sm:w-auto"
            >
              Login to Portal
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              Role-based portals included
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              Bank transfer receipt workflow
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              Isolated school data security
            </span>
          </div>
        </div>

        {/* Product Dashboard Preview Frame */}
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card-hover">
            {/* Mock Browser Top Bar */}
            <div className="flex items-center justify-between border-b border-border bg-muted/60 px-4 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-danger/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-warning/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
              </div>
              <span className="rounded-md border border-border bg-background px-3 py-0.5 text-[11px] font-medium text-muted-foreground">
                app.yourdomain.com/dashboard
              </span>
              <span className="hidden rounded-full border border-primary/20 bg-accent px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-foreground sm:inline-flex">
                Live Preview
              </span>
            </div>

            {/* Mock Dashboard Inner Content */}
            <div className="space-y-5 bg-muted/20 p-5 sm:p-7">
              {/* Top KPI Row */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { label: "Active Students", value: "1,248", sub: "Across 12 grades", icon: Users, tone: "bg-accent text-accent-foreground border-primary/20" },
                  { label: "Attendance Today", value: "94.6%", sub: "Staff & students", icon: Clock, tone: "bg-success-surface text-success border-success/20" },
                  { label: "Fees Collected", value: "88%", sub: "This month cycle", icon: CreditCard, tone: "bg-info-surface text-info border-info/20" },
                  { label: "Pending Receipts", value: "05", sub: "Ready to review", icon: TrendingUp, tone: "bg-warning-surface text-warning border-warning/20" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-border bg-card p-4 shadow-card"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {kpi.label}
                      </span>
                      <span className={`flex h-7 w-7 items-center justify-center rounded-lg border ${kpi.tone}`}>
                        <kpi.icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-2 text-xl font-bold tabular-nums text-foreground sm:text-2xl">
                      {kpi.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              {/* Chart + Queue Preview Row */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="rounded-xl border border-border bg-card p-5 shadow-card lg:col-span-7">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-foreground">Monthly Fee Collection</p>
                      <p className="text-xs text-muted-foreground">Collected vs pending balances</p>
                    </div>
                    <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-[10px] font-semibold uppercase text-muted-foreground">
                      6 Months
                    </span>
                  </div>
                  {/* Clean CSS Bar Chart */}
                  <div className="flex h-36 items-end justify-between gap-3 pt-2" aria-hidden="true">
                    {[
                      { month: "Jul", pct: "h-20" },
                      { month: "Aug", pct: "h-24" },
                      { month: "Sep", pct: "h-16" },
                      { month: "Oct", pct: "h-28" },
                      { month: "Nov", pct: "h-24" },
                      { month: "Dec", pct: "h-32" },
                    ].map((bar) => (
                      <div key={bar.month} className="flex flex-1 flex-col items-center gap-2">
                        <div className="flex w-full max-w-[44px] items-end justify-center rounded-t-md bg-muted">
                          <div className={`w-full rounded-t-md bg-primary transition-all ${bar.pct}`} />
                        </div>
                        <span className="text-[10px] font-medium text-muted-foreground">
                          {bar.month}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-5 shadow-card lg:col-span-5">
                  <p className="text-sm font-bold text-foreground">Action Queue</p>
                  <p className="mb-4 text-xs text-muted-foreground">Items needing admin review</p>
                  <div className="space-y-2.5">
                    {[
                      { title: "Grade 10-A Transfer Receipt", meta: "Uploaded 12 mins ago", badge: "Pending", tone: "bg-warning-surface text-warning border-warning/20" },
                      { title: "Grade 8-B Daily Attendance", meta: "Marked by class teacher", badge: "Complete", tone: "bg-success-surface text-success border-success/20" },
                      { title: "Monthly Fee Rule Published", meta: "Grade 1 – Grade 12", badge: "Active", tone: "bg-info-surface text-info border-info/20" },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 p-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-foreground">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-muted-foreground">{item.meta}</p>
                        </div>
                        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase ${item.tone}`}>
                          {item.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}