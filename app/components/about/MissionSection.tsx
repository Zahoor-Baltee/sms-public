const FOCUS_STATS = [
  { label: "Dedicated Role Portals", value: "4" },
  { label: "Core Campus Modules", value: "6+" },
  { label: "Data Architecture", value: "Isolated" },
  { label: "Access Anywhere", value: "Web" },
];

export function MissionSection() {
  return (
    <section className="bg-muted/40 px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Our Mission
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Built around how schools actually operate every day
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Most schools still juggle paper attendance registers, disconnected
            fee spreadsheets, and manual bank transfer checks across WhatsApp
            threads. That slows down principals, frustrates teachers, and leaves
            students without clear visibility into their own progress.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            We built EduNexus to unify those everyday workflows into a single
            role-based platform—fast enough for daily roll calls, structured
            enough for monthly fee audits, and simple enough that teams can use
            it without heavy training.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          {FOCUS_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <p className="text-2xl font-extrabold tabular-nums tracking-tight text-foreground sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}