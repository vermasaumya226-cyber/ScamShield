import type {
  ApiError,
  MessageAnalysis,
  MessageType,
  UrlAnalysis,
} from '@/types';

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000').replace(/\/+$/, '');

export const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? 'true').toLowerCase() === 'true';

export const isDemoMode = (): boolean => USE_MOCK;

const ENDPOINTS = {
  analyzeMessage: '/api/v1/analyze/message',
  analyzeUrl: '/api/v1/analyze/url',
} as const;

export { ENDPOINTS };

export async function requestJson<T>(path: string, body: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    return Promise.reject(<ApiError>{
      kind: 'network',
      message: `Could not reach the analysis server at ${API_BASE_URL}. Verify the backend is running and CORS is enabled.`,
    });
  }

  if (!response.ok) {
    return Promise.reject(<ApiError>{
      kind: 'http',
      status: response.status,
      message: `Analysis server returned HTTP ${response.status} (${response.statusText || 'error'}).`,
    });
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    return Promise.reject(<ApiError>{
      kind: 'invalid_response',
      message: 'Analysis server returned a response that is not valid JSON.',
    });
  }

  if (typeof data !== 'object' || data === null || !('prediction' in data)) {
    return Promise.reject(<ApiError>{
      kind: 'invalid_response',
      message: 'Analysis server response is missing the required "prediction" field.',
    });
  }

  return data as T;
}

export const analyzeMessageApi = (text: string, messageType: MessageType) =>
  requestJson<MessageAnalysis>(ENDPOINTS.analyzeMessage, { text, message_type: messageType });

export const analyzeUrlApi = (url: string) =>
  requestJson<UrlAnalysis>(ENDPOINTS.analyzeUrl, { url });
