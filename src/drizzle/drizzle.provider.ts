/* eslint-disable prettier/prettier */
export const DrizzleAsyncProvider = 'DrizzleAsyncProvider';
export const InjectDrizzle = () => Inject(DrizzleAsyncProvider);
import * as schema from './schema';

import { ConfigService } from '@nestjs/config';
import { drizzle, MySql2Database } from 'drizzle-orm/mysql2';
import * as mysql from 'mysql2/promise';
import { DatabaseConfig, ServerConfig } from '../config/configuration';
import { Inject } from '@nestjs/common';

// sleutel constante

export const drizzleProvider = [
  {
    provide: DrizzleAsyncProvider, // 👈 1
    inject: [ConfigService], // 👈 2
    // 👇 3
    useFactory: (configService: ConfigService<ServerConfig>) => {
      // 👇 4
      const databaseConfig = configService.get<DatabaseConfig>('database')!;
      // 👇 5
      return drizzle({
        client: mysql.createPool({
          uri: databaseConfig.url,
          connectionLimit: 5,
        }),
        mode: 'default',
        schema,
      });
    },
  },
];
export type DatabaseProvider = MySql2Database<typeof schema> & {
  $client: mysql.Pool;
};
