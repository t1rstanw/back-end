/* eslint-disable prettier/prettier */
import { defineConfig } from 'drizzle-kit';
import { Module, OnModuleDestroy } from '@nestjs/common';
import {
  type DatabaseProvider,
  DrizzleAsyncProvider,
  drizzleProvider,
  InjectDrizzle,
} from './drizzle.provider';

@Module({
  providers: [...drizzleProvider], // 👈
  exports: [DrizzleAsyncProvider], // 👈
})
export class DrizzleModule implements OnModuleDestroy {
  constructor(@InjectDrizzle() private readonly db: DatabaseProvider) {} // 👈 3

  // 👇 2
  async onModuleDestroy() {
    await this.db.$client.end(); // 👈 4
  }
}

export default defineConfig({
  dialect: 'mysql',
  schema: './src/drizzle/schema.ts',
  out: './migrations',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? '',
  },
});
