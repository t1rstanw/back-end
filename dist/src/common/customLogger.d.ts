import type { LoggerService } from '@nestjs/common';
import { ConsoleLogger } from '@nestjs/common';
export default class CustomLogger extends ConsoleLogger implements LoggerService {
    log(message: string): void;
    error(message: string, trace: string): void;
    warn(message: string): void;
    debug(message: string): void;
    verbose(message: string): void;
}
