import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';

export interface Visit {
  id: number;
  serverId: string;
  createdAt: string;
}

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly pool: Pool;

  constructor() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL is required');
    }

    this.pool = new Pool({ connectionString, max: 5 });
  }

  async assertReady(): Promise<void> {
    await this.pool.query('SELECT 1');
  }

  async recordVisit(serverId: string): Promise<Visit> {
    const result = await this.pool.query<{
      id: number;
      server_id: string;
      created_at: Date;
    }>(
      `INSERT INTO visits (server_id)
       VALUES ($1)
       RETURNING id, server_id, created_at`,
      [serverId],
    );

    return this.toVisit(result.rows[0]);
  }

  async listVisits(): Promise<Visit[]> {
    const result = await this.pool.query<{
      id: number;
      server_id: string;
      created_at: Date;
    }>('SELECT id, server_id, created_at FROM visits ORDER BY id');

    return result.rows.map((row) => this.toVisit(row));
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }

  private toVisit(row: {
    id: number;
    server_id: string;
    created_at: Date;
  }): Visit {
    return {
      id: row.id,
      serverId: row.server_id,
      createdAt: row.created_at.toISOString(),
    };
  }
}
