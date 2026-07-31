import { whyUs } from "@/lib/content";
import { CheckMark } from "./icons";

export default function WhyUs() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#14213d] via-ink to-[#0f172a] p-8 sm:p-10">
          <p className="font-data text-xs uppercase tracking-[0.2em] text-brass">
            Why CapitalfundAI
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Hassle-free funding, on terms built around your business.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-8 text-paper/70">
            We built CapitalfundAI to fix what makes small business lending
            slow: paperwork, opaque scoring, and weeks of waiting. Our model
            reads your business&apos;s real performance — not just a credit
            score.
          </p>
          <a
            href="#apply"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-brass bg-brass px-6 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-transparent hover:text-brass"
          >
            Get Pre-Qualified
          </a>
        </div>

        <ul className="flex flex-col gap-3 rounded-[2rem] border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
          {whyUs.map((point) => (
            <li key={point} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-5">
              <CheckMark className="mt-1 h-4 w-4 shrink-0 text-brass" />
              <span className="text-sm leading-7 text-paper/90">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
