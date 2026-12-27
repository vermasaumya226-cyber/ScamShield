import { Link } from 'react-router-dom';
import { ShieldLogo } from '@/components/ShieldLogo';
import { isDemoMode } from '@/services/api';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/scan/message', label: 'Message Scanner' },
  { to: '/scan/url', label: 'URL Scanner' },
  { to: '/history', label: 'Threat History' },
  { to: '/about', label: 'About' },
];

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-line bg-base-panel">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <ShieldLogo className="h-10 w-10" />
              <span className="font-heading text-2xl font-bold tracking-[0.18em] text-white">
                SCAM<span className="text-gold">SHIELD</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              AI/ML-based detection of fraudulent SMS, emails, scam job offers and phishing URLs — with
              clear explanations of the suspicious patterns behind every verdict.
            </p>
            <p className="mt-4 font-mono text-xs text-cyan-tech">
              THINK BEFORE YOU CLICK. STAY AHEAD OF THREATS.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h3 className="label-tech">Platform</h3>
              <ul className="mt-3 space-y-2">
                {LINKS.slice(0, 3).map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-neutral-400 transition-colors duration-200 hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="label-tech">Modules</h3>
              <ul className="mt-3 space-y-2">
                {LINKS.slice(3).map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-neutral-400 transition-colors duration-200 hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="label-tech">System</h3>
              <ul className="mt-3 space-y-2 font-mono text-xs text-neutral-500">
                <li>MODE: {isDemoMode() ? 'DEMO SAMPLES' : 'LIVE API'}</li>
                <li>ENGINE: ML v1.0</li>
                <li>STATUS: <span className="text-safe">OPERATIONAL</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line-soft pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-neutral-600">
            © {new Date().getFullYear()} SCAMSHIELD · SIX-MEMBER TEAM PROJECT · FRONTEND MODULE
          </p>
          <p className="font-mono text-[11px] text-neutral-600">
            EDUCATIONAL PROJECT — NOT A SUBSTITUTE FOR PROFESSIONAL SECURITY TOOLS
          </p>
        </div>
      </div>
    </footer>
  );
}
