import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  ArrowRight,
  MessageSquare,
  Link2,
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { predictionStyles, formatTimestamp } from '@/components/analysisUI';
import { ErrorPanel } from '@/components/scanFeedback';
import { getHistory } from '@/services/historyService';
import { USE_MOCK } from '@/services/api';
import type { HistoryRecord, Prediction } from '@/types';

const PIE_COLORS: Record<Prediction, string> = {
  safe: '#2FBF71',
  suspicious: '#E6A23C',
  phishing: '#E5484D',
};

const AXIS_STYLE = { fontSize: 11, fontFamily: 'Share Tech Mono', fill: '#8A94A0' };

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
  note,
}: {
  icon: typeof Activity;
  label: string;
  value: number | string;
  accent: string;
  note: string;
}) {
  return (
    <article className="panel corner-frame p-5">
      <div className="flex items-center justify-between">
        <p className="font-label text-[11px] font-semibold uppercase tracking-widest2 text-neutral-500">
          {label}
        </p>
        <Icon className={`h-5 w-5 ${accent}`} />
      </div>
      <p className="mt-3 font-heading text-4xl font-bold text-white">{value}</p>
      <p className="mt-1 font-mono text-[10px] text-neutral-600">{note}</p>
    </article>
  );
}

export function DashboardPage() {
  const [records, setRecords] = useState<HistoryRecord[] | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  const stats = useMemo(() => {
    if (!records) return null;
    const safe = records.filter((r) => r.prediction === 'safe').length;
    const suspicious = records.filter((r) => r.prediction === 'suspicious').length;
    const phishing = records.filter((r) => r.prediction === 'phishing').length;
    return { total: records.length, safe, suspicious, phishing };
  }, [records]);

  const distribution = useMemo(() => {
    if (!stats) return [];
    return [
      { name: 'Safe', value: stats.safe, prediction: 'safe' as Prediction },
      { name: 'Suspicious', value: stats.suspicious, prediction: 'suspicious' as Prediction },
      { name: 'Phishing', value: stats.phishing, prediction: 'phishing' as Prediction },
    ].filter((d) => d.value > 0);
  }, [stats]);

  const activityByDay = useMemo(() => {
    if (!records) return [];
    const days: Array<{ label: string; scans: number; threats: number }> = [];
    for (let i = 6; i >= 0; i--) {
      const day = new Date(Date.now() - i * 24 * 3600 * 1000);
      const key = day.toDateString();
      const dayRecords = records.filter((r) => new Date(r.timestamp).toDateString() === key);
      days.push({
        label: day.toLocaleDateString(undefined, { weekday: 'short' }),
        scans: dayRecords.length,
        threats: dayRecords.filter((r) => r.prediction !== 'safe').length,
      });
    }
    return days;
  }, [records]);

  const recent = records?.slice(0, 6) ?? [];

  return (
    <div>
      <PageHeader
        kicker="Operations Overview"
        title="Threat Dashboard"
        description={`Live summary of scan activity and detection results.${
          USE_MOCK ? ' All figures below are DEMO SAMPLES for presentation purposes.' : ''
        }`}
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/scan/message" className="btn-primary">
            <MessageSquare className="h-4 w-4" /> Message Scanner
          </Link>
          <Link to="/scan/url" className="btn-outline">
            <Link2 className="h-4 w-4" /> URL Scanner
          </Link>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {error && <ErrorPanel message={error} />}

        {!error && !records && (
          <div className="panel p-10 text-center">
            <p className="font-mono text-sm text-cyan-tech">
              LOADING TELEMETRY<span className="animate-blink">_</span>
            </p>
          </div>
        )}

        {stats && (
          <div className="space-y-8">
            {USE_MOCK && (
              <p className="border border-gold/40 bg-gold/10 px-4 py-2.5 font-label text-xs font-bold uppercase tracking-widest2 text-gold">
                Demo data — figures shown are labelled samples, not live counts
              </p>
            )}

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                icon={Activity}
                label="Total Scans"
                value={stats.total}
                accent="text-cyan-tech"
                note="ALL SCANS · DEMO SAMPLES"
              />
              <StatCard
                icon={CheckCircle2}
                label="Safe Scans"
                value={stats.safe}
                accent="text-safe"
                note="NO THREAT SIGNALS FOUND"
              />
              <StatCard
                icon={AlertTriangle}
                label="Suspicious Scans"
                value={stats.suspicious}
                accent="text-warn"
                note="REVIEW RECOMMENDED"
              />
              <StatCard
                icon={ShieldAlert}
                label="Phishing Detected"
                value={stats.phishing}
                accent="text-threat"
                note="HIGH-CONFIDENCE THREATS"
              />
            </div>

            <div className="grid gap-5 lg:grid-cols-5">
              <section className="panel p-6 lg:col-span-2">
                <h2 className="font-heading text-lg font-semibold uppercase tracking-wide text-white">
                  Threat Distribution
                </h2>
                <p className="mt-1 font-mono text-[10px] text-neutral-600">
                  SHARE OF VERDICTS · DEMO SAMPLES
                </p>
                <div className="mt-4 h-64">
                  {distribution.length === 0 ? (
                    <p className="flex h-full items-center justify-center font-mono text-xs text-neutral-600">
                      NO SCAN DATA AVAILABLE
                    </p>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={distribution}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={85}
                          paddingAngle={4}
                          stroke="#030405"
                        >
                          {distribution.map((d) => (
                            <Cell key={d.prediction} fill={PIE_COLORS[d.prediction]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            background: '#0C1116',
                            border: '1px solid #1B242E',
                            fontFamily: 'Share Tech Mono',
                            fontSize: 12,
                          }}
                          labelStyle={{ color: '#E6BD35' }}
                        />
                        <Legend
                          formatter={(value) => (
                            <span style={{ color: '#8A94A0', fontSize: 12, fontFamily: 'Rajdhani' }}>
                              {String(value).toUpperCase()}
                            </span>
                          )}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </section>

              <section className="panel p-6 lg:col-span-3">
                <h2 className="font-heading text-lg font-semibold uppercase tracking-wide text-white">
                  Scan Activity · Last 7 Days
                </h2>
                <p className="mt-1 font-mono text-[10px] text-neutral-600">
                  SCANS VS. THREATS PER DAY · DEMO SAMPLES
                </p>
                <div className="mt-4 h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activityByDay} barGap={6}>
                      <CartesianGrid stroke="#141B23" vertical={false} />
                      <XAxis dataKey="label" tick={AXIS_STYLE} axisLine={{ stroke: '#1B242E' }} tickLine={false} />
                      <YAxis allowDecimals={false} tick={AXIS_STYLE} axisLine={{ stroke: '#1B242E' }} tickLine={false} width={28} />
                      <Tooltip
                        cursor={{ fill: 'rgba(18,191,192,0.06)' }}
                        contentStyle={{
                          background: '#0C1116',
                          border: '1px solid #1B242E',
                          fontFamily: 'Share Tech Mono',
                          fontSize: 12,
                        }}
                        labelStyle={{ color: '#E6BD35' }}
                      />
                      <Legend
                        formatter={(value) => (
                          <span style={{ color: '#8A94A0', fontSize: 12, fontFamily: 'Rajdhani' }}>
                            {String(value).toUpperCase()}
                          </span>
                        )}
                      />
                      <Bar dataKey="scans" name="Scans" fill="#12BFC0" maxBarSize={28} />
                      <Bar dataKey="threats" name="Threats" fill="#E6BD35" maxBarSize={28} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>
            </div>

            <section className="panel p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-lg font-semibold uppercase tracking-wide text-white">
                    Recent Activity
                  </h2>
                  <p className="mt-1 font-mono text-[10px] text-neutral-600">
                    LATEST {recent.length} SCANS · DEMO SAMPLES
                  </p>
                </div>
                <Link
                  to="/history"
                  className="font-label text-xs font-bold uppercase tracking-widest2 text-cyan-tech transition-colors duration-200 hover:text-gold"
                >
                  Full history →
                </Link>
              </div>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-line font-label text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
                      <th className="pb-2 pr-4 font-semibold">Target</th>
                      <th className="pb-2 pr-4 font-semibold">Type</th>
                      <th className="pb-2 pr-4 font-semibold">Verdict</th>
                      <th className="pb-2 pr-4 font-semibold">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recent.map((r) => {
                      const style = predictionStyles[r.prediction];
                      return (
                        <tr key={r.id} className="border-b border-line-soft transition-colors duration-200 hover:bg-base-raised">
                          <td className="max-w-[280px] truncate py-3 pr-4 font-mono text-xs text-neutral-200">
                            {r.title}
                          </td>
                          <td className="py-3 pr-4 font-mono text-xs uppercase text-cyan-tech">
                            {r.scan_type}
                          </td>
                          <td className="py-3 pr-4">
                            <span
                              className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-label text-[11px] font-bold uppercase tracking-widest ${style.border} ${style.bg} ${style.text}`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                              {style.label}
                            </span>
                          </td>
                          <td className="py-3 pr-4 font-mono text-xs text-neutral-500">
                            {formatTimestamp(r.timestamp)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {recent.length === 0 && (
                <div className="mt-4 border border-dashed border-line p-8 text-center">
                  <p className="text-sm text-neutral-400">No scans recorded yet.</p>
                  <Link to="/scan/message" className="btn-outline mt-4">
                    Run first scan <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
