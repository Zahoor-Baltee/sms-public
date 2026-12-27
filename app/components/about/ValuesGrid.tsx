import {
  ShieldCheck,
  Zap,
  LayoutGrid,
  Users,
  type LucideIcon,
} from "lucide-react";

interface ValueItem {
  title: string;
  description: string;
  icon: LucideIcon;
  toneClass: string;
}

const VALUES: ValueItem[] = [
  {
    title: "Clarity Over Clutter",
    description:
      "Every dashboard surfaces the numbers and queues a role actually needs today—without burying actions under bloated menus.",
    icon: LayoutGrid,
    toneClass: "border-primary/20 bg-accent text-accent-foreground",
  },
  {
    title: "Security by Default",
    description:
      "Strict school-level data isolation and private receipt storage ensure every campus only accesses its own records.",
    icon: ShieldCheck,
    toneClass: "border-success/20 bg-success-surface text-success",
  },
  {
    title: "Built for Speed",
    description:
      "Server-aggregated analytics and clean workflows keep attendance, fee checks, and report generation responsive as enrollment grows.",
    icon: Zap,
    toneClass: "border-warning/20 bg-warning-surface text-warning",
  },
  {
    title: "Designed for Every Role",
    description:
      "Admins, teachers, students, and multi-campus operators each get a tailored workspace aligned with their daily responsibilities.",
    icon: Users,
    toneClass: "border-info/20 bg-info-surface text-info",
  },
];

export function ValuesGrid() {
  return (
    <section className="px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            What Guides Us
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Principles behind every feature we ship
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-card transition-colors hover:border-primary/35"
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl border ${item.toneClass}`}
              >
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-base font-bold tracking-tight text-card-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}