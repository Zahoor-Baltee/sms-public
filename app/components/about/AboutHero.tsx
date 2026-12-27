import { Sparkles } from "lucide-react";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-background px-6 pb-16 pt-16 lg:px-8 lg:pb-20 lg:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-accent/60 blur-3xl"
      />

      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3.5 py-1 text-accent-foreground">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider">
            About EduNexus
          </span>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
          Replacing school paperwork with{" "}
          <span className="text-primary">clarity and control</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          EduNexus is a cloud school management platform built to help
          administrators, teachers, and students run daily operations from one
          fast, reliable system.
        </p>
      </div>
    </section>
  );
}