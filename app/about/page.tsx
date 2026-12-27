import type { Metadata } from "next";
import { AboutHero } from "@/app/components/about/AboutHero";
import { MissionSection } from "@/app/components/about/MissionSection";
import { ValuesGrid } from "@/app/components/about/ValuesGrid";
import { PlatformApproach } from "@/app/components/about/PlatformApproach";
import { AboutCta } from "@/app/components/about/AboutCta";

export const metadata: Metadata = {
  title: "About EduNexus",
  description:
    "Learn how EduNexus helps schools replace paperwork with reliable, modern cloud management tools for admins, teachers, and students.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <AboutHero />
      <MissionSection />
      <ValuesGrid />
      <PlatformApproach />
      <AboutCta />
    </div>
  );
}