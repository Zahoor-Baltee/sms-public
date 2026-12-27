import type { Metadata } from "next";
import { getSubscriptionPlans } from "@/app/lib/pricing";
import { PricingHero } from "@/app/components/pricing/PricingHero";
import { PricingPlans } from "@/app/components/pricing/PricingPlans";
import { PricingComparisonTable } from "@/app/components/pricing/PricingComparisonTable";
import { PricingFaq } from "@/app/components/pricing/PricingFaq";
import { PricingCta } from "@/app/components/pricing/PricingCta";


export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "Transparent monthly and annual pricing for EduNexus school management software. Start with a free trial and scale as your campus grows.",
  alternates: {
    canonical: "/pricing",
  },
};

export default async function PricingPage() {
  const plans = await getSubscriptionPlans();

  return (
    <div className="bg-background text-foreground">
      <PricingHero />
      <PricingPlans plans={plans} />
      <PricingComparisonTable />
      <PricingFaq />
      <PricingCta />
    </div>
  );
}