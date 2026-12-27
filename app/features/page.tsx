import type { Metadata } from "next";
import { FeaturesHero } from "@/app/components/features/FeaturesHero";
import { CoreModulesGrid } from "@/app/components/features/CoreModulesGrid";
import { PlatformCapabilities } from "@/app/components/features/PlatformCapabilities";
import { WorkflowIntegration } from "@/app/components/features/WorkflowIntegration";
import { FeaturesCta } from "@/app/components/features/FeaturesCta";

export const metadata: Metadata = {
  title: "Features Overview",
  description:
    "Explore EduNexus modules for attendance, automated fee tracking, exams, homework, timetables, and multi-role school dashboards.",
  alternates: {
    canonical: "/features",
  },
};

export default function FeaturesPage() {
  return (
    <div className="bg-background text-foreground">
      <FeaturesHero />
      <CoreModulesGrid />
      <PlatformCapabilities />
      <WorkflowIntegration />
      <FeaturesCta />
    </div>
  );
}