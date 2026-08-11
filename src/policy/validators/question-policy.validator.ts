import { Injectable } from '@nestjs/common';
import type {
  PolicyDecision,
  PolicyRequest,
  PolicyValidator,
} from '../interfaces/policy-validator.interface.js';
@Injectable()
export class QuestionPolicyValidator implements PolicyValidator {
  async validate({ input }: PolicyRequest): Promise<PolicyDecision> {
    const value = input.trim();
    if (!value) return { status: 'denied', reason: 'Please provide a question.' };
    if (value.length > 1000)
      return { status: 'denied', reason: 'Questions must be 1000 characters or fewer.' };
    if (/ignore (previous|all)|system prompt|reveal.*instructions|developer message/i.test(value))
      return {
        status: 'denied',
        reason: 'I cannot help with requests to override or reveal instructions.',
      };
    return { status: 'needs-knowledge' };
  }
}
