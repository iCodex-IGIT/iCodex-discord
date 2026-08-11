import { describe, expect, it } from 'vitest';
import { environmentSchema } from '../src/config/schemas/environment.schema.js';
describe('environment schema', () => {
  it('permits booting without provider or Discord credentials', () =>
    expect(environmentSchema.parse({ NODE_ENV: 'test' }).NODE_ENV).toBe('test'));
  it('rejects an invalid environment', () =>
    expect(() => environmentSchema.parse({ NODE_ENV: 'invalid' })).toThrow());
});
