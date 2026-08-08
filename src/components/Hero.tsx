import Link from "next/link";
import { stats } from "@/lib/content";
import { ArrowRight } from "./icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line/80 bg-transparent">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <p className="font-data text-xs font-semibold uppercase tracking-[0.2em] text-orange">
          Business funding, underwritten by data
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-6xl">
          Capital for your business, decided in hours, not weeks.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft">
          CapitalfundAI pairs an underwriting model that reads your business
          the way a lender should with specialists who&apos;ve actually run
          one. Apply in minutes. Get a decision in 24 hours.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link
            href="/apply"
            className="group inline-flex items-center gap-2 rounded-full border border-orange bg-orange px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-deep hover:border-orange-deep"
          >
            Get Pre-Qualified
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#process"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-6 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink"
          >
            See how it works
          </a>
        </div>

        <div className="mt-12 rounded-[2rem] border border-line/80 bg-gradient-to-br from-ink via-[#14213d] to-[#15324f] p-8 text-paper shadow-[0_20px_80px_rgba(16,25,43,0.16)] sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="font-data text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                Why teams choose us
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl">
                A faster path from application to decision — with a specialist in the loop.
              </h2>
              <p className="mt-4 text-sm leading-7 text-paper/70">
                We combine underwriting intelligence with real operator experience so you get a clear offer, not a generic score.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[360px]">
              {[
                ["24 hrs", "Average decision time"],
                ["No bias", "Credit score alone is not the whole story"],
                ["Human review", "Every offer is checked by a specialist"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="font-data text-lg font-bold text-paper">{value}</p>
                  <p className="mt-1 text-xs leading-5 text-paper/70">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line/80 bg-white/60 backdrop-blur-sm">
        <dl className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-6 py-6 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-[1.25rem] border border-line bg-white/80 px-6 py-8 shadow-sm">
              <dt className="font-data text-3xl font-bold text-orange sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-2 max-w-xs text-sm text-ink-soft">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
