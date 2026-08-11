import { describe, expect, it } from 'vitest';
import { GeminiProvider } from '../src/ai/providers/placeholder-providers.js';
describe('LLM provider boundary', () => {
  it('reports placeholder providers as unavailable', async () =>
    expect(await new GeminiProvider().getAvailability()).toMatchObject({ available: false }));
});
