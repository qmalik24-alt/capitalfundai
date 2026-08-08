"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { contact, industries, programs } from "@/lib/content";

const WEB3FORMS_ACCESS_KEY = "d8a20eb5-ca2d-4279-a72b-8bd38d50fcb4";

const timeInBusinessOptions = [
  "Less than 1 year",
  "1 – 2 years",
  "2 – 5 years",
  "5+ years",
];

const monthlyRevenueOptions = [
  "Under $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000+",
];

const fundingAmountOptions = [
  "$5,000 – $25,000",
  "$25,000 – $100,000",
  "$100,000 – $500,000",
  "$500,000 – $1,000,000",
  "$1,000,000+",
];

const programOptions = [...programs.map((p) => p.name), "Not sure — help me choose"];
const industryOptions = [...industries.map((i) => i.name), "Other"];

type Status = "idle" | "submitting" | "success" | "error";

export default function ApplyForm() {
  const [status, setStatus] = useState<Status>("idle");
  const searchParams = useSearchParams();
  const preselectedProgram = searchParams.get("program");
  const initialProgram = programOptions.includes(preselectedProgram ?? "")
    ? (preselectedProgram as string)
    : "";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "New funding application — CapitalfundAI");
    formData.append("from_name", "CapitalfundAI Apply Form");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (result.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[2rem] border border-line bg-white/80 p-10 text-center shadow-[0_12px_35px_rgba(16,25,43,0.06)]">
        <p className="font-data text-xs font-semibold uppercase tracking-[0.2em] text-orange">
          Application received
        </p>
        <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
          Thanks — a specialist will be in touch shortly.
        </h2>
        <p className="mt-4 text-sm leading-7 text-ink-soft">
          We typically respond within 24 hours. If it&apos;s urgent, call us at{" "}
          <a
            href={`tel:${contact.phoneHref}`}
            className="font-data text-ink underline underline-offset-2"
          >
            {contact.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-line bg-white/80 p-6 shadow-[0_12px_35px_rgba(16,25,43,0.06)] sm:p-10"
    >
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Full name" name="name" type="text" required />
        <Field label="Business name" name="business_name" type="text" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" required />
        <SelectField label="Industry" name="industry" required options={industryOptions} />
        <SelectField
          label="Time in business"
          name="time_in_business"
          required
          options={timeInBusinessOptions}
        />
        <SelectField
          label="Average monthly revenue"
          name="monthly_revenue"
          required
          options={monthlyRevenueOptions}
        />
        <SelectField
          label="Funding amount requested"
          name="funding_amount"
          required
          options={fundingAmountOptions}
        />
      </div>

      <div className="mt-6">
        <SelectField
          label="Program you're interested in"
          name="program"
          required
          options={programOptions}
          defaultValue={initialProgram}
        />
      </div>

      <div className="mt-6">
        <label
          htmlFor="message"
          className="font-data text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft"
        >
          Anything else we should know?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Optional — tell us what you're building or what prompted this application."
          className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 outline-none transition-colors focus:border-orange"
        />
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm text-red-600">
          Something went wrong sending your application. Please try again, or call us at{" "}
          <a href={`tel:${contact.phoneHref}`} className="underline">
            {contact.phoneDisplay}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-orange bg-orange px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-deep hover:border-orange-deep disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Submitting…" : "Submit Application"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="font-data text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-orange"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  required,
  options,
  defaultValue = "",
}: {
  label: string;
  name: string;
  required?: boolean;
  options: string[];
  defaultValue?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="font-data text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft"
      >
        {label}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        defaultValue={defaultValue}
        className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-orange"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
