import { Injectable } from '@nestjs/common';

export type LogMetadata = Record<string, string | number | boolean | undefined>;

@Injectable()
export class AppLogger {
  info(module: string, event: string, metadata: LogMetadata = {}): void {
    this.write('info', module, event, metadata);
  }
  error(module: string, event: string, error: unknown, metadata: LogMetadata = {}): void {
    this.write('error', module, event, {
      ...metadata,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
  private write(
    level: 'info' | 'error',
    module: string,
    event: string,
    metadata: LogMetadata,
  ): void {
    const entry = JSON.stringify({
      timestamp: new Date().toISOString(),
      level,
      module,
      event,
      ...metadata,
    });
    if (level === 'error') console.error(entry);
    else console.log(entry);
  }
}
