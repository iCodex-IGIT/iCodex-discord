import { Injectable } from '@nestjs/common';
import type { BotCommand, CommandContext } from './command.interface.js';
/** Development-only verification command; replace or remove as product commands arrive. */
@Injectable()
export class HealthCommand implements BotCommand {
  readonly name = 'health';
  readonly description = 'Verify that the bot is online.';
  async execute(context: CommandContext): Promise<void> {
    await context.reply('ok');
  }
}
