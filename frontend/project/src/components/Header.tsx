import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { ShieldLogo } from '@/components/ShieldLogo';
import { isDemoMode } from '@/services/api';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/scan/message', label: 'Message Scanner' },
  { to: '/scan/url', label: 'URL Scanner' },
  { to: '/history', label: 'Threat History' },
  { to: '/about', label: 'About' },
];

const SEARCH_TARGETS: Array<{ keywords: string[]; to: string; label: string }> = [
  { keywords: ['home', 'start', 'main'], to: '/', label: 'Home' },
  { keywords: ['dashboard', 'stats', 'overview', 'chart'], to: '/dashboard', label: 'Dashboard' },
  { keywords: ['message', 'sms', 'email', 'text', 'scan message'], to: '/scan/message', label: 'Message & Email Scanner' },
  { keywords: ['url', 'link', 'phishing url', 'website'], to: '/scan/url', label: 'URL Scanner' },
  { keywords: ['history', 'past', 'previous', 'records', 'log'], to: '/history', label: 'Threat History' },
  { keywords: ['about', 'how', 'works', 'team', 'machine learning', 'ml'], to: '/about', label: 'About / How It Works' },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    const match =
      SEARCH_TARGETS.find((t) => t.keywords.some((k) => k === q)) ??
      SEARCH_TARGETS.find((t) => t.keywords.some((k) => q.includes(k)) || t.label.toLowerCase().includes(q));
    if (match) {
      navigate(match.to);
      setSearchOpen(false);
      setQuery('');
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative font-label font-semibold uppercase tracking-widest text-xs px-3 py-2 border-b-2 transition-all duration-200 ${
      isActive
        ? 'text-gold border-gold'
        : 'text-neutral-400 border-transparent hover:text-gold hover:border-gold'
    }`;

  return (
    <header className="relative z-40 border-b border-line bg-base/95 backdrop-blur">
      {/* Row 1: menu / logo / search */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex items-center gap-2 border border-line px-3 py-2 font-label text-xs font-semibold uppercase tracking-widest text-neutral-300 transition-all duration-200 hover:border-gold hover:text-gold hover:shadow-[0_0_14px_-6px_rgba(230,189,53,0.5)]"
          aria-label="Open menu"
        >
          <Menu className="h-4 w-4" />
          <span className="hidden sm:inline">Menu</span>
        </button>

        <Link to="/" className="flex items-center gap-3" aria-label="ScamShield home">
          <ShieldLogo className="h-9 w-9 shrink-0" />
          <span className="text-center leading-none">
            <span className="block font-heading text-xl font-700 font-bold tracking-[0.18em] text-white sm:text-2xl">
              SCAM<span className="text-gold">SHIELD</span>
            </span>
            <span className="mt-1 hidden font-mono text-[10px] tracking-[0.3em] text-cyan-tech sm:block">
              THREAT DETECTION PLATFORM
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <form onSubmit={submitSearch} className="relative hidden md:block">
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SEARCH MODULE..."
              className="w-52 border border-line bg-base-panel py-2 pl-9 pr-3 font-mono text-xs text-neutral-200 placeholder:text-neutral-600 transition-all duration-200 hover:border-cyan-tech/60 hover:shadow-[0_0_14px_-6px_rgba(18,191,192,0.5)] focus:border-cyan-tech focus:outline-none focus:ring-1 focus:ring-cyan-tech/40 focus:shadow-[0_0_20px_-4px_rgba(18,191,192,0.5)] lg:w-64"
              aria-label="Search sections"
            />
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-cyan-tech" />
          </form>
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="border border-line p-2 text-neutral-300 transition-all duration-200 hover:border-cyan-tech hover:text-cyan-tech hover:shadow-[0_0_14px_-6px_rgba(18,191,192,0.5)] md:hidden"
            aria-label="Toggle search"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mobile search bar */}
      {searchOpen && (
        <form onSubmit={submitSearch} className="relative px-4 pb-3 md:hidden">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="SEARCH MODULE..."
            className="input-tech"
            aria-label="Search sections"
            autoFocus
          />
        </form>
      )}

      {/* Row 2: primary nav */}
      <nav className="mx-auto hidden max-w-7xl items-center justify-center gap-1 px-4 pb-1 sm:px-6 md:flex">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} className={navLinkClass} end={item.to === '/'}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Row 3: secondary strip */}
      <div className="border-t border-line-soft bg-base-panel">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6">
          <p className="truncate font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            <span className="text-cyan-tech">SYS</span> · Detection engine {isDemoMode() ? 'DEMO DATA' : 'LIVE API'} · Region: LOCAL NODE
          </p>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 lg:block">
            THINK BEFORE YOU CLICK. STAY AHEAD OF THREATS.
          </p>
        </div>
      </div>

      {/* Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="absolute left-0 top-0 h-full w-72 border-r border-line bg-base-panel p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldLogo className="h-8 w-8" />
                <span className="font-heading text-lg font-bold tracking-[0.18em] text-white">
                  SCAM<span className="text-gold">SHIELD</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="border border-line p-1.5 text-neutral-400 transition-all duration-200 hover:border-threat hover:text-threat"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setDrawerOpen(false)}
                  className={({ isActive }) =>
                    `border-l-2 px-3 py-3 font-label text-sm font-semibold uppercase tracking-widest transition-all duration-200 ${
                      isActive
                        ? 'border-gold bg-gold/10 text-gold'
                        : 'border-line text-neutral-400 hover:border-cyan-tech hover:bg-cyan-tech/5 hover:text-neutral-100 hover:pl-4'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <p className="mt-10 border-t border-line-soft pt-4 font-mono text-[10px] leading-relaxed text-neutral-600">
              V1.0 · FRONTEND BUILD
              <br />
              ENGINE: {isDemoMode() ? 'DEMO SAMPLES' : 'LIVE API'}
            </p>
          </aside>
        </div>
      )}
    </header>
  );
}
