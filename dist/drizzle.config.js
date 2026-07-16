"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const drizzle_kit_1 = require("drizzle-kit");
if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set');
}
exports.default = (0, drizzle_kit_1.defineConfig)({
    dialect: 'mysql',
    schema: './src/drizzle/schema.ts',
    out: './migrations',
    dbCredentials: {
        url: process.env.DATABASE_URL,
    },
});
//# sourceMappingURL=drizzle.config.js.map