import { useState } from 'react';
import { Eraser, Globe, Link2, ScanSearch, ShieldAlert } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Analyzing, ErrorPanel, ResultCard } from '@/components/scanFeedback';
import { analyzeUrl } from '@/services/urlService';
import { USE_MOCK } from '@/services/api';
import type { ApiError, UrlAnalysis } from '@/types';

const SAMPLES = [
  'https://secure-paypal-verify.com/account/login?redirect=session',
  'http://192.168.44.7:8080/otp/confirm.php?token=ZK92',
  'https://github.com/scamshield/scamshield',
];

function isValidUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function UrlCharacteristics({ url, analysis }: { url: string; analysis: UrlAnalysis }) {
  let host = url;
  let protocol = '—';
  try {
    const parsed = new URL(url);
    host = parsed.hostname;
    protocol = parsed.protocol.replace(':', '').toUpperCase();
  } catch {
    /* keep raw */
  }
  const symbolCount = (url.match(/[-_.~%=@&+?]/g) ?? []).length;

  const rows: Array<[string, string]> = [
    ['Host / domain', host],
    ['Protocol', protocol],
    ['URL length', `${analysis.url_length ?? url.length} characters`],
    ['Special symbols', `${symbolCount} occurrences ( - _ . ~ % = @ & + ? )`],
  ];

  return (
    <dl className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-3 border-b border-line-soft py-1.5">
          <dt className="font-label text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
            {k}
          </dt>
          <dd className="truncate font-mono text-xs text-neutral-200">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function UrlScanPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<UrlAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [validation, setValidation] = useState<string | null>(null);

  const runAnalysis = async () => {
    setValidation(null);
    setError(null);
    setResult(null);

    const trimmed = url.trim();
    if (trimmed.length === 0) {
      setValidation('Please enter a URL to scan.');
      return;
    }
    if (!isValidUrl(trimmed)) {
      setValidation('Enter a complete URL including http:// or https:// — for example https://example.com.');
      return;
    }

    setLoading(true);
    try {
      const res = await analyzeUrl(trimmed);
      setResult(res);
    } catch (e) {
      const apiError = e as ApiError;
      setError(apiError?.message ?? 'Something went wrong while scanning the URL. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setUrl('');
    setResult(null);
    setError(null);
    setValidation(null);
    setLoading(false);
  };

  return (
    <div>
      <PageHeader
        kicker="Module 02 · URL Analysis"
        title="Phishing URL Scanner"
        description="Check a link before you open it. The engine inspects the domain, structure and special characters without ever loading the page."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* INPUT */}
          <section className="panel corner-frame p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-semibold uppercase tracking-wide text-white">
                Link Input
              </h2>
              {USE_MOCK && (
                <span className="border border-gold/40 bg-gold/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-gold">
                  Demo Mode · Sample Results
                </span>
              )}
            </div>

            <label htmlFor="url-input" className="label-tech mt-5 block">
              URL To Scan
            </label>
            <div className="mt-2 flex items-center border border-line bg-base-panel2 transition-colors focus-within:border-cyan-tech/70">
              <Link2 className="ml-3 h-4 w-4 shrink-0 text-cyan-tech" aria-hidden />
              <input
                id="url-input"
                type="text"
                inputMode="url"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setValidation(null);
                }}
                placeholder="https://example.com"
                className="w-full bg-transparent px-3 py-3 font-mono text-sm text-neutral-100 placeholder:text-neutral-600 focus:outline-none"
                aria-invalid={Boolean(validation)}
              />
            </div>
            {validation && <p className="mt-1.5 text-xs text-threat">{validation}</p>}

            <p className="mt-3 flex items-start gap-2 border border-line-soft bg-base-panel2 px-3 py-2 font-mono text-[11px] leading-relaxed text-neutral-500">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
              Submitted URLs are analyzed as text only. ScamShield never opens, loads or visits the link.
            </p>

            <div className="mt-4">
              <p className="label-tech">Load A Sample</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {SAMPLES.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setUrl(s);
                      setValidation(null);
                      setResult(null);
                      setError(null);
                    }}
                    className="max-w-full truncate border border-line px-3 py-1.5 font-mono text-[11px] text-neutral-400 transition-all duration-200 hover:border-cyan-tech hover:bg-cyan-tech/5 hover:text-cyan-tech"
                  >
                    SAMPLE {i + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-line-soft pt-5">
              <button type="button" onClick={runAnalysis} disabled={loading} className="btn-primary">
                <ScanSearch className="h-4 w-4" />
                {loading ? 'Scanning...' : 'Scan URL'}
              </button>
              <button type="button" onClick={reset} disabled={loading} className="btn-ghost">
                <Eraser className="h-4 w-4" />
                Clear
              </button>
            </div>
          </section>

          {/* RESULT */}
          <section aria-live="polite">
            {loading && <Analyzing kind="url" />}

            {!loading && error && <ErrorPanel message={error} onRetry={runAnalysis} />}

            {!loading && !error && !result && (
              <div className="panel flex h-full min-h-[320px] flex-col items-center justify-center border-dashed p-10 text-center">
                <Globe className="h-10 w-10 text-line-bright" />
                <p className="mt-4 font-heading text-lg font-semibold uppercase tracking-wide text-neutral-400">
                  Awaiting Input
                </p>
                <p className="mt-2 max-w-xs text-sm text-neutral-500">
                  Paste a link above and run the scan. Results show the prediction, risk level and the
                  structural features that influenced the verdict.
                </p>
              </div>
            )}

            {!loading && !error && result && (
              <ResultCard
                prediction={result.prediction}
                riskLevel={result.risk_level}
                confidence={result.confidence}
                explanation={result.explanation}
                suspiciousFeatures={result.suspicious_features}
                timestamp={result.timestamp}
                onScanAgain={reset}
              >
                <div className="mt-5 border border-line-soft bg-base p-3">
                  <p className="label-tech">Submitted URL (display only — never opened)</p>
                  <p className="mt-1.5 break-all font-mono text-xs text-cyan-tech">{result.url}</p>
                </div>
                <UrlCharacteristics url={result.url} analysis={result} />
              </ResultCard>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
