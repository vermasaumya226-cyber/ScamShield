export type Prediction = 'safe' | 'suspicious' | 'phishing';
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type MessageType = 'sms' | 'email';
export type ScanType = 'message' | 'url';

export interface AnalysisResult {
  prediction: Prediction;
  risk_level: RiskLevel;
  confidence: number | null;
  explanation: string;
  suspicious_terms: string[];
  suspicious_features: string[];
  timestamp: string;
}

export interface MessageAnalysis extends AnalysisResult {
  message_type: MessageType;
}

export interface UrlAnalysis extends AnalysisResult {
  url: string;
  url_length: number | null;
}

export interface HistoryRecord {
  id: string;
  scan_type: ScanType;
  /** For URL scans, the submitted URL; for message scans, a short subject preview. */
  title: string;
  prediction: Prediction;
  risk_level: RiskLevel;
  confidence: number | null;
  timestamp: string;
  detail: string;
}

export interface ScanStats {
  totalScans: number;
  safeScans: number;
  suspiciousScans: number;
  phishingDetected: number;
}

export interface ApiError {
  kind: 'network' | 'http' | 'invalid_response' | 'validation';
  message: string;
  status?: number;
}
