import type { LlmRequest, ModelInfo } from '../interfaces/llm-provider.interface.js';
import { HttpProvider } from './http-provider.js';
export class GeminiProvider extends HttpProvider {
  readonly name = 'gemini';
  readonly priority = 30;
  readonly model: ModelInfo = {
    id: 'gemini-2.0-flash',
    provider: this.name,
    capabilities: { reasoning: true, toolUse: false, structuredOutput: false },
  };
  constructor(key?: string, model?: string) {
    super(
      key,
      `https://generativelanguage.googleapis.com/v1beta/models/${model ?? 'gemini-2.0-flash'}:generateContent?key=${key ?? ''}`,
    );
    if (model) this.model.id = model;
  }
  protected headers(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }
  protected body(request: LlmRequest): unknown {
    return {
      contents: [{ parts: [{ text: request.prompt }] }],
      generationConfig: { maxOutputTokens: request.maxTokens ?? 500 },
    };
  }
  protected extract(payload: unknown): string | undefined {
    return (
      payload as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }
    ).candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  }
}
