import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyForm from "@/components/ApplyForm";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Apply Now — CapitalfundAI",
  description:
    "Apply for business funding with CapitalfundAI. Get a decision in as little as 24 hours.",
};

export default function ApplyPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-line/80 bg-transparent">
          <div className="mx-auto max-w-3xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
            <p className="font-data text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Apply for funding
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Tell us about your business.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft">
              Takes about 5 minutes. A specialist reviews every application
              and reaches out within 24 hours — no obligation, no hard credit
              pull.
            </p>

            <div className="mt-12">
              <Suspense fallback={null}>
                <ApplyForm />
              </Suspense>
            </div>

            <p className="mt-8 text-center text-sm text-ink-soft sm:text-left">
              Prefer to talk it through first? Call{" "}
              <a
                href={`tel:${contact.phoneHref}`}
                className="font-data text-ink underline underline-offset-2"
              >
                {contact.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
