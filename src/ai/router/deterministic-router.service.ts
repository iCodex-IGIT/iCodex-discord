import { Inject, Injectable } from '@nestjs/common';
import { ProviderUnavailableError } from '../../common/errors/application-errors.js';
import {
  LLM_PROVIDERS,
  type LlmProvider,
  type LlmRequest,
  type LlmResponse,
} from '../interfaces/llm-provider.interface.js';
@Injectable()
export class DeterministicRouter {
  constructor(@Inject(LLM_PROVIDERS) private readonly providers: LlmProvider[]) {}
  async generate(request: LlmRequest): Promise<LlmResponse> {
    const candidates = (
      await Promise.all(
        this.providers.map(async (provider) => ({
          provider,
          availability: await provider.getAvailability(),
        })),
      )
    )
      .filter(
        (c) =>
          c.availability.enabled &&
          c.availability.available &&
          (c.availability.requestsRemaining === undefined || c.availability.requestsRemaining > 0),
      )
      .sort(
        (a, b) =>
          a.provider.priority - b.provider.priority ||
          a.provider.name.localeCompare(b.provider.name),
      );
    let last: unknown;
    for (const { provider } of candidates) {
      try {
        return await provider.generate(request);
      } catch (error) {
        last = error;
      }
    }
    throw new ProviderUnavailableError(
      last instanceof Error
        ? 'All configured providers failed'
        : 'No eligible LLM provider is configured',
    );
  }
}
