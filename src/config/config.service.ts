import { Injectable } from '@nestjs/common';
import { ConfigurationError } from '../common/errors/application-errors.js';
import { environmentSchema, type Environment } from './schemas/environment.schema.js';

@Injectable()
export class ConfigService {
  readonly environment: Environment;
  constructor() {
    const parsed = environmentSchema.safeParse(process.env);
    if (!parsed.success) throw new ConfigurationError(parsed.error.message);
    this.environment = parsed.data;
  }
  get discord(): Pick<Environment, 'DISCORD_TOKEN' | 'DISCORD_CLIENT_ID' | 'DISCORD_GUILD_ID'> {
    return this.environment;
  }
}
