import { Mail } from "lucide-react";

export function ContactHero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-background px-6 pb-12 pt-16 lg:px-8 lg:pb-14 lg:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-accent/60 blur-3xl"
      />

      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3.5 py-1 text-accent-foreground">
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider">
            Get in Touch
          </span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:leading-[1.08]">
          Contact the{" "}
          <span className="text-primary">EduNexus team</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Have a question about pricing, onboarding your campus, or technical
          support? Send us a message and we&apos;ll get back to you within one
          business day.
        </p>
      </div>
    </section>
  );
}