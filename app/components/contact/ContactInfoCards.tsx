import Link from "next/link";
import {
  Mail,
  Clock,
  Headphones,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/app/config/site";

interface InfoItem {
  title: string;
  description: string;
  detail: string;
  href?: string;
  icon: LucideIcon;
  toneClass: string;
}

const CONTACT_ITEMS: InfoItem[] = [
  {
    title: "Sales & Support Email",
    description: "Reach out directly for school onboarding or general inquiries.",
    detail: siteConfig.contactEmail,
    href: `mailto:${siteConfig.contactEmail}`,
    icon: Mail,
    toneClass: "border-primary/20 bg-accent text-accent-foreground",
  },
  {
    title: "Support Hours",
    description: "We respond to emails and demo requests during business hours.",
    detail: "Mon – Sat, 9:00 AM – 6:00 PM (PKT)",
    icon: Clock,
    toneClass: "border-info/20 bg-info-surface text-info",
  },
  {
    title: "Campus Onboarding",
    description: "Need help importing classes, sections, or fee structures?",
    detail: "Guided setup included",
    icon: Headphones,
    toneClass: "border-success/20 bg-success-surface text-success",
  },
];

export function ContactInfoCards() {
  return (
    <aside className="space-y-5">
      <div className="space-y-4">
        {CONTACT_ITEMS.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-border bg-card p-6 shadow-card transition-colors hover:border-primary/35"
          >
            <div className="flex items-start gap-4">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${item.toneClass}`}
              >
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-card-foreground">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-2 inline-block break-all text-xs font-semibold text-primary hover:underline"
                  >
                    {item.detail}
                  </a>
                ) : (
                  <p className="mt-2 text-xs font-semibold text-foreground">
                    {item.detail}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Shortcut to Demo */}
      <div className="rounded-2xl border border-primary/20 bg-accent p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent-foreground">
          Looking for a walkthrough?
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          If you want a staging campus calibrated to your classes and fee rules,
          request a custom demo instead.
        </p>
        <Link
          href="/request-demo"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
        >
          <span>Go to Request Demo</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}