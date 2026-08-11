export interface CommandContext {
  readonly interactionId: string;
  readonly userId: string;
  readonly options?: Readonly<Record<string, string>>;
  reply(message: string): Promise<void>;
}
export interface BotCommand {
  readonly name: string;
  readonly description: string;
  execute(context: CommandContext): Promise<void>;
}
export const BOT_COMMANDS = Symbol('BOT_COMMANDS');
