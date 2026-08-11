import { Module } from '@nestjs/common';
import { QuestionPolicyValidator } from './validators/question-policy.validator.js';
@Module({ providers: [QuestionPolicyValidator], exports: [QuestionPolicyValidator] })
export class PolicyModule {}
