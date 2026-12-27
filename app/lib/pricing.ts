export interface SubscriptionPlan {
  id: string;
  name: string;
  max_users: number | null;
  price_monthly: number;
  period: string;
  features: string[];
  popular: boolean;
}

const FALLBACK_PLANS: SubscriptionPlan[] = [
  {
    id: "starter",
    name: "Starter",
    max_users: 250,
    price_monthly: 4999,
    period: "month",
    popular: false,
    features: [
      "Up to 250 active users",
      "Student & teacher attendance",
      "Class levels & sections",
      "Basic fee structures & receipts",
      "Student & Teacher portals",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    max_users: 1000,
    price_monthly: 9999,
    period: "month",
    popular: true,
    features: [
      "Up to 1,000 active users",
      "Everything in Starter",
      "Bank transfer approval queue",
      "Exams, grades & homework portal",
      "Role-based analytics dashboards",
      "Priority email support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    max_users: null,
    price_monthly: 19999,
    period: "month",
    popular: false,
    features: [
      "Unlimited active users",
      "Everything in Growth",
      "Multi-campus Super Admin view",
      "Dedicated onboarding & setup",
      "Custom fee rule calibration",
      "Priority phone & WhatsApp support",
    ],
  },
];

function normalizeFeatures(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item)).filter(Boolean);
  }
  return [];
}

export async function getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return FALLBACK_PLANS;
  }

  try {
    const res = await fetch(
      `${supabaseUrl}/rest/v1/subscription_plans?select=id,name,max_users,price_monthly,period,features,popular&order=price_monthly.asc`,
      {
        headers: {
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return FALLBACK_PLANS;

    const rows = (await res.json()) as Array<{
      id: string;
      name: string;
      max_users: number | null;
      price_monthly: number | string;
      period: string;
      features: unknown;
      popular: boolean | null;
    }>;

    if (!Array.isArray(rows) || rows.length === 0) {
      return FALLBACK_PLANS;
    }

    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      max_users: row.max_users ?? null,
      price_monthly: Number(row.price_monthly || 0),
      period: row.period || "month",
      features: normalizeFeatures(row.features),
      popular: Boolean(row.popular),
    }));
  } catch {
    return FALLBACK_PLANS;
  }
}