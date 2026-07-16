import type { ExceptionFilter } from '@nestjs/common';
import { DrizzleQueryError } from 'drizzle-orm';
export declare class DrizzleQueryErrorFilter implements ExceptionFilter {
    catch(error: DrizzleQueryError): void;
}
