import type { Prediction, RiskLevel } from '@/types';

export const predictionStyles: Record<
  Prediction,
  { label: string; text: string; bg: string; border: string; dot: string }
> = {
  safe: {
    label: 'Safe',
    text: 'text-safe',
    bg: 'bg-safe/10',
    border: 'border-safe/50',
    dot: 'bg-safe',
  },
  suspicious: {
    label: 'Suspicious',
    text: 'text-warn',
    bg: 'bg-warn/10',
    border: 'border-warn/50',
    dot: 'bg-warn',
  },
  phishing: {
    label: 'Phishing',
    text: 'text-threat',
    bg: 'bg-threat/10',
    border: 'border-threat/60',
    dot: 'bg-threat',
  },
};

export const riskStyles: Record<RiskLevel, { label: string; text: string; bars: number }> = {
  low: { label: 'Low risk', text: 'text-safe', bars: 1 },
  medium: { label: 'Medium risk', text: 'text-warn', bars: 2 },
  high: { label: 'High risk', text: 'text-threat', bars: 3 },
  critical: { label: 'Critical risk', text: 'text-threat', bars: 4 },
};

export function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function ConfidenceMeter({ value }: { value: number | null }) {
  if (value === null || Number.isNaN(value)) {
    return (
      <span className="font-mono text-xs text-neutral-500">
        CONFIDENCE: NOT PROVIDED BY ANALYSIS ENGINE
      </span>
    );
  }
  const pct = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="label-tech">Confidence</span>
        <span className="font-mono text-sm text-cyan-tech">{pct}%</span>
      </div>
      <div className="mt-1 h-1.5 w-full bg-line-soft">
        <div
          className="h-full bg-cyan-tech transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
