import { Suspense } from "react";
import type { Metadata } from "next";
import { RequestDemoHero } from "@/app/components/request-demo/RequestDemoHero";
import { DemoBenefitsSidebar } from "@/app/components/request-demo/DemoBenefitsSidebar";
import { DemoRequestForm } from "@/app/components/request-demo/DemoRequestForm";

export const metadata: Metadata = {
  title: "Request a Custom Demo",
  description:
    "Schedule a personalized EduNexus walkthrough calibrated to your school size, classes, and workflow needs.",
  alternates: {
    canonical: "/request-demo",
  },
};

function FormFallback() {
  return (
    <div className="h-[520px] animate-pulse rounded-2xl border border-border bg-card p-8 shadow-card">
      <div className="h-6 w-48 rounded bg-muted" />
      <div className="mt-2 h-4 w-72 rounded bg-muted" />
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-11 rounded-xl bg-muted" />
        ))}
      </div>
    </div>
  );
}

export default function RequestDemoPage() {
  return (
    <div className="bg-background text-foreground">
      <RequestDemoHero />

      <section className="bg-muted/40 px-6 py-14 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 xl:col-span-8">
            <Suspense fallback={<FormFallback />}>
              <DemoRequestForm />
            </Suspense>
          </div>
          <div className="lg:col-span-5 xl:col-span-4">
            <DemoBenefitsSidebar />
          </div>
        </div>
      </section>
    </div>
  );
}