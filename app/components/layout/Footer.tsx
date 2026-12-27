import Link from "next/link";
import { School, Mail, Globe, Shield } from "lucide-react";
import { siteConfig } from "@/app/config/site";

export function Footer() {
  // const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 text-foreground">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-inverse text-inverse-foreground">
                <School className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-base font-extrabold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Unified cloud school management software for admissions, attendance,
              fee tracking, exams, and role-based campus portals.
            </p>
            <div className="flex items-center gap-4 text-muted-foreground">
              <a
                href={siteConfig.url}
                aria-label="Website"
                className="transition-colors hover:text-primary"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                aria-label="Email support"
                className="transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4" />
              </a>
              <Link
                href="/privacy"
                aria-label="Privacy Policy"
                className="transition-colors hover:text-primary"
              >
                <Shield className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link href="/features" className="hover:text-primary">Features Overview</Link></li>
              <li><Link href="/features/attendance" className="hover:text-primary">Attendance</Link></li>
              <li><Link href="/features/fee-management" className="hover:text-primary">Fee Management</Link></li>
              <li><Link href="/features/academics" className="hover:text-primary">Exams & Homework</Link></li>
              <li><Link href="/features/portals" className="hover:text-primary">Role Portals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link href="/pricing" className="hover:text-primary">Pricing</Link></li>
              <li><Link href="/request-demo" className="hover:text-primary">Request Demo</Link></li>
              <li><Link href="/about" className="hover:text-primary">About</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground sm:text-left">
          © 2027 {siteConfig.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}