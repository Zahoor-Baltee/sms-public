import { CheckCircle2, Sparkles } from "lucide-react";

export function PricingHero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-background px-6 pb-14 pt-16 lg:px-8 lg:pb-16 lg:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-accent/60 blur-3xl"
      />

      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3.5 py-1 text-accent-foreground">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider">
            Transparent Pricing
          </span>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:leading-[1.08]">
          Simple plans that scale with{" "}
          <span className="text-primary">your campus</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Start with a free staging trial, configure your classes and fee rules,
          and upgrade smoothly as your enrollment grows.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />
            No setup fees
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />
            Online & offline bank transfer billing
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />
            Cancel or switch anytime
          </span>
        </div>
      </div>
    </section>
  );
}