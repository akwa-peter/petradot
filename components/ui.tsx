import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto max-w-[1200px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  className = "text-accent",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <p
      className={`m-0 text-[13px] font-semibold uppercase tracking-[0.08em] ${className}`}
    >
      {children}
    </p>
  );
}

export function SectionTitle({
  as: Tag = "h2",
  className = "",
  children,
}: {
  as?: "h1" | "h2";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      className={`m-0 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[44px] ${className}`}
    >
      {children}
    </Tag>
  );
}

export function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-6 py-3.5 font-semibold transition-colors";

export const buttonStyles = {
  primary: `${buttonBase} bg-accent text-white hover:bg-accent-hover`,
  ink: `${buttonBase} bg-ink text-white hover:bg-ink-80`,
  secondary: `${buttonBase} border border-ink text-ink hover:bg-stone`,
  onInk: `${buttonBase} border border-white text-white hover:bg-white hover:text-ink`,
};

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof buttonStyles }) {
  return <Link className={`${buttonStyles[variant]} ${className}`} {...props} />;
}

export function SpecList({
  specs,
  className = "",
}: {
  specs: { k: string; v: string }[];
  className?: string;
}) {
  return (
    <dl className={`m-0 flex flex-col text-sm tnum ${className}`}>
      {specs.map((s) => (
        <div
          key={s.k}
          className="flex justify-between gap-4 border-t border-line-soft py-2 last:border-b"
        >
          <dt className="shrink-0 text-ink-60">{s.k}</dt>
          <dd className="m-0 text-right font-medium">{s.v}</dd>
        </div>
      ))}
    </dl>
  );
}

export const inputStyles =
  "h-12 w-full rounded-md border border-line-strong bg-white px-3.5 text-base font-normal text-ink focus:border-focus focus:outline-none focus:ring-2 focus:ring-focus/20";

export const labelStyles = "flex flex-col gap-1.5 text-sm font-semibold";
