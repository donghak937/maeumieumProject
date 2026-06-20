import type { ReactNode } from "react";

import type { RiskLevel } from "@/lib/mock-data";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs font-bold tracking-[0.16em] text-teal-700 uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-3xl text-base leading-7 text-slate-600">{description}</p>
        )}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}>
      {children}
    </section>
  );
}

export function RiskBadge({ level }: { level: RiskLevel }) {
  const styles: Record<RiskLevel, string> = {
    SAFE: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    CAUTION: "bg-amber-50 text-amber-700 ring-amber-600/20",
    DANGER: "bg-rose-50 text-rose-700 ring-rose-600/20",
  };
  const labels: Record<RiskLevel, string> = {
    SAFE: "안전",
    CAUTION: "주의",
    DANGER: "위험",
  };

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-extrabold ring-1 ring-inset ${styles[level]}`}>
      {labels[level]}
    </span>
  );
}

export function StatusBadge({ children, tone = "slate" }: { children: ReactNode; tone?: "slate" | "teal" | "amber" | "rose" }) {
  const styles = {
    slate: "bg-slate-100 text-slate-700",
    teal: "bg-teal-50 text-teal-700",
    amber: "bg-amber-50 text-amber-700",
    rose: "bg-rose-50 text-rose-700",
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${styles[tone]}`}>{children}</span>;
}

export function StatCard({ label, value, hint, tone = "teal" }: { label: string; value: string; hint: string; tone?: "teal" | "amber" | "rose" | "blue" }) {
  const dots = {
    teal: "bg-teal-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
    blue: "bg-blue-500",
  };
  return (
    <Panel className="p-5">
      <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
        <span className={`h-2.5 w-2.5 rounded-full ${dots[tone]}`} />
        {label}
      </div>
      <p className="mt-4 text-3xl font-black tracking-tight text-slate-950">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{hint}</p>
    </Panel>
  );
}

export const buttonPrimary =
  "inline-flex min-h-10 items-center justify-center rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2";

export const buttonSecondary =
  "inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2";

