# ADR 003: Provider abstraction

Callers depend on `LlmProvider`, not a vendor implementation, enabling availability checks and future fallback routing.
