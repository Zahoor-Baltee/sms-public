export const siteConfig = {
  name: "EduNexus",
  legalName: "EduNexus Solutions",
  description:
    "Manage student admissions, daily attendance, fee collection, exams, and faculty portals in one unified cloud platform for modern schools.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "https://app.yourdomain.com",
  loginUrl: `${process.env.NEXT_PUBLIC_APP_URL || "https://app.yourdomain.com"}/login`,
  contactEmail: "support@yourdomain.com",
  navLinks: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;