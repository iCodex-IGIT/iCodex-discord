import { describe, expect, it } from 'vitest';
import { PlaceholderPolicyValidator } from '../src/policy/validators/placeholder-policy.validator.js';
describe('policy boundary', () => {
  it('exposes deterministic validation interface', async () =>
    expect(await new PlaceholderPolicyValidator().validate({ input: 'test' })).toEqual({
      status: 'allowed',
    }));
});
