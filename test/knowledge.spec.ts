import { describe, expect, it } from 'vitest';
import { FileKnowledgeSource } from '../src/knowledge/sources/file-knowledge-source.js';
describe('knowledge boundary', () => {
  it('ranks relevant file-backed facts', async () => {
    const source = new FileKnowledgeSource();
    await source.load();
    expect((await source.search('coding workshops'))[0]?.document.id).toBe(
      'example.club.workshops',
    );
  });
});
