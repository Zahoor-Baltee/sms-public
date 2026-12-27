"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface DemoFormState {
  fullName: string;
  schoolName: string;
  email: string;
  phone: string;
  studentCount: string;
  planId: string;
  billingCycle: "monthly" | "annual";
  notes: string;
}

const PLAN_OPTIONS = [
  { id: "starter", label: "Starter (up to 250 users)" },
  { id: "growth", label: "Growth (up to 1,000 users)" },
  { id: "enterprise", label: "Enterprise (Unlimited / Multi-campus)" },
];

const STUDENT_COUNT_OPTIONS = [
  "Under 150 students",
  "150 – 500 students",
  "500 – 1,000 students",
  "1,000+ students / Multi-campus",
];

export function DemoRequestForm() {
  const searchParams = useSearchParams();
  const initialPlan = searchParams.get("plan") || "growth";
  const rawBilling = searchParams.get("billing");
  const initialBilling = rawBilling === "annual" ? "annual" : "monthly";

  const [form, setForm] = useState<DemoFormState>({
    fullName: "",
    schoolName: "",
    email: "",
    phone: "",
    studentCount: STUDENT_COUNT_OPTIONS[1],
    planId: PLAN_OPTIONS.some((p) => p.id === initialPlan)
      ? initialPlan
      : "growth",
    billingCycle: initialBilling,
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const updateField = <K extends keyof DemoFormState>(
    key: K,
    value: DemoFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.fullName.trim() || !form.schoolName.trim() || !form.email.trim()) {
      setError("Please fill in your name, school name, and work email.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      // Optional: wire to your Supabase Edge Function or Next.js Route Handler (/api/request-demo)
      const endpoint = process.env.NEXT_PUBLIC_DEMO_ENDPOINT;
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error("Could not submit your request. Please try again.");
        }
      } else {
        // Temporary simulated delay until endpoint / Supabase Edge Function is connected
        await new Promise((resolve) => setTimeout(resolve, 600));
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-success/25 bg-card p-8 text-center shadow-card sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-success/25 bg-success-surface text-success">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
          Demo request received
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-muted-foreground">
          Thanks, <span className="font-semibold text-foreground">{form.fullName}</span>.
          We&apos;ve logged your request for{" "}
          <span className="font-semibold text-foreground">{form.schoolName}</span>{" "}
          ({form.planId} plan, {form.billingCycle}) and will reach out at{" "}
          <span className="font-semibold text-foreground">{form.email}</span>.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/features"
            className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary-hover"
          >
            Explore Features
          </Link>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="cursor-pointer rounded-xl border border-border bg-card px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8"
      noValidate
    >
      <div className="mb-6 border-b border-border/70 pb-5">
        <h2 className="text-xl font-bold tracking-tight text-card-foreground">
          Tell us about your school
        </h2>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
          Fields marked with * are required to set up your demo profile.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 flex items-center gap-2.5 rounded-xl border border-danger/30 bg-danger-surface px-4 py-3 text-sm text-danger"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="e.g., Bilal Ahmed"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/20"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="schoolName"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            School / Institution Name *
          </label>
          <input
            id="schoolName"
            name="schoolName"
            type="text"
            required
            value={form.schoolName}
            onChange={(e) => updateField("schoolName", e.target.value)}
            placeholder="e.g., Horizon Public School"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/20"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Work Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="admin@yourschool.edu"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/20"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+92 300 0000000"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/20"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="studentCount"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Estimated Enrollment
          </label>
          <select
            id="studentCount"
            name="studentCount"
            value={form.studentCount}
            onChange={(e) => updateField("studentCount", e.target.value)}
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
          >
            {STUDENT_COUNT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="planId"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Interested Plan
          </label>
          <select
            id="planId"
            name="planId"
            value={form.planId}
            onChange={(e) => updateField("planId", e.target.value)}
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
          >
            {PLAN_OPTIONS.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Billing Preference */}
      <div className="mt-5 space-y-1.5">
        <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Preferred Billing Cycle
        </span>
        <div className="inline-flex rounded-xl border border-border bg-muted/40 p-1">
          {(["monthly", "annual"] as const).map((cycle) => {
            const active = form.billingCycle === cycle;
            return (
              <button
                key={cycle}
                type="button"
                onClick={() => updateField("billingCycle", cycle)}
                className={`cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground shadow-card"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cycle === "annual" ? "Annual (Save 20%)" : "Monthly"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Notes */}
      <div className="mt-5 space-y-1.5">
        <label
          htmlFor="notes"
          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          Workflow Notes (Optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          value={form.notes}
          onChange={(e) => updateField("notes", e.target.value)}
          placeholder="Tell us about your fee cycle, number of campuses, or anything you'd like to see in the walkthrough."
          className="w-full rounded-xl border border-border bg-background px-3.5 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/20"
        />
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          By submitting, you agree to our{" "}
          <Link href="/privacy" className="font-medium text-primary hover:underline">
            Privacy Policy
          </Link>
          .
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-65"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <span>Request Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}