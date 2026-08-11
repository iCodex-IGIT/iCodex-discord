export interface ModelCapabilities {
  reasoning: boolean;
  toolUse: boolean;
  structuredOutput: boolean;
  maxContextTokens?: number;
}
export interface ModelInfo {
  id: string;
  provider: string;
  capabilities: ModelCapabilities;
}
export interface LlmRequest {
  prompt: string;
  maxTokens?: number;
  requiredCapabilities?: Partial<ModelCapabilities>;
}
export interface UsageInfo {
  inputTokens?: number;
  outputTokens?: number;
}
export interface LlmResponse {
  content: string;
  model: ModelInfo;
  usage?: UsageInfo;
}
export interface ProviderAvailability {
  enabled: boolean;
  available: boolean;
  requestsRemaining?: number;
  resetAt?: Date;
  reason?: string;
}
export interface LlmProvider {
  readonly name: string;
  readonly model: ModelInfo;
  readonly priority: number;
  generate(request: LlmRequest): Promise<LlmResponse>;
  getAvailability(): Promise<ProviderAvailability>;
}
export const LLM_PROVIDERS = Symbol('LLM_PROVIDERS');
