export declare const DrizzleAsyncProvider = "DrizzleAsyncProvider";
export declare const InjectDrizzle: () => PropertyDecorator & ParameterDecorator;
import * as schema from './schema';
import { ConfigService } from '@nestjs/config';
import { MySql2Database } from 'drizzle-orm/mysql2';
import * as mysql from 'mysql2/promise';
import { ServerConfig } from '../config/configuration';
export declare const drizzleProvider: {
    provide: string;
    inject: (typeof ConfigService)[];
    useFactory: (configService: ConfigService<ServerConfig>) => MySql2Database<typeof schema> & {
        $client: mysql.Pool;
    };
}[];
export type DatabaseProvider = MySql2Database<typeof schema> & {
    $client: mysql.Pool;
};
