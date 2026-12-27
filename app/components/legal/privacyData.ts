import { siteConfig } from "@/app/config/site";
import type { LegalSectionItem } from "./types";

export const PRIVACY_LAST_UPDATED = "December 27, 2026";

export const PRIVACY_SECTIONS: LegalSectionItem[] = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      `${siteConfig.legalName} ("EduNexus", "we", "our") provides a cloud-based school management platform used by educational institutions to manage admissions, attendance, fees, exams, and role-based portals. This Privacy Policy explains how we collect, use, store, and protect information across our public marketing website (${siteConfig.url}) and our school application portal (${siteConfig.appUrl}).`,
    ],
  },
  {
    id: "information-collected",
    title: "Information We Collect",
    subsections: [
      {
        heading: "Public Website & Inquiries",
        body: "When you request a demo or contact our team, we collect the details you provide such as your name, school name, work email address, phone number, estimated enrollment, and workflow notes.",
      },
      {
        heading: "School Portal Accounts & Operational Data",
        body: "For onboarded schools, authorized administrators, teachers, and students may enter names, contact details, class and section assignments, attendance records, exam results, homework submissions, fee structures, and payment records.",
      },
      {
        heading: "Uploaded Files & Payment Receipts",
        body: "Users may upload profile avatars, homework attachments, and bank transfer receipts required to verify school fee payments.",
      },
    ],
  },
  {
    id: "how-we-use",
    title: "How We Use Information",
    bullets: [
      "Provide, maintain, and operate role-based dashboards for Super Admins, Admins, Teachers, and Students.",
      "Schedule demos, provision staging campuses, and respond to sales or support inquiries.",
      "Verify fee payment receipts and track school subscription billing status.",
      "Protect the security and integrity of tenant school accounts and prevent unauthorized access.",
      "Improve platform performance, reliability, and usability based on aggregate operational patterns.",
    ],
  },
  {
    id: "data-isolation",
    title: "School Data Isolation & Security",
    paragraphs: [
      "EduNexus is designed around strict multi-tenant isolation. Each school's operational records are protected by database-level Row-Level Security (RLS) policies so users can only access data authorized for their specific school and role.",
      "Sensitive uploads such as bank transfer receipts are stored in private storage buckets and accessed through time-limited signed URLs rather than public links. We also apply industry-standard encryption in transit (HTTPS/TLS) across all web and portal traffic.",
    ],
  },
  {
    id: "data-sharing",
    title: "Data Sharing & Processors",
    paragraphs: [
      "We do not sell student, parent, teacher, or school data to third parties or advertisers. We only share data with trusted infrastructure providers needed to run EduNexus (such as cloud hosting, relational database/storage infrastructure, and payment processing providers for school subscriptions), or when required by applicable law.",
    ],
  },
  {
    id: "retention-rights",
    title: "Data Retention & School Control",
    paragraphs: [
      "Educational institutions remain the controllers of their student and staff records. We retain school operational data for as long as the school maintains an active account or as required to fulfill contractual and legal obligations.",
      "School administrators may request updates, exports, or deletion of institutional records by contacting us. Students and parents seeking changes to academic or fee records should contact their school administration directly.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies & Session Storage",
    paragraphs: [
      "Our portal uses essential authentication cookies and local browser storage strictly to maintain logged-in sessions and user preferences. We do not deploy invasive third-party advertising trackers on the authenticated school portal.",
    ],
  },
  {
    id: "changes",
    title: "Updates to This Policy",
    paragraphs: [
      "We may update this Privacy Policy periodically to reflect new platform capabilities or legal requirements. When we make changes, we will update the 'Last updated' date at the top of this page.",
    ],
  },
  {
    id: "contact",
    title: "Contact Us",
    paragraphs: [
      `If you have questions about this Privacy Policy or how your school's data is handled, please contact us at ${siteConfig.contactEmail}.`,
    ],
  },
];