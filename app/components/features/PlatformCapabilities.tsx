import {
  Lock,
  FileKey2,
  BarChart3,
  Clock,
  Smartphone,
  Building2,
  type LucideIcon,
} from "lucide-react";

interface Capability {
  title: string;
  description: string;
  icon: LucideIcon;
}

const CAPABILITIES: Capability[] = [
  {
    title: "Tenant Data Isolation",
    description:
      "School-level Row-Level Security keeps every student, fee record, and attendance log strictly separated between campuses.",
    icon: Lock,
  },
  {
    title: "Private Receipt Storage",
    description:
      "Uploaded bank transfer receipts are stored privately and viewed securely through time-limited signed URLs.",
    icon: FileKey2,
  },
  {
    title: "Server-Aggregated Charts",
    description:
      "Dashboards load KPI cards and chart series via PostgreSQL RPC functions instead of crunching thousands of rows in the browser.",
    icon: BarChart3,
  },
  {
    title: "Timezone-Safe Logging",
    description:
      "Daily attendance and monthly report boundaries stay consistent across late-night check-ins and month rollovers.",
    icon: Clock,
  },
  {
    title: "Responsive & Mobile Ready",
    description:
      "Teachers can mark roll calls and admins can monitor daily attendance comfortably from phones, tablets, or desktops.",
    icon: Smartphone,
  },
  {
    title: "Multi-Campus Ready",
    description:
      "Onboard new schools, assign subscription plans, and track platform-wide health from a single Super Admin console.",
    icon: Building2,
  },
];

export function PlatformCapabilities() {
  return (
    <section className="px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Under the Hood
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Engineered for reliability and scale
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every feature runs on a disciplined, security-first cloud foundation
            built for growing institutions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-card transition-colors hover:border-primary/35"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-accent text-accent-foreground">
                <cap.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold tracking-tight text-card-foreground">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}