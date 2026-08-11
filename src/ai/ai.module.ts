import { Module } from '@nestjs/common';
import { ConfigService } from '../config/config.service.js';
import { KnowledgeModule } from '../knowledge/knowledge.module.js';
import { PolicyModule } from '../policy/policy.module.js';
import { LLM_PROVIDERS } from './interfaces/llm-provider.interface.js';
import { GeminiProvider } from './providers/gemini.provider.js';
import { GroqProvider } from './providers/groq.provider.js';
import { CerebrasProvider } from './providers/cerebras.provider.js';
import { OpenRouterProvider } from './providers/openrouter.provider.js';
import { DeterministicRouter } from './router/deterministic-router.service.js';
import { QnaService } from './qna/qna.service.js';
import { ResponseValidator } from './qna/response-validator.service.js';
@Module({
  imports: [KnowledgeModule, PolicyModule],
  providers: [
    {
      provide: LLM_PROVIDERS,
      useFactory: (config: ConfigService) => [
        new GeminiProvider(config.environment.GEMINI_API_KEY),
        new GroqProvider(config.environment.GROQ_API_KEY),
        new CerebrasProvider(config.environment.CEREBRAS_API_KEY),
        new OpenRouterProvider(config.environment.OPENROUTER_API_KEY),
      ],
      inject: [ConfigService],
    },
    DeterministicRouter,
    ResponseValidator,
    QnaService,
  ],
  exports: [QnaService, DeterministicRouter],
})
export class AiModule {}
