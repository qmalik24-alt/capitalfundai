import { testimonials, clientWordmarks } from "@/lib/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="border-b border-line/80 bg-transparent">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <p className="font-data text-xs font-semibold uppercase tracking-[0.2em] text-orange">
          Client feedback
        </p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-bold text-ink sm:text-4xl">
          Real businesses. Real funding decisions.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="rounded-[1.5rem] border border-line bg-white/80 p-8 shadow-[0_12px_35px_rgba(16,25,43,0.06)]">
              <blockquote className="font-display text-lg leading-snug text-ink">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-medium text-ink">{testimonial.name}</span>
                <span className="text-ink-soft"> — {testimonial.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16 rounded-[2rem] border border-line bg-white/70 p-8 sm:p-10">
          <p className="font-data text-xs uppercase tracking-[0.2em] text-ink-soft">
            Some businesses we&apos;ve proudly funded
          </p>
          <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
            {clientWordmarks.map((name) => (
              <span
                key={name}
                className="font-display text-lg text-ink-soft/70 transition-colors hover:text-ink"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
