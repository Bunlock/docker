import {
  Controller,
  Get,
  Post,
  ServiceUnavailableException,
} from '@nestjs/common';
import { DatabaseService, Visit } from './database.service';

@Controller()
export class AppController {
  private readonly serverId = process.env.SERVER_ID ?? 'unknown-server';

  constructor(private readonly database: DatabaseService) {}

  @Get('health')
  health(): { status: 'ok'; serverId: string } {
    return { status: 'ok', serverId: this.serverId };
  }

  @Get('ready')
  async ready(): Promise<{ status: 'ready'; serverId: string }> {
    try {
      await this.database.assertReady();
      return { status: 'ready', serverId: this.serverId };
    } catch {
      throw new ServiceUnavailableException('database unavailable');
    }
  }

  @Post('visits')
  recordVisit(): Promise<Visit> {
    return this.database.recordVisit(this.serverId);
  }

  @Get('visits')
  listVisits(): Promise<Visit[]> {
    return this.database.listVisits();
  }
}
