# Development

Use Node 18.18+ and pnpm 10. Copy `.env.example` to `.env`; credentials are optional for local boot. Run `pnpm dev` for watch mode. Before submitting changes run `pnpm build`, `pnpm test`, `pnpm lint`, `pnpm typecheck`, and `pnpm format:check`.

Add a new Discord command by implementing `BotCommand` in `src/commands` and registering it in the command module. Keep domain services free of discord.js types. Add a provider by implementing `LlmProvider`; future callers must depend on that interface rather than an adapter. Add knowledge sources by implementing `KnowledgeSource`.
