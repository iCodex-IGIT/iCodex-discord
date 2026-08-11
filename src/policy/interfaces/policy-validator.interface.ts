export type PolicyStatus = 'allowed' | 'denied' | 'needs-knowledge';
export interface PolicyRequest {
  input: string;
  userId?: string;
}
export interface PolicyDecision {
  status: PolicyStatus;
  reason?: string;
}
export interface PolicyValidator {
  validate(request: PolicyRequest): Promise<PolicyDecision>;
}
export const POLICY_VALIDATORS = Symbol('POLICY_VALIDATORS');
