import { Injectable } from '@nestjs/common';
import type {
  PolicyDecision,
  PolicyRequest,
  PolicyValidator,
} from '../interfaces/policy-validator.interface.js';
@Injectable()
export class PlaceholderPolicyValidator implements PolicyValidator {
  async validate(request: PolicyRequest): Promise<PolicyDecision> {
    void request;
    return { status: 'allowed' };
  }
}
