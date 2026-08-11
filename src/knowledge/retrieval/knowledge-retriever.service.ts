import { Inject, Injectable } from '@nestjs/common';
import type {
  KnowledgeResult,
  KnowledgeRetriever,
  KnowledgeSource,
} from '../interfaces/knowledge-source.interface.js';
import { KNOWLEDGE_SOURCE } from '../interfaces/knowledge-source.interface.js';
@Injectable()
export class SourceBackedKnowledgeRetriever implements KnowledgeRetriever {
  constructor(@Inject(KNOWLEDGE_SOURCE) private readonly source: KnowledgeSource) {}
  retrieve(query: string, topK?: number): Promise<KnowledgeResult[]> {
    return this.source.search(query, topK);
  }
}
