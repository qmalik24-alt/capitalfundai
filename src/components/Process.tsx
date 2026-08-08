import { processSteps } from "@/lib/content";

export default function Process() {
  return (
    <section id="process" className="bg-paper-dim/70">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <p className="font-data text-xs font-semibold uppercase tracking-[0.2em] text-orange">
          How it works
        </p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-bold text-ink sm:text-4xl">
          A three-step application, start to funded.
        </h2>

        <ol className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {processSteps.map((step) => (
            <li key={step.index} className="rounded-[1.5rem] border border-line bg-white/80 p-7 shadow-[0_10px_30px_rgba(16,25,43,0.06)]">
              <span className="font-data text-sm font-semibold text-orange">{step.index}</span>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-ink-soft">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
