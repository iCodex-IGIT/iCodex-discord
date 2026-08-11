import { Inject, Injectable } from '@nestjs/common';
import type { BotCommand, CommandContext } from './command.interface.js';
import { BOT_COMMANDS } from './command.interface.js';

@Injectable()
export class CommandRegistry {
  constructor(@Inject(BOT_COMMANDS) private readonly commands: BotCommand[]) {}
  get definitions(): readonly Pick<BotCommand, 'name' | 'description'>[] {
    return this.commands;
  }
  async execute(name: string, context: CommandContext): Promise<boolean> {
    const command = this.commands.find((candidate) => candidate.name === name);
    if (!command) return false;
    await command.execute(context);
    return true;
  }
}
