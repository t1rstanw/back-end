import { OnModuleDestroy } from '@nestjs/common';
import { type DatabaseProvider } from './drizzle.provider';
export declare class DrizzleModule implements OnModuleDestroy {
    private readonly db;
    constructor(db: DatabaseProvider);
    onModuleDestroy(): Promise<void>;
}
declare const _default: import("drizzle-kit").Config;
export default _default;
