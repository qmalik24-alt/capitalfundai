import type { JSX } from "react";

type IconProps = { className?: string };

const base = "shrink-0";

export function EquipmentIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${base} ${className}`} aria-hidden="true">
      <path
        d="M4 17V9l6-4 6 4v8M2 17h20M8 17v-4h4v4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TraditionalIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${base} ${className}`} aria-hidden="true">
      <path
        d="M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LineOfCreditIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${base} ${className}`} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 12h8M12 8v8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CashAdvanceIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${base} ${className}`} aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M3 10h18M7 14h3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WorkingCapitalIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${base} ${className}`} aria-hidden="true">
      <path
        d="M12 3v18M6 8c0-2 2-3 6-3s6 1 6 3-2 2.5-6 3.5S6 15 6 17s2 3 6 3 6-1 6-3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckMark({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={`${base} ${className}`} aria-hidden="true">
      <path
        d="M3 8.5l3 3 7-7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRight({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={`${base} ${className}`} aria-hidden="true">
      <path
        d="M2 8h11M8.5 3.5L13 8l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const programIcons: Record<string, (props: IconProps) => JSX.Element> = {
  "equipment-financing": EquipmentIcon,
  "traditional-financing": TraditionalIcon,
  "line-of-credit": LineOfCreditIcon,
  "merchant-cash-advance": CashAdvanceIcon,
  "working-capital": WorkingCapitalIcon,
};
