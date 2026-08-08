import Link from "next/link";
import { programs } from "@/lib/content";
import { programIcons, ArrowRight } from "./icons";

export default function Programs() {
  return (
    <section id="programs" className="bg-transparent">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-data text-xs font-semibold uppercase tracking-[0.2em] text-orange">Programs</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              Five ways to fund what&apos;s next
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-ink-soft">
            Every business needs capital differently. A specialist matches
            you to the product built for your situation — not the other way
            around.
          </p>
        </div>

        <div className="mt-12 grid gap-4">
          {programs.map((program) => {
            const Icon = programIcons[program.slug];
            return (
              <div
                key={program.slug}
                className="group grid grid-cols-1 gap-4 rounded-[1.5rem] border border-line bg-white/80 p-6 shadow-[0_12px_35px_rgba(16,25,43,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-orange/60 hover:shadow-[0_20px_45px_rgba(16,25,43,0.1)] sm:grid-cols-[auto_1fr_auto_auto] sm:items-center sm:gap-8 sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/10">
                  <Icon className="h-6 w-6 text-orange" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {program.name}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-7 text-ink-soft">
                    {program.summary}
                  </p>
                </div>
                <p className="font-data whitespace-nowrap text-sm text-ink-soft">
                  {program.range}
                </p>
                <Link
                  href={`/apply?program=${encodeURIComponent(program.name)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-orange"
                >
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
