import type { ModelInfo } from '../interfaces/llm-provider.interface.js';
import { HttpProvider } from './http-provider.js';
export class GroqProvider extends HttpProvider {
  readonly name = 'groq';
  readonly priority = 20;
  readonly model: ModelInfo = {
    id: 'llama-3.3-70b-versatile',
    provider: this.name,
    capabilities: { reasoning: true, toolUse: false, structuredOutput: false },
  };
  constructor(key?: string, model?: string) {
    super(key, 'https://api.groq.com/openai/v1/chat/completions');
    if (model) this.model.id = model;
  }
}
