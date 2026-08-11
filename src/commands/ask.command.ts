import { Inject, Injectable } from '@nestjs/common';
import { QnaService } from '../ai/qna/qna.service.js';
import type { BotCommand, CommandContext } from './command.interface.js';
@Injectable()
export class AskCommand implements BotCommand {
  readonly name = 'ask';
  readonly description = 'Ask a question about the configured knowledge.';
  async execute(context: CommandContext): Promise<void> {
    const answer = await this.qna.ask({
      question: context.options?.question ?? '',
      userId: context.userId,
    });
    await context.reply(answer.answer);
  }
  constructor(@Inject(QnaService) private readonly qna: QnaService) {}
}
