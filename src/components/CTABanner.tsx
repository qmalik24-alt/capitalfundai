import Link from "next/link";
import { contact } from "@/lib/content";

export default function CTABanner() {
  return (
    <section id="apply" className="bg-gradient-to-r from-orange to-[#ff8a4c]">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-20">
        <div>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Ready to get capital for your business?
          </h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/85">
            Apply now to start the simple, fast application process — or
            call a specialist at{" "}
            <a href={`tel:${contact.phoneHref}`} className="font-data underline underline-offset-2">
              {contact.phoneDisplay}
            </a>
            . If you have questions, email{" "}
            <a href={`mailto:${contact.email}`} className="underline underline-offset-2">
              {contact.email}
            </a>
            .
          </p>
        </div>
        <Link
          href="/apply"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ink bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-ink hover:border-white"
        >
          Apply Now
        </Link>
      </div>
    </section>
  );
}
