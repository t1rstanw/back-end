"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.drizzleProvider = exports.InjectDrizzle = exports.DrizzleAsyncProvider = void 0;
exports.DrizzleAsyncProvider = 'DrizzleAsyncProvider';
const InjectDrizzle = () => (0, common_1.Inject)(exports.DrizzleAsyncProvider);
exports.InjectDrizzle = InjectDrizzle;
const schema = __importStar(require("./schema"));
const config_1 = require("@nestjs/config");
const mysql2_1 = require("drizzle-orm/mysql2");
const mysql = __importStar(require("mysql2/promise"));
const common_1 = require("@nestjs/common");
exports.drizzleProvider = [
    {
        provide: exports.DrizzleAsyncProvider,
        inject: [config_1.ConfigService],
        useFactory: (configService) => {
            const databaseConfig = configService.get('database');
            return (0, mysql2_1.drizzle)({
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
//# sourceMappingURL=drizzle.provider.js.map