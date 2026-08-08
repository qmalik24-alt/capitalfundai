const offerings = [
  "Merchant Cash Advances",
  "Working Capital financing",
  "Equipment financing",
  "Traditional financing",
  "Business Lines of Credit",
];

export default function About() {
  return (
    <section id="about" className="border-b border-line/80 bg-transparent">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="rounded-[2rem] border border-line bg-white/80 p-8 shadow-[0_12px_35px_rgba(16,25,43,0.06)] sm:p-10">
          <p className="font-data text-xs font-semibold uppercase tracking-[0.2em] text-orange">
            How we&apos;re different
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Built by an underwriting model that actually reads your business.
          </h2>
          <div className="mt-6 space-y-5 text-sm leading-8 text-ink-soft">
            <p>
              Growing a business from nothing to something is one of the
              hardest things a person can do. It takes commitment — and
              money. That&apos;s where CapitalfundAI comes in.
            </p>
            <p>
              Instead of scoring applicants on credit history alone, our
              model reads cash flow, receivables, and dozens of other signals
              pulled directly from how your business actually runs. A human
              specialist reviews every score before an offer goes out — the
              algorithm proposes, a person decides.
            </p>
            <p>
              Funding amounts range from $5,000 to $2,000,000. Tell us what
              you&apos;re building and a specialist will match you to the
              right product.
            </p>
          </div>
        </div>

        <div className="rounded-[2rem] border border-line bg-gradient-to-br from-paper to-paper-dim p-8 shadow-[0_12px_35px_rgba(16,25,43,0.06)] sm:p-10">
          <h3 className="font-data text-xs uppercase tracking-[0.2em] text-ink-soft">
            What we fund
          </h3>
          <ul className="mt-5 flex flex-col divide-y divide-line">
            {offerings.map((offering) => (
              <li key={offering} className="py-3 font-display text-lg text-ink">
                {offering}
              </li>
            ))}
          </ul>
          <p className="font-data mt-6 text-sm text-ink-soft">
            $5,000 — $2,000,000 funding range
          </p>
        </div>
      </div>
    </section>
  );
}
