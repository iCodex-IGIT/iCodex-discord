export type KnowledgeType = 'fact' | 'faq' | 'policy';
export interface KnowledgeDocument {
  id: string;
  type: KnowledgeType;
  topic: string;
  content: string;
  question?: string;
  answer?: string;
  source: string;
}
export interface KnowledgeResult {
  document: KnowledgeDocument;
  score: number;
  excerpt: string;
}
export interface KnowledgeSource {
  search(query: string, topK?: number): Promise<KnowledgeResult[]>;
  readonly documents: readonly KnowledgeDocument[];
}
export interface KnowledgeRetriever {
  retrieve(query: string, topK?: number): Promise<KnowledgeResult[]>;
}
export const KNOWLEDGE_SOURCE = Symbol('KNOWLEDGE_SOURCE');
