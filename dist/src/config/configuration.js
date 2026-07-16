"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    env: process.env.NODE_ENV,
    port: parseInt(process.env.PORT || '3000'),
    database: {
        url: process.env.DATABASE_URL,
    },
    auth: {
        hashLength: parseInt(process.env.AUTH_HASH_LENGTH || '32'),
        timeCost: parseInt(process.env.AUTH_HASH_TIME_COST || '6'),
        memoryCost: parseInt(process.env.AUTH_HASH_MEMORY_COST || '65536'),
        jwt: {
            expirationInterval: Number(process.env.AUTH_JWT_EXPIRATION_INTERVAL) || 3600,
            secret: process.env.AUTH_JWT_SECRET || '',
            audience: process.env.AUTH_JWT_AUDIENCE || 'yol.hogent.be',
            issuer: process.env.AUTH_JWT_ISSUER || 'yol.hogent.be',
        },
    },
});
//# sourceMappingURL=configuration.js.map