import { Inject, Injectable } from '@nestjs/common';
import { REST, Routes } from 'discord.js';
import { CommandRegistry } from '../commands/command-registry.service.js';
import { ConfigService } from '../config/config.service.js';
import { AppLogger } from '../common/logging/app-logger.js';

/** Registers the framework-neutral command definitions with Discord when identifiers are configured. */
@Injectable()
export class DiscordCommandRegistrar {
  constructor(
    @Inject(ConfigService) private readonly config: ConfigService,
    @Inject(CommandRegistry) private readonly commands: CommandRegistry,
    @Inject(AppLogger) private readonly logger: AppLogger,
  ) {}
  async register(): Promise<void> {
    const {
      DISCORD_TOKEN: token,
      DISCORD_CLIENT_ID: clientId,
      DISCORD_GUILD_ID: guildId,
    } = this.config.discord;
    if (!token || !clientId) {
      this.logger.info('discord', 'command_registration_skipped', {
        reason: 'Discord token or client ID is not configured',
      });
      return;
    }
    const rest = new REST({ version: '10' }).setToken(token);
    const body = this.commands.definitions.map((command) => ({
      name: command.name,
      description: command.description,
      type: 1,
      options:
        command.name === 'ask'
          ? [{ name: 'question', description: 'Question to answer', type: 3, required: true }]
          : [],
    }));
    const route = guildId
      ? Routes.applicationGuildCommands(clientId, guildId)
      : Routes.applicationCommands(clientId);
    await rest.put(route, { body });
    this.logger.info('discord', 'commands_registered', {
      scope: guildId ? 'guild' : 'global',
      count: body.length,
    });
  }
}
