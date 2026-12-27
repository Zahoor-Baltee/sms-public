import { UserPlus, CalendarCheck2, LineChart } from "lucide-react";

const STAGES = [
  {
    step: "Stage 01",
    title: "Setup & Enrollment",
    description:
      "Create class levels, sections, subjects, and enroll students with assigned class teachers and fee structures.",
    icon: UserPlus,
  },
  {
    step: "Stage 02",
    title: "Daily Execution",
    description:
      "Teachers mark attendance, post homework, and record exam marks while students upload fee transfer receipts.",
    icon: CalendarCheck2,
  },
  {
    step: "Stage 03",
    title: "Review & Reporting",
    description:
      "Admins verify payments, monitor class-level trends, and spot attendance dips instantly through live role dashboards.",
    icon: LineChart,
  },
];

export function WorkflowIntegration() {
  return (
    <section className="border-t border-border/60 bg-muted/40 px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Connected Workflow
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How every module works together
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STAGES.map((stage) => (
            <div
              key={stage.step}
              className="relative rounded-2xl border border-border bg-card p-7 shadow-card"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  {stage.step}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
                  <stage.icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-foreground">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}