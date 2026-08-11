import { Module } from '@nestjs/common';
import { CommandsModule } from '../commands/commands.module.js';
import { DiscordClient } from './discord.client.js';
import { DiscordCommandRegistrar } from './discord-command-registrar.js';
@Module({ imports: [CommandsModule], providers: [DiscordClient, DiscordCommandRegistrar] })
export class DiscordModule {}
