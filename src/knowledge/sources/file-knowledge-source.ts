import { Injectable, OnModuleInit } from '@nestjs/common';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { KnowledgeRetrievalError } from '../../common/errors/application-errors.js';
import { knowledgeRecordSchema } from '../schemas/knowledge.schema.js';
import type {
  KnowledgeDocument,
  KnowledgeResult,
  KnowledgeSource,
} from '../interfaces/knowledge-source.interface.js';
const tokens = (value: string): string[] => value.toLowerCase().match(/[a-z0-9]+/g) ?? [];
@Injectable()
export class FileKnowledgeSource implements KnowledgeSource, OnModuleInit {
  private records: KnowledgeDocument[] = [];
  get documents(): readonly KnowledgeDocument[] {
    return this.records;
  }
  constructor(private readonly root = join(process.cwd(), 'knowledge')) {}
  async onModuleInit(): Promise<void> {
    await this.load();
  }
  async load(): Promise<void> {
    const records: KnowledgeDocument[] = [];
    const ids = new Set<string>();
    for (const folder of ['facts', 'faq', 'policies'] as string[]) {
      let files: string[];
      try {
        files = await readdir(join(this.root, folder));
      } catch (error) {
        throw new KnowledgeRetrievalError(
          `Cannot read knowledge/${folder}: ${error instanceof Error ? error.message : 'unknown error'}`,
        );
      }
      for (const file of files.filter((f) => f.endsWith('.json'))) {
        const path = join(this.root, folder, file);
        let payload: unknown;
        try {
          payload = JSON.parse(await readFile(path, 'utf8'));
        } catch {
          throw new KnowledgeRetrievalError(`Invalid JSON knowledge file: ${path}`);
        }
        const list = Array.isArray(payload) ? payload : [payload];
        for (const item of list) {
          const parsed = knowledgeRecordSchema.safeParse(item);
          if (!parsed.success)
            throw new KnowledgeRetrievalError(
              `Invalid knowledge record in ${path}: ${parsed.error.issues[0]?.message}`,
            );
          if (ids.has(parsed.data.id))
            throw new KnowledgeRetrievalError(`Duplicate knowledge ID: ${parsed.data.id}`);
          ids.add(parsed.data.id);
          records.push({ ...parsed.data, source: path });
        }
      }
    }
    this.records = records;
  }
  async search(query: string, topK = 3): Promise<KnowledgeResult[]> {
    const q = tokens(query);
    if (!q.length) return [];
    return this.records
      .map((document) => {
        const text = tokens(
          [document.topic, document.content, document.question ?? '', document.answer ?? ''].join(
            ' ',
          ),
        );
        const tf = q.reduce((sum, t) => sum + text.filter((x) => x === t).length, 0);
        const matches = q.filter((t) => text.includes(t)).length;
        const score = matches ? matches / q.length + tf / Math.max(text.length, 1) : 0;
        return { document, score, excerpt: document.content };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.document.id.localeCompare(b.document.id))
      .slice(0, topK);
  }
}
