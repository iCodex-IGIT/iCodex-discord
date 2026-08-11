import { ProviderError, ProviderUnavailableError } from '../../common/errors/application-errors.js';
import type {
  LlmProvider,
  LlmRequest,
  LlmResponse,
  ModelInfo,
  ProviderAvailability,
} from '../interfaces/llm-provider.interface.js';

export abstract class HttpProvider implements LlmProvider {
  abstract readonly name: string;
  abstract readonly model: ModelInfo;
  abstract readonly priority: number;
  constructor(
    protected readonly apiKey: string | undefined,
    private readonly endpoint: string,
  ) {}
  async getAvailability(): Promise<ProviderAvailability> {
    return this.apiKey
      ? { enabled: true, available: true }
      : { enabled: false, available: false, reason: 'Not configured' };
  }
  async generate(request: LlmRequest): Promise<LlmResponse> {
    if (!this.apiKey) throw new ProviderUnavailableError(`${this.name} is not configured`);
    let response: Response;
    try {
      response = await fetch(this.endpoint, {
        method: 'POST',
        headers: this.headers(),
        body: JSON.stringify(this.body(request)),
        signal: AbortSignal.timeout(15_000),
      });
    } catch {
      throw new ProviderError(`${this.name} network failure`, 'retryable');
    }
    if (response.status === 401 || response.status === 403)
      throw new ProviderError(`${this.name} authentication failure`, 'authentication');
    if (response.status === 429) throw new ProviderError(`${this.name} rate limited`, 'retryable');
    if (!response.ok)
      throw new ProviderError(
        `${this.name} upstream failure`,
        response.status >= 500 ? 'retryable' : 'invalid_request',
      );
    const content = this.extract((await response.json()) as unknown);
    if (!content) throw new ProviderError(`${this.name} malformed response`, 'malformed_response');
    return { content, model: this.model };
  }
  protected headers(): Record<string, string> {
    return { Authorization: `Bearer ${this.apiKey}`, 'Content-Type': 'application/json' };
  }
  protected body(request: LlmRequest): unknown {
    return {
      model: this.model.id,
      messages: [{ role: 'user', content: request.prompt }],
      max_tokens: request.maxTokens ?? 500,
    };
  }
  protected extract(payload: unknown): string | undefined {
    const value = payload as { choices?: Array<{ message?: { content?: string } }> };
    return value.choices?.[0]?.message?.content?.trim();
  }
}
