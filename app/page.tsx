import type { Metadata } from "next";
import { siteConfig } from "@/app/config/site";
import { HeroSection } from "@/app/components/home/HeroSection";
import { BentoFeaturesSection } from "@/app/components/home/BentoFeaturesSection";
import { RolePreviewSection } from "@/app/components/home/RolePreviewSection";
import { HowItWorksSection } from "@/app/components/home/HowItWorksSection";
import { FaqSection } from "@/app/components/home/FaqSection";
import { CtaSection } from "@/app/components/home/CtaSection";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Modern School Management System`,
  description:
    "Manage admissions, attendance, fee collection, exams, and role-based portals in one cloud platform built for growing schools.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      <HeroSection />
      <BentoFeaturesSection />
      <RolePreviewSection />
      <HowItWorksSection />
      <FaqSection />
      <CtaSection />
    </div>
  );
}