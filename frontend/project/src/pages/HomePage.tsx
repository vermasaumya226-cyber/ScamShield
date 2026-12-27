import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileWarning,
  Globe,
  Link2,
  Mail,
  MessageSquare,
  ScanSearch,
  ShieldCheck,
  Briefcase,
  BrainCircuit,
  Lightbulb,
} from 'lucide-react';
import { isDemoMode } from '@/services/api';

function HeroRadar() {
  return (
    <div className="group/radar relative mx-auto hidden h-[420px] w-[420px] transition-transform duration-300 hover:scale-[1.02] lg:block" aria-hidden>
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <defs>
          <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#12BFC0" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#12BFC0" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[180, 140, 100, 60].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#1B242E" strokeWidth="1" />
        ))}
        <line x1="200" y1="20" x2="200" y2="380" stroke="#1B242E" strokeWidth="1" />
        <line x1="20" y1="200" x2="380" y2="200" stroke="#1B242E" strokeWidth="1" />
        <g className="animate-radar" style={{ transformOrigin: '200px 200px' }}>
          <path d="M200 200 L200 20 A180 180 0 0 1 327 73 Z" fill="url(#sweep)" />
          <line x1="200" y1="200" x2="200" y2="20" stroke="#12BFC0" strokeWidth="1.5" />
        </g>
        {/* contact blips */}
        <circle cx="270" cy="150" r="4" fill="#E5484D">
          <animate attributeName="opacity" values="1;0.2;1" dur="1.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="140" cy="260" r="3.5" fill="#2FBF71">
          <animate attributeName="opacity" values="1;0.2;1" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="240" cy="280" r="3" fill="#E6BD35">
          <animate attributeName="opacity" values="1;0.2;1" dur="3s" repeatCount="indefinite" />
        </circle>
        {/* target frame */}
        <rect x="184" y="184" width="32" height="32" fill="none" stroke="#E6BD35" strokeWidth="1.5" />
        <line x1="200" y1="176" x2="200" y2="184" stroke="#E6BD35" strokeWidth="1.5" />
        <line x1="200" y1="216" x2="200" y2="224" stroke="#E6BD35" strokeWidth="1.5" />
        <line x1="176" y1="200" x2="184" y2="200" stroke="#E6BD35" strokeWidth="1.5" />
        <line x1="216" y1="200" x2="224" y2="200" stroke="#E6BD35" strokeWidth="1.5" />
        <text x="290" y="60" fill="#12BFC0" fontSize="10" fontFamily="Share Tech Mono" opacity="0.8">
          SECTOR 07
        </text>
        <text x="290" y="74" fill="#1B242E" fontSize="9" fontFamily="Share Tech Mono">
          13.0827° N
        </text>
        <text x="290" y="86" fill="#1B242E" fontSize="9" fontFamily="Share Tech Mono">
          80.2707° E
        </text>
      </svg>
    </div>
  );
}

const FEATURES = [
  {
    icon: MessageSquare,
    title: 'SMS & Email Analysis',
    text: 'Detects lottery traps, fake delivery notices, urgent bank alerts and advance-fee job offers across SMS and email text.',
  },
  {
    icon: Globe,
    title: 'Phishing URL Detection',
    text: 'Inspects domains, suspicious symbols, URL length and structural features before you ever open the link.',
  },
  {
    icon: BrainCircuit,
    title: 'ML Classification',
    text: 'Machine-learning models trained on scam patterns classify every submission as Safe, Suspicious or Phishing.',
  },
  {
    icon: Lightbulb,
    title: 'Explainable Verdicts',
    text: 'Every result highlights the suspicious terms and features that drove the decision — never a silent black box.',
  },
];

const DETECTION_TYPES = [
  {
    icon: MessageSquare,
    title: 'Fraudulent SMS',
    examples: 'Lottery wins, fake deliveries, KYC expiry threats',
  },
  {
    icon: Mail,
    title: 'Phishing Emails',
    examples: 'Account suspension notices, credential harvesting',
  },
  {
    icon: Briefcase,
    title: 'Scam Job Offers',
    examples: 'Easy-money roles demanding registration fees',
  },
  {
    icon: Link2,
    title: 'Phishing URLs',
    examples: 'Lookalike domains, IP-host links, shorteners',
  },
];

const STEPS = [
  {
    num: '01',
    icon: FileWarning,
    title: 'Submit',
    text: 'Paste a suspicious SMS, email or URL into the scanner. No account or installation needed.',
  },
  {
    num: '02',
    icon: ScanSearch,
    title: 'Analyze',
    text: 'The ML engine examines wording, urgency cues, payment demands and URL structure in seconds.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Understand',
    text: 'Get a Safe / Suspicious / Phishing verdict with a risk level and a plain-language explanation.',
  },
];

export function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
        <div
          className="absolute inset-0"
          aria-hidden
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(230,189,53,0.07), transparent 65%)',
          }}
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-24">
          <div>
            <p className="label-tech flex items-center gap-2">
              <span className="inline-block h-2 w-2 animate-pulse-dot bg-threat" aria-hidden />
              {isDemoMode() ? 'Demo mode · sample data' : 'Live engine connected'} · v1.0
            </p>
            <h1 className="mt-4 font-heading text-4xl font-bold uppercase leading-[1.08] tracking-wide text-white sm:text-5xl lg:text-6xl">
              Your Digital World.
              <span className="block text-gold">Under Protection.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
              ScamShield detects fraudulent messages, scam job offers and phishing links — and explains
              exactly which suspicious patterns triggered the alert. Think before you click.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/scan/message" className="btn-primary">
                <MessageSquare className="h-4 w-4" />
                Message Scan
              </Link>
              <Link to="/scan/url" className="btn-outline">
                <Link2 className="h-4 w-4" />
                URL Scan
              </Link>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
              {[
                ['3', 'Scan types'],
                ['<2s', 'Analysis time'],
                ['100%', 'Explainable verdicts'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-heading text-2xl font-bold text-gold">{value}</dt>
                  <dd className="font-label text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <HeroRadar />
        </div>
      </section>

      {/* FEATURES */}
      <section className="border-b border-line py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="label-tech">// Capabilities</p>
          <h2 className="mt-2 font-heading text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl">
            Detection, Explained.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <article
                key={f.title}
                className="panel group p-6 transition-all duration-300 hover:border-cyan-tech/50 hover:bg-base-panel2"
              >
                <f.icon className="h-7 w-7 text-gold transition-all duration-200 group-hover:scale-110 group-hover:text-gold-soft" />
                <h3 className="mt-4 font-heading text-lg font-semibold uppercase tracking-wide text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DETECTION TYPES */}
      <section className="border-b border-line bg-base-panel py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-tech">// Coverage</p>
              <h2 className="mt-2 font-heading text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl">
                What We Screen
              </h2>
            </div>
            <Link
              to="/about"
              className="font-label text-xs font-bold uppercase tracking-widest2 text-cyan-tech transition-colors duration-200 hover:text-gold"
            >
              How it works →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DETECTION_TYPES.map((d, i) => (
              <article key={d.title} className="panel corner-frame p-6 transition-all duration-300 hover:bg-base-panel2">
                <p className="font-mono text-xs text-cyan-tech">T-{String(i + 1).padStart(2, '0')}</p>
                <d.icon className="mt-3 h-8 w-8 text-gold transition-all duration-200 hover:scale-110 hover:text-gold-soft" />
                <h3 className="mt-4 font-heading text-lg font-semibold uppercase tracking-wide text-white">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{d.examples}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-b border-line py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="label-tech">// Procedure</p>
          <h2 className="mt-2 font-heading text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl">
            Three Steps To Certainty
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {STEPS.map((s) => (
              <article key={s.num} className="panel relative overflow-hidden p-6 transition-all duration-300 hover:bg-base-panel2">
                <span className="pointer-events-none absolute -right-2 -top-6 font-heading text-7xl font-bold text-line-bright/40">
                  {s.num}
                </span>
                <s.icon className="h-8 w-8 text-cyan-tech transition-all duration-200 hover:scale-110 hover:text-cyan-soft" />
                <h3 className="mt-4 font-heading text-xl font-semibold uppercase tracking-wide text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AWARENESS BAND */}
      <section className="relative overflow-hidden bg-base-panel py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="panel corner-frame grid gap-8 p-8 lg:grid-cols-2 lg:p-10">
            <div>
              <p className="label-tech">// Security Awareness</p>
              <h2 className="mt-2 font-heading text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
                Scams Follow A Script.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
                Most fraud messages share the same DNA: an unexpected prize, a countdown deadline, a
                payment demand and a link you did not ask for. Learning the pattern is the strongest
                shield you have.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  ['Urgency pressure', '"Act within 24 hours or your account closes."'],
                  ['Too good to be true', 'Large cash prizes for contests you never entered.'],
                  ['Fee up front', 'Job offers or refunds that require a small advance payment.'],
                ].map(([title, text]) => (
                  <div key={title} className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
                    <p className="text-sm text-neutral-300">
                      <span className="font-semibold text-white">{title}: </span>
                      {text}
                    </p>
                  </div>
                ))}
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-safe" />
                  <p className="text-sm text-neutral-300">
                    <span className="font-semibold text-white">Verify independently: </span>
                    contact the organisation using an official number, never one from the message.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center border border-line bg-base p-6 text-center">
              <p className="font-mono text-xs text-neutral-500">FIELD MANUAL · EXTRACT 04</p>
              <p className="mt-6 font-heading text-2xl font-bold uppercase leading-snug tracking-wide text-gold sm:text-3xl">
                "If a message creates panic and asks for money or credentials — that is the scam."
              </p>
              <Link to="/scan/message" className="btn-primary mt-8">
                Test A Suspicious Message
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
