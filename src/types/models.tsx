export type ThinkingFilter = 'all' | 'with' | 'without' | 'configurable';
export type ProviderFilter = 'all' | 'google' | 'openrouter' | 'groq' | 'cerebras' | 'cloudflare' | 'github';
export type LatencyTier = 'Ultra-Fast' | 'Fast' | 'Moderate (Reasoning)';

export type ThinkingType = 'with_thinking' | 'without_thinking' | 'configurable';

export interface FreeTierSpec {
  isFree: boolean;
  requiresCreditCard: boolean;
  rateLimitRPM: number | string;
  dailyLimitRPD: number | string;
  tokenLimitTPM: number | string;
  costPrompt: string;
  costCompletion: string;
  notes: string;
  apiKeySignupUrl: string;
}

export interface ModelCodeSnippet {
  withThinking: string;
  withoutThinking: string;
  fetchEndpoint: string;
  curlCommand: string;
}

export interface AIModel {
  id: string;
  name: string;
  provider: string;
  providerKey: ProviderFilter;
  badge?: string;
  outputType: 'text' | 'text+json' | 'text+code';
  thinkingType: ThinkingType;
  thinkingDescription: string;
  supportsThinkingToggle: boolean;
  thinkingConfigParam?: string;
  noThinkingConfigParam?: string;
  reasoningEffortSupported?: boolean;
  emitsThinkTags?: boolean;
  
  freeTier?: FreeTierSpec;

  contextWindow: number;
  maxOutputTokens: number;
  latencyTier: LatencyTier;
  description: string;
  architecture?: string;
  recommendedUseCases: string[];
  snippet: ModelCodeSnippet;
  isLiveSupported?: boolean; // Can be run live in the app's playground
}

export interface QueryFilterParams {
  search?: string;
  thinking?: ThinkingFilter;
  provider?: ProviderFilter;
  minContext?: number;
  requiresNoCardOnly?: boolean;
  canToggleThinkingOnly?: boolean;
  sortBy?: 'name' | 'context' | 'rpm' | 'speed';
}
