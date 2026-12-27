const STEPS = [
  {
    step: "01",
    title: "Request a campus walkthrough",
    description:
      "Tell us your student count, class levels, and current workflow so we can calibrate your staging school account.",
  },
  {
    step: "02",
    title: "Configure classes, fees & roles",
    description:
      "Add class levels, sections, fee structures, and assign teachers and students to their dedicated portals.",
  },
  {
    step: "03",
    title: "Go live with real-time reporting",
    description:
      "Start marking daily attendance, verifying bank transfer receipts, and tracking progress across every dashboard.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="border-t border-border/60 bg-muted/40 px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Simple Onboarding
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            From demo to live campus in three steps
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-border bg-card p-7 shadow-card"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-sm font-extrabold tabular-nums text-accent-foreground">
                {item.step}
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-foreground">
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