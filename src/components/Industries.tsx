import { industries } from "@/lib/content";

export default function Industries() {
  return (
    <section id="industries" className="bg-paper-dim/70">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-data text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Industries served
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              We fund {industries.length}+ kinds of businesses
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-ink-soft">
            Don&apos;t see yours listed below? Our specialists underwrite
            outside these categories every week — ask us.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <li
              key={industry.name}
              className="rounded-[1.5rem] border border-line bg-white/80 p-6 shadow-[0_10px_30px_rgba(16,25,43,0.05)]"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {industry.name}
              </h3>
              <p className="mt-1.5 text-sm leading-7 text-ink-soft">{industry.blurb}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
