import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  Lightbulb,
  Mail,
  MessageSquare,
  Link2,
  Server,
  Database,
  FlaskConical,
  AlertTriangle,
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';

const WORKFLOW = [
  { label: 'User Input', note: 'Message text or URL submitted from this interface' },
  { label: 'Backend API', note: 'Request sent to the analysis service' },
  { label: 'ML Analysis', note: 'Detection models classify the input' },
  { label: 'Explanation', note: 'Suspicious patterns are extracted and scored' },
  { label: 'Results', note: 'Verdict, risk level and reasoning returned to the user' },
];

const STACK = [
  { icon: MessageSquare, name: 'React + TypeScript', note: 'Interactive single-page interface' },
  { icon: Server, name: 'Flask / FastAPI', note: 'Backend REST service (Member 2)' },
  { icon: BrainCircuit, name: 'ML Models', note: 'Message + URL classifiers (Members 3 & 4)' },
  { icon: Database, name: 'Database Layer', note: 'Scan records and datasets (Member 5)' },
  { icon: FlaskConical, name: 'Explainability & Testing', note: 'Reasoning outputs, QA, deployment (Member 6)' },
];

const LIMITS = [
  'A "Safe" verdict is not a guarantee — new scam patterns can evade any model.',
  'Very short messages may not carry enough signal for a confident classification.',
  'URL scans analyze structure and text features only; they cannot see behind redirects or page content.',
  'Verdicts are decision support, not a replacement for professional security tooling.',
];

export function AboutPage() {
  return (
    <div>
      <PageHeader
        kicker="Project Dossier"
        title="About ScamShield"
        description="How the platform detects fraud, why it explains itself, and how the six-member team builds it."
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
        {/* INTRO */}
        <section className="panel corner-frame p-6 sm:p-8">
          <p className="label-tech">// 01 · Mission</p>
          <h2 className="mt-2 font-heading text-2xl font-bold uppercase tracking-wide text-white">
            Why ScamShield Exists
          </h2>
          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
              Online fraud has industrialised. Lottery hoaxes, fake delivery fees, account-suspension
              emails and too-good-to-be-true job offers reach billions of phones every week. ScamShield
              is a student-built, AI/ML platform that screens suspicious SMS messages, emails, job offers
              and URLs — then explains, in plain language, why something was flagged.
            </p>
            <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
              The project is built by a six-member team: this frontend (Member 1), a Python backend API
              (Member 2), message/email ML detection (Member 3), phishing URL detection (Member 4),
              database and data management (Member 5), and explainability, testing and deployment
              (Member 6). Each module lives in its own folder of the shared repository and talks through
              the documented REST contract.
            </p>
          </div>
        </section>

        {/* DETECTION AREAS */}
        <section>
          <p className="label-tech">// 02 · Coverage</p>
          <h2 className="mt-2 font-heading text-2xl font-bold uppercase tracking-wide text-white">
            Scam Awareness & Detection Scope
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: MessageSquare,
                title: 'Message Analysis',
                text: 'SMS and email text is screened for urgency pressure, monetary lures, credential requests, advance-fee demands and suspicious link references.',
              },
              {
                icon: Link2,
                title: 'URL Analysis',
                text: 'Links are inspected as text: domain reputation signals, high-risk top-level domains, raw IP hosts, brand lookalikes, unusual length and symbol density. Submitted URLs are never opened.',
              },
              {
                icon: BrainCircuit,
                title: 'ML Classification',
                text: 'Trained models assign each input a prediction — Safe, Suspicious or Phishing — with an optional confidence score supplied by the backend.',
              },
              {
                icon: Lightbulb,
                title: 'Explainability',
                text: 'Every verdict lists the specific terms and structural features that drove it, so users learn the pattern instead of trusting a black box.',
              },
            ].map((c) => (
              <article key={c.title} className="panel p-6 transition-all duration-300 hover:bg-base-panel2">
                <c.icon className="h-7 w-7 text-gold transition-all duration-200 hover:scale-110 hover:text-gold-soft" />
                <h3 className="mt-4 font-heading text-lg font-semibold uppercase tracking-wide text-white">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{c.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* WORKFLOW */}
        <section className="panel p-6 sm:p-8">
          <p className="label-tech">// 03 · Pipeline</p>
          <h2 className="mt-2 font-heading text-2xl font-bold uppercase tracking-wide text-white">
            How A Scan Flows
          </h2>
          <ol className="mt-8 space-y-0">
            {WORKFLOW.map((step, i) => (
              <li key={step.label} className="relative flex gap-5 pb-8 last:pb-0">
                {i < WORKFLOW.length - 1 && (
                  <span className="absolute left-[15px] top-8 h-full w-px bg-line" aria-hidden />
                )}
                <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center border border-gold bg-base-panel font-mono text-xs text-gold">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="pt-1">
                  <p className="font-heading text-lg font-semibold uppercase tracking-wide text-white">
                    {step.label}
                  </p>
                  <p className="mt-1 text-sm text-neutral-400">{step.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line-soft pt-6 font-mono text-[11px] text-cyan-tech">
            {WORKFLOW.map((s, i) => (
              <span key={s.label} className="flex items-center gap-2">
                <span className="border border-cyan-dim bg-cyan-tech/5 px-2 py-1 uppercase">
                  {s.label}
                </span>
                {i < WORKFLOW.length - 1 && <ArrowRight className="h-3 w-3 text-gold" aria-hidden />}
              </span>
            ))}
          </div>
        </section>

        {/* STACK */}
        <section>
          <p className="label-tech">// 04 · Team</p>
          <h2 className="mt-2 font-heading text-2xl font-bold uppercase tracking-wide text-white">
            Technology Stack & Responsibilities
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STACK.map((s, i) => (
              <article key={s.name} className="panel p-6 transition-all duration-300 hover:bg-base-panel2">
                <div className="flex items-center justify-between">
                  <s.icon className="h-6 w-6 text-cyan-tech transition-all duration-200 hover:scale-110 hover:text-cyan-soft" />
                  <span className="font-mono text-[10px] text-neutral-600">M{i + 1}</span>
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold uppercase tracking-wide text-white">
                  {s.name}
                </h3>
                <p className="mt-1.5 text-sm text-neutral-400">{s.note}</p>
              </article>
            ))}
          </div>
        </section>

        {/* LIMITATIONS */}
        <section className="panel border-warn/30 p-6 sm:p-8">
          <p className="label-tech text-warn">// 05 · Honest Boundaries</p>
          <h2 className="mt-2 flex items-center gap-3 font-heading text-2xl font-bold uppercase tracking-wide text-white">
            <AlertTriangle className="h-6 w-6 text-warn" />
            Limitations
          </h2>
          <ul className="mt-5 space-y-3">
            {LIMITS.map((l) => (
              <li key={l} className="flex items-start gap-3 text-sm leading-relaxed text-neutral-300">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-warn" aria-hidden />
                {l}
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col items-center gap-4 border border-gold/40 bg-gold/5 p-8 text-center sm:p-10">
          <Mail className="h-8 w-8 text-gold" aria-hidden />
          <h2 className="font-heading text-2xl font-bold uppercase tracking-wide text-white">
            Try The Shield Yourself
          </h2>
          <p className="max-w-md text-sm text-neutral-400">
            Run a sample through the message or URL scanner and see the explainable verdict engine in
            action.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/scan/message" className="btn-primary">
              Message Scanner
            </Link>
            <Link to="/scan/url" className="btn-outline">
              URL Scanner
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
