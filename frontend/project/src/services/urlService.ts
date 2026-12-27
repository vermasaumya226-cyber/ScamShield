import type { UrlAnalysis } from '@/types';
import { USE_MOCK, analyzeUrlApi } from './api';
import { mockUrlAnalysis } from './mockService';

export function analyzeUrl(url: string): Promise<UrlAnalysis> {
  if (USE_MOCK) {
    return mockUrlAnalysis(url);
  }
  return analyzeUrlApi(url);
}
