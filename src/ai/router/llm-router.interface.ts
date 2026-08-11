import type { LlmProvider, LlmRequest, LlmResponse } from '../interfaces/llm-provider.interface.js';
export interface RoutingRequest {
  request: LlmRequest;
  complexity?: 'low' | 'medium' | 'high';
  requiredCapabilities?: readonly string[];
}
export interface LlmRouter {
  route(request: RoutingRequest): Promise<LlmProvider>;
  generate(request: RoutingRequest): Promise<LlmResponse>;
}
