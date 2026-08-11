import { Module } from '@nestjs/common';
import { KNOWLEDGE_SOURCE } from './interfaces/knowledge-source.interface.js';
import { SourceBackedKnowledgeRetriever } from './retrieval/knowledge-retriever.service.js';
import { FileKnowledgeSource } from './sources/file-knowledge-source.js';
@Module({
  providers: [
    { provide: KNOWLEDGE_SOURCE, useFactory: () => new FileKnowledgeSource() },
    SourceBackedKnowledgeRetriever,
  ],
  exports: [SourceBackedKnowledgeRetriever],
})
export class KnowledgeModule {}
