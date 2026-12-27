import type { ReactNode } from 'react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHeader({ kicker, title, description, children }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden border-b border-line bg-base-panel">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-cyan-tech/20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full border border-gold/20"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="label-tech flex items-center gap-2">
          <span className="inline-block h-2 w-2 animate-pulse-dot bg-cyan-tech" aria-hidden />
          {kicker}
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            {description}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </div>
  );
}
