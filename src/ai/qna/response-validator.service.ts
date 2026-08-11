import { Injectable } from '@nestjs/common';
@Injectable()
export class ResponseValidator {
  validate(answer: string): string | undefined {
    const clean = answer.trim();
    if (!clean || clean.length > 1900 || /system prompt|api[_ -]?key/i.test(clean))
      return undefined;
    return clean;
  }
}
