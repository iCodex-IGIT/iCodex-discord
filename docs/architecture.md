# Architecture

`AppModule` composes capability modules without making AI central:

```text
Discord → CommandRegistry → /ask → QnaService → Policy → Knowledge retrieval
                                           → Deterministic router → LlmProvider adapters
                                           → Response validation → Discord reply
```

The Discord client owns lifecycle and discord.js conversion. Policy rejects blank, oversized, and instruction-override-like requests. File knowledge is schema-validated at startup and ranked deterministically in-process. The router evaluates configured/available providers and falls back in bounded order; it never contacts providers at startup. Responses are deterministically checked before being returned.

There is no database, vector database, or conversational memory. User and global rate-accounting persistence is deliberately deferred; current provider availability is in process only.
