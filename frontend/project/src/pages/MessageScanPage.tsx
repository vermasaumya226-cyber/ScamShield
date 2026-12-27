import { useState } from 'react';
import { Eraser, ScanSearch, Mail, MessageSquare } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Analyzing, ErrorPanel, ResultCard } from '@/components/scanFeedback';
import { analyzeMessage } from '@/services/messageService';
import { USE_MOCK } from '@/services/api';
import type { ApiError, MessageAnalysis, MessageType } from '@/types';

const MAX_CHARS = 4000;

const SAMPLES: Array<{ type: MessageType; text: string }> = [
  {
    type: 'sms',
    text: 'CONGRATULATIONS! Your number won $2,500,000 USD in the international lottery. Send your name, address and bank details within 24 hours to claim your prize.',
  },
  {
    type: 'email',
    text: 'Dear Customer, unusual activity was detected. Verify your account immediately at secure-bank-verify.info and confirm your password and card number, or your account will be suspended within 12 hours.',
  },
  {
    type: 'sms',
    text: 'Hey, the team lunch is at 1pm tomorrow at the usual place. Let me know if you are joining!',
  },
];

function HighlightedText({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <p className="font-mono text-sm leading-relaxed text-neutral-300">{text}</p>;
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);
  return (
    <p className="font-mono text-sm leading-relaxed text-neutral-300">
      {parts.map((part, i) =>
        regex.test(part) && terms.some((t) => t.toLowerCase() === part.toLowerCase()) ? (
          <mark key={i} className="bg-threat/25 text-threat underline decoration-threat/60 underline-offset-2">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </p>
  );
}

export function MessageScanPage() {
  const [messageType, setMessageType] = useState<MessageType>('sms');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MessageAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [validation, setValidation] = useState<string | null>(null);

  const charsLeft = MAX_CHARS - text.length;

  const runAnalysis = async () => {
    setValidation(null);
    setError(null);
    setResult(null);

    if (text.trim().length === 0) {
      setValidation('Please paste or type a message to analyze.');
      return;
    }
    if (text.trim().length < 10) {
      setValidation('The message is too short to analyze — provide at least 10 characters.');
      return;
    }

    setLoading(true);
    try {
      const res = await analyzeMessage(text.trim(), messageType);
      setResult(res);
    } catch (e) {
      const apiError = e as ApiError;
      setError(
        apiError?.message ??
          'Something went wrong while analyzing the message. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setText('');
    setResult(null);
    setError(null);
    setValidation(null);
    setLoading(false);
  };

  return (
    <div>
      <PageHeader
        kicker="Module 01 · Message Analysis"
        title="Message & Email Scanner"
        description="Paste a suspicious SMS or email body. The engine classifies it as Safe, Suspicious or Phishing and explains the patterns it found."
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2">
        {/* INPUT PANEL */}
        <section className="panel corner-frame p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold uppercase tracking-wide text-white">
              Input
            </h2>
            {USE_MOCK && (
              <span className="border border-gold/40 bg-gold/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-gold">
                Demo Mode · Sample Results
              </span>
            )}
          </div>

          <fieldset className="mt-5">
            <legend className="label-tech mb-2">Message Type</legend>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  ['sms', 'SMS', MessageSquare],
                  ['email', 'Email', Mail],
                ] as const
              ).map(([value, label, Icon]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setMessageType(value)}
                  aria-pressed={messageType === value}
                  className={`flex items-center justify-center gap-2 border px-4 py-3 font-label text-sm font-bold uppercase tracking-widest transition-colors ${
                    messageType === value
                      ? 'border-gold bg-gold/10 text-gold'
                      : 'border-line text-neutral-400 hover:border-line-bright hover:text-neutral-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-5">
            <label htmlFor="message-input" className="label-tech">
              Message Content
            </label>
            <textarea
              id="message-input"
              value={text}
              onChange={(e) => {
                setText(e.target.value.slice(0, MAX_CHARS));
                setValidation(null);
              }}
              rows={9}
              placeholder={messageType === 'sms' ? 'Paste the SMS text here...' : 'Paste the email body here...'}
              className="input-tech mt-2 resize-y"
              aria-invalid={Boolean(validation)}
            />
            <div className="mt-1.5 flex items-center justify-between">
              <p
                className={`font-mono text-[11px] ${
                  charsLeft < 200 ? 'text-warn' : 'text-neutral-600'
                }`}
              >
                {text.length} / {MAX_CHARS} characters · {charsLeft} remaining
              </p>
              {validation && <p className="text-xs text-threat">{validation}</p>}
            </div>
          </div>

          <div className="mt-4">
            <p className="label-tech">Load A Sample</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SAMPLES.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setText(s.text);
                    setMessageType(s.type);
                    setValidation(null);
                    setResult(null);
                    setError(null);
                  }}
                  className="border border-line px-3 py-1.5 font-mono text-[11px] text-neutral-400 transition-all duration-200 hover:border-cyan-tech hover:bg-cyan-tech/5 hover:text-cyan-tech"
                >
                  SAMPLE {i + 1} ({s.type.toUpperCase()})
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-line-soft pt-5">
            <button type="button" onClick={runAnalysis} disabled={loading} className="btn-primary">
              <ScanSearch className="h-4 w-4" />
              {loading ? 'Analyzing...' : 'Analyze Message'}
            </button>
            <button type="button" onClick={reset} disabled={loading} className="btn-ghost">
              <Eraser className="h-4 w-4" />
              Clear
            </button>
          </div>
        </section>

        {/* RESULT PANEL */}
        <section aria-live="polite">
          {loading && <Analyzing kind="message" />}

          {!loading && error && <ErrorPanel message={error} onRetry={runAnalysis} />}

          {!loading && !error && !result && (
            <div className="panel flex h-full min-h-[320px] flex-col items-center justify-center border-dashed p-10 text-center">
              <ScanSearch className="h-10 w-10 text-line-bright" />
              <p className="mt-4 font-heading text-lg font-semibold uppercase tracking-wide text-neutral-400">
                Awaiting Input
              </p>
              <p className="mt-2 max-w-xs text-sm text-neutral-500">
                Paste a message on the left and run the analysis. Your text is scanned for scam
                patterns like urgency, payment demands and credential requests.
              </p>
            </div>
          )}

          {!loading && !error && result && (
            <ResultCard
              prediction={result.prediction}
              riskLevel={result.risk_level}
              confidence={result.confidence}
              explanation={result.explanation}
              suspiciousTerms={result.suspicious_terms}
              timestamp={result.timestamp}
              onScanAgain={reset}
            >
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="label-tech">Submitted {messageType.toUpperCase()}</span>
                </div>
                <div className="mt-2 max-h-48 overflow-y-auto border border-line-soft bg-base p-3">
                  <HighlightedText text={text.trim()} terms={result.suspicious_terms} />
                </div>
              </div>
            </ResultCard>
          )}
        </section>
      </div>
    </div>
  );
}
