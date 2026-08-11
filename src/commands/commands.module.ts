import { Module } from '@nestjs/common';
import { BOT_COMMANDS } from './command.interface.js';
import { CommandRegistry } from './command-registry.service.js';
import { HealthCommand } from './health.command.js';
import { AiModule } from '../ai/ai.module.js';
import { AskCommand } from './ask.command.js';
@Module({
  imports: [AiModule],
  providers: [
    HealthCommand,
    AskCommand,
    {
      provide: BOT_COMMANDS,
      useFactory: (health: HealthCommand, ask: AskCommand) => [health, ask],
      inject: [HealthCommand, AskCommand],
    },
    CommandRegistry,
  ],
  exports: [CommandRegistry],
})
export class CommandsModule {}
