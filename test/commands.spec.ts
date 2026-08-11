import { describe, expect, it, vi } from 'vitest';
import { CommandRegistry } from '../src/commands/command-registry.service.js';
describe('command registry', () => {
  it('dispatches a command through its application-level context', async () => {
    const execute = vi.fn();
    const registry = new CommandRegistry([{ name: 'sample', description: 'sample', execute }]);
    const context = { interactionId: 'i', userId: 'u', reply: vi.fn() };
    await expect(registry.execute('sample', context)).resolves.toBe(true);
    expect(execute).toHaveBeenCalledWith(context);
  });
});
