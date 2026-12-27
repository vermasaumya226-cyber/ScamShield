import type { Prediction } from '@/types';
import { predictionStyles, ConfidenceMeter } from '@/components/analysisUI';

export function Analyzing({ kind }: { kind: 'message' | 'url' }) {
  return (
    <div className="panel corner-frame relative overflow-hidden p-8 text-center" role="status" aria-live="polite">
      <div className="relative mx-auto mb-6 h-24 w-24">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#1B242E" strokeWidth="2" />
          <circle cx="50" cy="50" r="32" fill="none" stroke="#1B242E" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="50" cy="50" r="20" fill="none" stroke="#12BFC0" strokeWidth="1" opacity="0.4" />
          <g className="animate-radar origin-center">
            <path d="M50 50 L50 6 A44 44 0 0 1 81 19 Z" fill="url(#radarGrad)" opacity="0.8" />
          </g>
          <circle cx="50" cy="50" r="3" fill="#E6BD35" />
          <defs>
            <linearGradient id="radarGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#12BFC0" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#12BFC0" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <p className="font-heading text-lg font-semibold uppercase tracking-widest text-white">
        Analyzing {kind === 'message' ? 'message' : 'URL'}
      </p>
      <p className="mt-2 font-mono text-xs text-cyan-tech">
        RUNNING PATTERN MATCH · TOKENIZING · CLASSIFYING
        <span className="animate-blink">_</span>
      </p>
      <div className="relative mx-auto mt-6 h-1 w-56 overflow-hidden bg-line-soft">
        <div className="animate-scanbar absolute inset-x-0 h-full bg-cyan-tech" />
      </div>
    </div>
  );
}

export function ErrorPanel({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="panel border-threat/50 p-6" role="alert">
      <div className="flex items-start gap-4">
        <span className="mt-1 inline-block h-3 w-3 shrink-0 animate-pulse-dot bg-threat" aria-hidden />
        <div>
          <h3 className="font-heading text-lg font-semibold uppercase tracking-wide text-threat">
            Analysis Error
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">{message}</p>
          {onRetry && (
            <button type="button" onClick={onRetry} className="btn-ghost mt-4">
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function ResultCard({
  prediction,
  riskLevel,
  confidence,
  explanation,
  suspiciousTerms,
  suspiciousFeatures,
  timestamp,
  children,
  onScanAgain,
}: {
  prediction: Prediction;
  riskLevel: string;
  confidence: number | null;
  explanation: string;
  suspiciousTerms?: string[];
  suspiciousFeatures?: string[];
  timestamp: string;
  children?: React.ReactNode;
  onScanAgain: () => void;
}) {
  const style = predictionStyles[prediction];
  const formatted = new Date(timestamp);
  const timeText = Number.isNaN(formatted.getTime())
    ? timestamp
    : formatted.toLocaleString(undefined, {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

  return (
    <div className={`panel corner-frame animate-fade-up border p-6 ${style.border}`} aria-live="polite">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className={`relative inline-flex h-4 w-4 items-center justify-center`}>
            <span className={`absolute h-4 w-4 animate-ping rounded-full opacity-30 ${style.dot}`} aria-hidden />
            <span className={`relative h-2.5 w-2.5 rounded-full ${style.dot}`} aria-hidden />
          </span>
          <div>
            <h3 className={`font-heading text-2xl font-bold uppercase tracking-wide ${style.text}`}>
              {style.label}
            </h3>
            <p className="font-label text-xs font-semibold uppercase tracking-widest2 text-neutral-400">
              Risk level: <span className={style.text}>{riskLevel}</span>
            </p>
          </div>
        </div>
        <div className="text-right font-mono text-[11px] text-neutral-500">
          <p>ANALYZED AT</p>
          <p className="text-cyan-tech">{timeText}</p>
        </div>
      </div>

      {children}

      <div className="mt-6 border-t border-line-soft pt-5">
        <ConfidenceMeter value={confidence} />
      </div>

      <div className="mt-6 space-y-5 border-t border-line-soft pt-5">
        <div>
          <h4 className="label-tech">Explanation</h4>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">{explanation}</p>
        </div>

        {suspiciousTerms && suspiciousTerms.length > 0 && (
          <div>
            <h4 className="label-tech">Suspicious Terms</h4>
            <ul className="mt-2 flex flex-wrap gap-2">
              {suspiciousTerms.map((term) => (
                <li
                  key={term}
                  className="border border-threat/50 bg-threat/10 px-2.5 py-1 font-mono text-xs text-threat"
                >
                  {term}
                </li>
              ))}
            </ul>
          </div>
        )}

        {suspiciousFeatures && suspiciousFeatures.length > 0 && (
          <div>
            <h4 className="label-tech">Detected Features</h4>
            <ul className="mt-2 space-y-1.5">
              {suspiciousFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-neutral-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-warn" aria-hidden />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-3 border-t border-line-soft pt-5">
        <button type="button" onClick={onScanAgain} className="btn-outline">
          Scan Again
        </button>
      </div>
    </div>
  );
}
