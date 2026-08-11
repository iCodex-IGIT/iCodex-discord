import { Module } from '@nestjs/common';
import { AiModule } from './ai/ai.module.js';
import { CommonModule } from './common/common.module.js';
import { CommandsModule } from './commands/commands.module.js';
import { ConfigModule } from './config/config.module.js';
import { DiscordModule } from './discord/discord.module.js';
import { KnowledgeModule } from './knowledge/knowledge.module.js';
import { PolicyModule } from './policy/policy.module.js';

@Module({
  imports: [
    CommonModule,
    ConfigModule,
    KnowledgeModule,
    PolicyModule,
    AiModule,
    CommandsModule,
    DiscordModule,
  ],
})
export class AppModule {}
