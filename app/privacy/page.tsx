import type { Metadata } from "next";
import { LegalHero } from "@/app/components/legal/LegalHero";
import { LegalDocumentLayout } from "@/app/components/legal/LegalDocumentLayout";
import {
  PRIVACY_LAST_UPDATED,
  PRIVACY_SECTIONS,
} from "@/app/components/legal/privacyData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How EduNexus collects, secures, and protects school, faculty, and student data across our cloud management platform.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="bg-background text-foreground">
      <LegalHero
        badge="Legal & Privacy"
        title="Privacy"
        highlight="Policy"
        description="How EduNexus protects institutional, faculty, and student information across our website and cloud school portal."
        lastUpdated={PRIVACY_LAST_UPDATED}
      />
      <LegalDocumentLayout
        sections={PRIVACY_SECTIONS}
        alternateLink={{ label: "Terms of Service", href: "/terms" }}
      />
    </div>
  );
}