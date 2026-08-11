import type { ModelInfo } from '../interfaces/llm-provider.interface.js';
import { HttpProvider } from './http-provider.js';
export class OpenRouterProvider extends HttpProvider {
  readonly name = 'openrouter';
  readonly priority = 40;
  readonly model: ModelInfo = {
    id: 'meta-llama/llama-3.3-70b-instruct:free',
    provider: this.name,
    capabilities: { reasoning: true, toolUse: false, structuredOutput: false },
  };
  constructor(key?: string, model?: string) {
    super(key, 'https://openrouter.ai/api/v1/chat/completions');
    if (model) this.model.id = model;
  }
}
