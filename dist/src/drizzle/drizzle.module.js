"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DrizzleModule = void 0;
const drizzle_kit_1 = require("drizzle-kit");
const common_1 = require("@nestjs/common");
const drizzle_provider_1 = require("./drizzle.provider");
let DrizzleModule = class DrizzleModule {
    db;
    constructor(db) {
        this.db = db;
    }
    async onModuleDestroy() {
        await this.db.$client.end();
    }
};
exports.DrizzleModule = DrizzleModule;
exports.DrizzleModule = DrizzleModule = __decorate([
    (0, common_1.Module)({
        providers: [...drizzle_provider_1.drizzleProvider],
        exports: [drizzle_provider_1.DrizzleAsyncProvider],
    }),
    __param(0, (0, drizzle_provider_1.InjectDrizzle)()),
    __metadata("design:paramtypes", [Object])
], DrizzleModule);
exports.default = (0, drizzle_kit_1.defineConfig)({
    dialect: 'mysql',
    schema: './src/drizzle/schema.ts',
    out: './migrations',
    dbCredentials: {
        url: process.env.DATABASE_URL ?? '',
    },
});
//# sourceMappingURL=drizzle.module.js.map