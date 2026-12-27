import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Inbox, RotateCcw, Search } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { ErrorPanel } from '@/components/scanFeedback';
import { predictionStyles, formatTimestamp } from '@/components/analysisUI';
import { getHistory } from '@/services/historyService';
import { USE_MOCK } from '@/services/api';
import type { HistoryRecord, Prediction, ScanType } from '@/types';

const PREDICTION_FILTERS: Array<Prediction | 'all'> = ['all', 'safe', 'suspicious', 'phishing'];
const TYPE_FILTERS: Array<ScanType | 'all'> = ['all', 'message', 'url'];

function HistoryCard({ record }: { record: HistoryRecord }) {
  const [open, setOpen] = useState(false);
  const style = predictionStyles[record.prediction];

  return (
    <article className={`panel border ${style.border} transition-all duration-300 hover:shadow-[0_10px_24px_-14px_rgba(0,0,0,0.9)]`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full flex-wrap items-center justify-between gap-3 p-4 text-left transition-colors duration-200 hover:bg-base-panel2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        aria-expanded={open}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-label text-[10px] font-bold uppercase tracking-widest ${style.border} ${style.bg} ${style.text}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
              {style.label}
            </span>
            <span className="border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cyan-tech">
              {record.scan_type}
            </span>
          </div>
          <p className="mt-2 truncate font-mono text-sm text-neutral-200">{record.title}</p>
          <p className="mt-1 font-mono text-[11px] text-neutral-500">
            {formatTimestamp(record.timestamp)}
            {record.confidence !== null && ` · CONFIDENCE ${Math.round(record.confidence * 100)}%`}
          </p>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>
      {open && (
        <div className="animate-fade-up border-t border-line-soft p-4">
          <p className="label-tech">Analysis Detail</p>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">{record.detail}</p>
          <Link
            to={record.scan_type === 'url' ? '/scan/url' : '/scan/message'}
            className="btn-ghost mt-4"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Run a new {record.scan_type === 'url' ? 'URL' : 'message'} scan
          </Link>
        </div>
      )}
    </article>
  );
}

export function HistoryPage() {
  const [records, setRecords] = useState<HistoryRecord[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<ScanType | 'all'>('all');
  const [predictionFilter, setPredictionFilter] = useState<Prediction | 'all'>('all');

  useEffect(() => {
    let active = true;
    getHistory()
      .then((data) => {
        if (active) setRecords(data);
      })
      .catch((e: Error) => {
        if (active) setError(e.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (!records) return [];
    const q = search.trim().toLowerCase();
    return records.filter((r) => {
      if (typeFilter !== 'all' && r.scan_type !== typeFilter) return false;
      if (predictionFilter !== 'all' && r.prediction !== predictionFilter) return false;
      if (q && !r.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [records, search, typeFilter, predictionFilter]);

  const hasActiveFilters = search.trim() !== '' || typeFilter !== 'all' || predictionFilter !== 'all';

  return (
    <div>
      <PageHeader
        kicker="Archive"
        title="Threat History"
        description={`Every past analysis with its verdict and explanation.${
          USE_MOCK ? ' Records below are DEMO SAMPLES for presentation purposes.' : ''
        }`}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {error && <ErrorPanel message={error} />}

        {!error && !records && (
          <div className="panel p-10 text-center">
            <p className="font-mono text-sm text-cyan-tech">
              LOADING HISTORY<span className="animate-blink">_</span>
            </p>
          </div>
        )}

        {records && (
          <>
            {USE_MOCK && (
              <p className="mb-6 border border-gold/40 bg-gold/10 px-4 py-2.5 font-label text-xs font-bold uppercase tracking-widest2 text-gold">
                Demo data — these history records are labelled samples
              </p>
            )}

            <section className="panel mb-6 p-4">
              <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto]">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-tech" aria-hidden />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="SEARCH TARGET OR SUBJECT..."
                    className="input-tech pl-9"
                    aria-label="Search history"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <label className="sr-only" htmlFor="type-filter">Scan type filter</label>
                  <select
                    id="type-filter"
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value as ScanType | 'all')}
                    className="input-tech w-auto cursor-pointer pr-8"
                  >
                    {TYPE_FILTERS.map((t) => (
                      <option key={t} value={t} className="bg-base-panel2">
                        {t === 'all' ? 'All types' : t === 'message' ? 'Messages' : 'URLs'}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-wrap gap-2">
                  <label className="sr-only" htmlFor="verdict-filter">Verdict filter</label>
                  <select
                    id="verdict-filter"
                    value={predictionFilter}
                    onChange={(e) => setPredictionFilter(e.target.value as Prediction | 'all')}
                    className="input-tech w-auto cursor-pointer pr-8"
                  >
                    {PREDICTION_FILTERS.map((p) => (
                      <option key={p} value={p} className="bg-base-panel2">
                        {p === 'all' ? 'All verdicts' : predictionStyles[p].label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {filtered.length === 0 ? (
              <div className="panel flex flex-col items-center justify-center border-dashed p-14 text-center">
                <Inbox className="h-10 w-10 text-line-bright" />
                {hasActiveFilters ? (
                  <>
                    <p className="mt-4 font-heading text-lg font-semibold uppercase tracking-wide text-neutral-300">
                      No Matching Records
                    </p>
                    <p className="mt-2 text-sm text-neutral-500">
                      No scans match your current search and filters.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearch('');
                        setTypeFilter('all');
                        setPredictionFilter('all');
                      }}
                      className="btn-outline mt-5"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Reset Filters
                    </button>
                  </>
                ) : (
                  <>
                    <p className="mt-4 font-heading text-lg font-semibold uppercase tracking-wide text-neutral-300">
                      History Is Empty
                    </p>
                    <p className="mt-2 max-w-sm text-sm text-neutral-500">
                      You have not analyzed anything yet. Run your first scan from the message or URL
                      scanner.
                    </p>
                    <Link to="/scan/message" className="btn-outline mt-5">
                      Start Scanning
                    </Link>
                  </>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <p className="font-mono text-[11px] text-neutral-600">
                  SHOWING {filtered.length} OF {records.length} RECORDS
                </p>
                {filtered.map((r) => (
                  <HistoryCard key={r.id} record={r} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
