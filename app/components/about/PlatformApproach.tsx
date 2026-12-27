import { CheckCircle2 } from "lucide-react";

const PILLARS = [
  {
    title: "Practical Fee Workflows",
    description:
      "Support real-world school billing with class-level fee rules, balance tracking, and bank transfer receipt verification.",
  },
  {
    title: "Timezone-Accurate Attendance",
    description:
      "Keep daily student roll calls and faculty check-in/check-out records consistent across late shifts and month boundaries.",
  },
  {
    title: "Multi-Campus Ready",
    description:
      "Manage a single growing school today and expand smoothly into multiple campuses under one Super Admin console.",
  },
];

export function PlatformApproach() {
  return (
    <section className="border-t border-border/60 bg-muted/40 px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-card sm:p-10 lg:p-12">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Our Approach
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Software tailored to real campus realities
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              We focus on solving the operational bottlenecks schools deal with
              every morning instead of chasing unnecessary complexity.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-border bg-muted/30 p-5"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}