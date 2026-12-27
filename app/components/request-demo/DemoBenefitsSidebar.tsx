import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building2,
  Mail,
} from "lucide-react";
import { siteConfig } from "@/app/config/site";

const DEMO_HIGHLIGHTS = [
  {
    title: "Calibrated Staging Campus",
    description:
      "We pre-configure sample class levels, sections, and fee structures tailored to your school size.",
    icon: Building2,
  },
  {
    title: "Live Role Walkthrough",
    description:
      "See the Admin, Teacher, and Student dashboards side by side—including attendance trends and bank transfer approvals.",
    icon: CheckCircle2,
  },
  {
    title: "Fast Follow-Up",
    description:
      "Our onboarding team reviews requests within one business day to schedule your session.",
    icon: Clock,
  },
];

export function DemoBenefitsSidebar() {
  return (
    <aside className="space-y-6">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-7">
        <h2 className="text-lg font-bold tracking-tight text-card-foreground">
          What happens next
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          No generic slide decks—we walk through the actual cloud portal built
          around your daily operations.
        </p>

        <div className="mt-6 space-y-5">
          {DEMO_HIGHLIGHTS.map((item) => (
            <div key={item.title} className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-accent text-accent-foreground">
                <item.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-muted/40 p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-success/20 bg-success-surface text-success">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="text-xs leading-relaxed text-muted-foreground">
            <p className="font-semibold text-foreground">
              Your details stay private
            </p>
            <p className="mt-1">
              We only use this information to prepare your demo environment and
              follow up regarding onboarding.
            </p>
          </div>
        </div>

        <div className="mt-5 border-t border-border pt-4">
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prefer email? {siteConfig.contactEmail}</span>
          </a>
        </div>
      </div>
    </aside>
  );
}