import type { MessageAnalysis, MessageType } from '@/types';
import { USE_MOCK, analyzeMessageApi } from './api';
import { mockMessageAnalysis } from './mockService';

export function analyzeMessage(text: string, messageType: MessageType): Promise<MessageAnalysis> {
  if (USE_MOCK) {
    return mockMessageAnalysis(text, messageType);
  }
  return analyzeMessageApi(text, messageType);
}
