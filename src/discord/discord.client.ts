import { Inject, Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Client, Events, GatewayIntentBits, type ChatInputCommandInteraction } from 'discord.js';
import { AppLogger } from '../common/logging/app-logger.js';
import { ConfigService } from '../config/config.service.js';
import { CommandRegistry } from '../commands/command-registry.service.js';
import { DiscordCommandRegistrar } from './discord-command-registrar.js';

@Injectable()
export class DiscordClient implements OnModuleInit, OnModuleDestroy {
  private readonly client = new Client({ intents: [GatewayIntentBits.Guilds] });
  constructor(
    @Inject(ConfigService) private readonly config: ConfigService,
    @Inject(CommandRegistry) private readonly commands: CommandRegistry,
    @Inject(DiscordCommandRegistrar) private readonly registrar: DiscordCommandRegistrar,
    @Inject(AppLogger) private readonly logger: AppLogger,
  ) {}
  async onModuleInit(): Promise<void> {
    this.client.on(Events.InteractionCreate, (interaction) => {
      if (interaction.isChatInputCommand()) void this.handleCommand(interaction);
    });
    this.client.once(Events.ClientReady, (ready) =>
      this.logger.info('discord', 'ready', { userId: ready.user.id }),
    );
    if (!this.config.discord.DISCORD_TOKEN) {
      this.logger.info('discord', 'disabled', { reason: 'DISCORD_TOKEN is not configured' });
      return;
    }
    await this.registrar.register();
    await this.client.login(this.config.discord.DISCORD_TOKEN);
  }
  async onModuleDestroy(): Promise<void> {
    this.client.destroy();
  }
  private async handleCommand(interaction: ChatInputCommandInteraction): Promise<void> {
    try {
      await interaction.deferReply({ ephemeral: true });
      const options = interaction.options.data.reduce<Record<string, string>>(
        (result, option) =>
          option.value === undefined ? result : { ...result, [option.name]: String(option.value) },
        {},
      );
      const handled = await this.commands.execute(interaction.commandName, {
        interactionId: interaction.id,
        userId: interaction.user.id,
        options,
        reply: async (message) => {
          await interaction.editReply({ content: message.slice(0, 1900) });
        },
      });
      if (!handled) await interaction.editReply({ content: 'This command is not available.' });
    } catch (error) {
      this.logger.error('discord', 'command_failed', error, { interactionId: interaction.id });
      if (interaction.deferred) await interaction.editReply({ content: 'Command failed.' });
    }
  }
}
