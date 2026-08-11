import type {
  LlmProvider,
  LlmRequest,
  LlmResponse,
  ModelInfo,
  ProviderAvailability,
} from '../interfaces/llm-provider.interface.js';

/** Development-only deterministic provider. Never register this in production. */
export class MockProvider implements LlmProvider {
  readonly name = 'mock';
  readonly priority = -100;
  readonly model: ModelInfo = {
    id: 'development-stub',
    provider: this.name,
    capabilities: { reasoning: false, toolUse: false, structuredOutput: false },
  };

  async getAvailability(): Promise<ProviderAvailability> {
    return { enabled: true, available: true, reason: 'Development stub' };
  }

  async generate(request: LlmRequest): Promise<LlmResponse> {
    const match = request.prompt.match(/\[[^\]]+\]\s+([^\n]+)/);
    return {
      content: match?.[1] ?? 'Information is unavailable in the configured knowledge.',
      model: this.model,
    };
  }
}
