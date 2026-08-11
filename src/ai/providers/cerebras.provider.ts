import type { ModelInfo } from '../interfaces/llm-provider.interface.js';
import { HttpProvider } from './http-provider.js';
export class CerebrasProvider extends HttpProvider {
  readonly name = 'cerebras';
  readonly priority = 10;
  readonly model: ModelInfo = {
    id: 'llama-3.3-70b',
    provider: this.name,
    capabilities: { reasoning: true, toolUse: false, structuredOutput: false },
  };
  constructor(key?: string, model?: string) {
    super(key, 'https://api.cerebras.ai/v1/chat/completions');
    if (model) this.model.id = model;
  }
}
