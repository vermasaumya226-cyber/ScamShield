import type { HistoryRecord, MessageAnalysis, UrlAnalysis } from '@/types';

const MESSAGE_SAMPLES: Array<{
  subject: string;
  text: string;
  type: 'sms' | 'email';
}> = [
  {
    subject: 'SMS: Prize claim request',
    type: 'sms',
    text: 'CONGRATULATIONS! You have won a $2,500,000 USD in our international lottery program. Send your name, address and bank details to claim your prize within 24 hours.',
  },
  {
    subject: 'SMS: Package delivery notice',
    type: 'sms',
    text: 'Hi! Your package from FedEx is waiting. Please confirm delivery by visiting track-parcel-9921.info and paying a $1.99 release fee.',
  },
  {
    subject: 'Email: Account verification',
    type: 'email',
    text: 'Dear Customer, we detected unusual activity in your account. Your account will be permanently suspended within 12 hours unless you verify your identity immediately by clicking the secure link below and entering your password and card number.',
  },
  {
    subject: 'Email: Team meeting notes',
    type: 'email',
    text: 'Hi, sharing the meeting notes from today. The sprint review moved to Thursday at 3pm. Let me know if you can join or send your updates before then.',
  },
  {
    subject: 'SMS: Job offer advance fee',
    type: 'sms',
    text: 'Dear Candidate, you are selected for a remote part-time job with our company. Earn $900/day easily from home. To receive your joining kit, pay a small registration fee of $149 first.',
  },
  {
    subject: 'Email: Subscription receipt',
    type: 'email',
    text: 'Your subscription receipt for this month is attached. The next billing date is the 14th. Reply to this email if you have questions about your invoice.',
  },
];

const URL_SAMPLES: Array<{ url: string; note: string }> = [
  { url: 'https://secure-paypal-verify.com/account/login?redirect=session', note: 'credential harvesting' },
  { url: 'http://192.168.44.7:8080/otp/confirm.php?token=ZK92', note: 'IP host with OTP page' },
  { url: 'https://prize-winner-claim.net/lottery/form?id=8812', note: 'lottery claim page' },
  { url: 'https://github.com/scamshield/scamshield', note: 'normal repository link' },
  { url: 'https://www.wikipedia.org/', note: 'normal reference site' },
  { url: 'http://job-update-quick-hiring.top/apply?fee=149', note: 'fee-charging job portal' },
];

function hashSeed(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) >>> 0;
  }
  return h;
}

function pick<T>(items: T[], seed: number): T {
  return items[seed % items.length];
}

function delayed<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

const SUSPICIOUS_TERMS: Record<string, string[]> = {
  money: ['$', 'USD', 'cash', 'prize'],
  urgency: ['urgent', 'immediately', 'within 24 hours', 'act now', 'expires'],
  phishing: ['verify', 'account', 'suspended', 'password', 'confirm'],
  contact: ['click the link', 'call', 'reply'],
};

function deriveMockMessage(text: string, type: 'sms' | 'email', seed: number): MessageAnalysis {
  const lower = text.toLowerCase();
  const hitGroups = Object.entries(SUSPICIOUS_TERMS)
    .filter(([, terms]) => terms.some((t) => lower.includes(t)))
    .map(([group]) => group);

  const hitCount = hitGroups.length;
  const tooLongSms = type === 'sms' && text.length > 200;
  const hasLink = /(https?:\/\/|www\.|\w+\.(?:com|net|info|top|xyz))/i.test(text);
  const hasCurrency = /\$\s?\d|usd|₹|€|£/i.test(text);
  const hasUrgency = hitGroups.includes('urgency');
  const hasCreds = hitGroups.includes('phishing');
  const hasPayment = /fee|payment|pay|registration charge/i.test(lower) && hasCurrency;

  let prediction: MessageAnalysis['prediction'];
  if ((hitCount >= 2 && (hasLink || hasCurrency)) || hitCount >= 3) {
    prediction = 'phishing';
  } else if (hitCount >= 1 || tooLongSms) {
    prediction = 'suspicious';
  } else {
    prediction = 'safe';
  }

  const riskLevel: MessageAnalysis['risk_level'] =
    prediction === 'phishing' ? 'critical' : prediction === 'suspicious' ? 'medium' : 'low';
  const confidence =
    prediction === 'safe' ? 0.94 + (seed % 6) / 100 : 0.72 + ((seed + hitCount) % 22) / 100;

  const matchedTerms = Object.values(SUSPICIOUS_TERMS)
    .flat()
    .filter((t) => lower.includes(t));

  const features: string[] = [];
  if (hasUrgency) features.push('Urgency / deadline pressure language');
  if (hasCurrency) features.push('Monetary offer or amount mentioned');
  if (hasLink) features.push('Embedded or shortened link reference');
  if (hasCreds) features.push('Credential / account detail request');
  if (hasPayment) features.push('Advance payment request');
  if (tooLongSms) features.push('Unusually long message for SMS channel');

  const explanation =
    prediction === 'phishing'
      ? `The message combines ${hitCount} high-risk scam patterns (e.g. ${features.slice(0, 2).join(' and ').toLowerCase()}). Legitimate senders rarely demand credentials, payment or urgent action through bulk SMS/email. This closely matches known fraud templates.`
      : prediction === 'suspicious'
        ? `The message shows some patterns common in scam attempts (${features.length ? features[0].toLowerCase() : 'unusual formatting'}), but not enough for a definitive phishing verdict. Treat links and payment requests with caution.`
        : 'No strong scam indicators were found. The language and structure are consistent with ordinary personal or business communication.';

  return {
    prediction,
    risk_level: riskLevel,
    confidence: Math.round(confidence * 100) / 100,
    explanation,
    suspicious_terms: prediction === 'safe' ? [] : matchedTerms.slice(0, 8),
    suspicious_features: features,
    timestamp: new Date().toISOString(),
    message_type: type,
  };
}

function deriveMockUrl(url: string, seed: number): UrlAnalysis {
  const lower = url.toLowerCase();
  const suspiciousTld = /\.(top|xyz|info|tk|ml|ga|click|loan|review)\b/.test(lower) || /\.(top|xyz|info|tk|ml|ga|click|loan|review)(\/|$|\?)/.test(lower);
  const hasIpHost = /https?:\/\/\d{1,3}(\.\d{1,3}){3}/.test(lower);
  const manySymbols = (url.match(/[-_.~%=@&+]/g) ?? []).length >= 6;
  const credentialWords = /(login|verify|secure|account|update|confirm|bank|paypal|wallet|otp)/i.test(lower);
  const brandLookalike = /(paypa1|g00gle|amaz0n|faceb00k|micros0ft|app1e|arnazon)/i.test(lower);
  const noHttps = !lower.startsWith('https://');
  const longUrl = url.length > 75;
  const subdomainDepth = (url.replace(/^https?:\/\//, '').split('.')[0] ?? '').length > 20;

  const signals = [
    suspiciousTld,
    hasIpHost,
    credentialWords,
    brandLookalike,
    noHttps,
    longUrl,
    subdomainDepth,
    manySymbols,
  ].filter(Boolean).length;

  let prediction: UrlAnalysis['prediction'];
  if (signals >= 3 || hasIpHost || brandLookalike) {
    prediction = 'phishing';
  } else if (signals >= 1) {
    prediction = 'suspicious';
  } else {
    prediction = 'safe';
  }

  const featureList: string[] = [];
  if (suspiciousTld) featureList.push('High-risk top-level domain');
  if (hasIpHost) featureList.push('Raw IP address used as host');
  if (credentialWords) featureList.push('Credential-related keywords in path');
  if (brandLookalike) featureList.push('Brand name lookalike spelling');
  if (noHttps) featureList.push('No TLS encryption (plain HTTP)');
  if (longUrl) featureList.push(`Long URL (${url.length} characters)`);
  if (subdomainDepth) featureList.push('Abnormally long primary subdomain');
  if (manySymbols) featureList.push('Excessive special characters / encoding');

  const riskLevel: UrlAnalysis['risk_level'] =
    prediction === 'phishing' ? 'critical' : prediction === 'suspicious' ? 'medium' : 'low';
  const confidence = prediction === 'safe' ? 0.93 : 0.7 + ((seed + signals) % 26) / 100;

  const explanation =
    prediction === 'phishing'
      ? `The URL structure strongly resembles known phishing infrastructure (${featureList.slice(0, 3).join(', ').toLowerCase()}). It is designed to imitate a trusted service and harvest credentials. Do not open or submit any information to this address.`
      : prediction === 'suspicious'
        ? `The URL shows a mild risk signal (${featureList[0]?.toLowerCase() ?? 'unusual structure'}), which can also occur on legitimate sites. Verify the sender before interacting with it.`
        : 'The domain, protocol and structure show no common phishing characteristics. This appears to be a normal web address.';

  return {
    prediction,
    risk_level: riskLevel,
    confidence: Math.round(confidence * 100) / 100,
    explanation,
    suspicious_terms: [],
    suspicious_features: featureList,
    timestamp: new Date().toISOString(),
    url,
    url_length: url.length,
  };
}

export function mockMessageAnalysis(text: string, type: 'sms' | 'email'): Promise<MessageAnalysis> {
  const seed = hashSeed(text + type);
  return delayed(deriveMockMessage(text, type, seed), 1400 + (seed % 700));
}

export function mockUrlAnalysis(url: string): Promise<UrlAnalysis> {
  const seed = hashSeed(url);
  return delayed(deriveMockUrl(url, seed), 1200 + (seed % 700));
}

export function mockHistory(): Promise<HistoryRecord[]> {
  const messageRecords: HistoryRecord[] = MESSAGE_SAMPLES.map((sample, i) => {
    const seed = hashSeed(sample.text + sample.type);
    const result = deriveMockMessage(sample.text, sample.type, seed);
    return {
      id: `hist-msg-${i + 1}`,
      scan_type: 'message' as const,
      title: sample.subject,
      prediction: result.prediction,
      risk_level: result.risk_level,
      confidence: result.confidence,
      timestamp: new Date(Date.now() - (i + 1) * 3.4 * 3600 * 1000).toISOString(),
      detail: result.explanation,
    };
  });

  const urlRecords: HistoryRecord[] = URL_SAMPLES.map((sample, i) => {
    const seed = hashSeed(sample.url);
    const result = deriveMockUrl(sample.url, seed);
    return {
      id: `hist-url-${i + 1}`,
      scan_type: 'url' as const,
      title: sample.url,
      prediction: result.prediction,
      risk_level: result.risk_level,
      confidence: result.confidence,
      timestamp: new Date(Date.now() - (i + 1) * 4.1 * 3600 * 1000).toISOString(),
      detail: result.explanation,
    };
  });

  const all = [...messageRecords, ...urlRecords].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
  return delayed(all, 350);
}

export const mockMessageSamples = MESSAGE_SAMPLES;
export const mockUrlSamples = URL_SAMPLES;
export { pick };
