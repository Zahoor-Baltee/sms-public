import { Check, Minus } from "lucide-react";

const COMPARISON_ROWS: Array<{
  feature: string;
  starter: boolean | string;
  growth: boolean | string;
  enterprise: boolean | string;
}> = [
  { feature: "Active Users Limit", starter: "250", growth: "1,000", enterprise: "Unlimited" },
  { feature: "Student & Teacher Attendance", starter: true, growth: true, enterprise: true },
  { feature: "Class Levels & Sections", starter: true, growth: true, enterprise: true },
  { feature: "Fee Structures & Student Ledger", starter: true, growth: true, enterprise: true },
  { feature: "Bank Transfer Approval Queue", starter: false, growth: true, enterprise: true },
  { feature: "Exams, Results & Homework Portal", starter: false, growth: true, enterprise: true },
  { feature: "Role-Based Analytics Dashboards", starter: "Basic", growth: "Full Charts", enterprise: "Full Charts" },
  { feature: "Multi-Campus Super Admin Console", starter: false, growth: false, enterprise: true },
  { feature: "Row-Level Data Isolation", starter: true, growth: true, enterprise: true },
  { feature: "Onboarding & Support", starter: "Email", growth: "Priority Email", enterprise: "Dedicated" },
];

function CellValue({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-success-surface text-success">
        <Check className="h-3.5 w-3.5" aria-label="Included" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Minus className="h-3.5 w-3.5" aria-label="Not included" />
      </span>
    );
  }
  return <span className="text-xs font-semibold text-foreground">{value}</span>;
}

export function PricingComparisonTable() {
  return (
    <section className="px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Compare Plans
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Every feature, side by side
          </h2>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-card shadow-card">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-6 py-4">Capability</th>
                <th className="px-4 py-4 text-center">Starter</th>
                <th className="bg-accent/60 px-4 py-4 text-center text-accent-foreground">
                  Growth
                </th>
                <th className="px-4 py-4 text-center">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="transition-colors hover:bg-muted/30">
                  <td className="px-6 py-4 font-medium text-foreground">
                    {row.feature}
                  </td>
                  <td className="px-4 py-4 text-center">
                    <CellValue value={row.starter} />
                  </td>
                  <td className="bg-accent/25 px-4 py-4 text-center">
                    <CellValue value={row.growth} />
                  </td>
                  <td className="px-4 py-4 text-center">
                    <CellValue value={row.enterprise} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}