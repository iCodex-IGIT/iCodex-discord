export class ApplicationError extends Error {
  constructor(
    message: string,
    public readonly code: string,
  ) {
    super(message);
    this.name = this.constructor.name;
  }
}
export class ConfigurationError extends ApplicationError {
  constructor(message: string) {
    super(message, 'CONFIGURATION_ERROR');
  }
}
export class ProviderError extends ApplicationError {
  constructor(
    message: string,
    public readonly kind:
      'retryable' | 'authentication' | 'invalid_request' | 'malformed_response' = 'retryable',
  ) {
    super(message, 'PROVIDER_ERROR');
  }
}
export class ProviderUnavailableError extends ProviderError {
  constructor(message: string) {
    super(message);
    this.name = 'ProviderUnavailableError';
  }
}
export class KnowledgeRetrievalError extends ApplicationError {
  constructor(message: string) {
    super(message, 'KNOWLEDGE_RETRIEVAL_ERROR');
  }
}
export class CommandError extends ApplicationError {
  constructor(message: string) {
    super(message, 'COMMAND_ERROR');
  }
}
export class PolicyViolationError extends ApplicationError {
  constructor(message: string) {
    super(message, 'POLICY_VIOLATION');
  }
}
