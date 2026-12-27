import type { Metadata } from "next";
import { ContactHero } from "@/app/components/contact/ContactHero";
import { ContactForm } from "@/app/components/contact/ContactForm";
import { ContactInfoCards } from "@/app/components/contact/ContactInfoCards";
import { ContactFaq } from "@/app/components/contact/ContactFaq";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the EduNexus team for sales inquiries, onboarding help, or technical support.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <ContactHero />

      <section className="bg-muted/40 px-6 py-14 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 xl:col-span-8">
            <ContactForm />
          </div>
          <div className="lg:col-span-5 xl:col-span-4">
            <ContactInfoCards />
          </div>
        </div>
      </section>

      <ContactFaq />
    </div>
  );
}