# iCodex Bot

A modular Discord application platform. Its first capability is knowledge-grounded `/ask`, while commands, AI, knowledge, and policy remain independent modules.

## Architecture

NestJS modules separate configuration, Discord transport, generic commands, AI provider contracts, knowledge contracts, policy contracts, and common concerns. The Discord module translates interactions into the framework-neutral `CommandContext`; provider and knowledge implementations never receive Discord objects.

See [architecture documentation](docs/architecture.md) for the module relationships and [development documentation](docs/development.md) for contribution workflow.

## Stack

TypeScript, Node.js 18+, NestJS, discord.js, pnpm, Zod, Vitest, ESLint, and Prettier.

## Install and run

```bash
pnpm install
cp .env.example .env
pnpm dev
```

During `pnpm install`, the repository enables its version-controlled Git hooks by setting the local Git configuration to use `.githooks/`. If package lifecycle scripts are disabled in your environment, enable them manually with:

```bash
pnpm prepare
```

`DISCORD_TOKEN` is optional: without it, the application starts and logs that Discord is disabled. With valid `DISCORD_TOKEN` and `DISCORD_CLIENT_ID`, it registers `/health` and `/ask question:<text>`. Set `DISCORD_GUILD_ID` to register to a development guild.

## Development API testing

Outside production, the application exposes a local-only development endpoint at `http://127.0.0.1:${DEV_HTTP_PORT:-3000}/dev/ask`. It exists for Postman and automated local validation; it is not a public API and is not started in production. When no real provider key is configured, a clearly labeled deterministic mock provider is selected in development/test only.

Start the app with `pnpm dev`, then in Postman send a `POST` request to `http://127.0.0.1:3000/dev/ask` with `Content-Type: application/json` and this body:

```json
{
  "question": "What does Example Club host?",
  "userId": "postman-test"
}
```

The sample response is `Example Club hosts coding workshops.`. Try an unrelated question to confirm the safe knowledge-unavailable response, or an instruction-override request to confirm deterministic policy rejection.

Environment values are validated by Zod. `NODE_ENV` may be `development`, `test`, or `production`; all Discord identifiers and provider keys are optional. Never commit `.env`.

## Quality commands

```bash
pnpm build
pnpm test
pnpm test:coverage
pnpm lint
pnpm lint:fix
pnpm typecheck
pnpm format
pnpm format:check
pnpm verify
```

## Knowledge and providers

Knowledge is JSON only in V1, stored in `knowledge/facts`, `knowledge/faq`, and `knowledge/policies`. Each record has `id`, `type`, `topic`, and `content`; FAQ records also require `question` and `answer`. Startup validates every record and duplicate IDs fail fast. Retrieval is deterministic in-process token ranking with top-K results; there is no database, vector search, or conversational memory.

Gemini, Groq, Cerebras, and OpenRouter use isolated HTTP adapters behind `LlmProvider`. Keys and optional model IDs are centralized in `.env`. Missing keys disable a provider without blocking startup. The router selects enabled, available providers by deterministic priority and retries the next candidate only after a provider failure.

## Hooks and CI

`pnpm install` enables the repository's version-controlled hooks automatically. They are cloned with the repository but are only activated in each developer's local Git configuration during installation.

- `pre-commit` runs formatting and linting.
- `commit-msg` requires a descriptive subject of at least 12 characters.
- `pre-push` runs `pnpm verify` (`format:check`, lint, typecheck, tests, and build).

GitHub Actions runs the same verification on pushes and pull requests. Use Git's `--no-verify` only for emergency recovery, then run `pnpm verify` before pushing normally.

## Scope and next capabilities

Future independent modules may add polls, events, reminders, moderation, integrations, and custom commands. Persistent storage, conversational memory, RAG, embeddings, and vector search remain out of scope.

Thank you for testing.
