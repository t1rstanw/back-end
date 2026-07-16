"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
class CustomLogger extends common_1.ConsoleLogger {
    log(message) {
        super.log('📢 ' + message);
    }
    error(message, trace) {
        super.error('❌  ' + message, trace);
    }
    warn(message) {
        super.warn('⚠️  ' + message);
    }
    debug(message) {
        super.debug('🐞 ' + message);
    }
    verbose(message) {
        super.verbose('📖 ' + message);
    }
}
exports.default = CustomLogger;
//# sourceMappingURL=customLogger.js.map