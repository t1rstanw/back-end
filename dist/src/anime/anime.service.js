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
exports.AnimeService = void 0;
const common_1 = require("@nestjs/common");
const drizzle_provider_1 = require("../drizzle/drizzle.provider");
const drizzle_orm_1 = require("drizzle-orm");
const schema_1 = require("../drizzle/schema");
let AnimeService = class AnimeService {
    db;
    constructor(db) {
        this.db = db;
    }
    async getAll() {
        const items = await this.db.query.animes.findMany();
        return { items };
    }
    async getById(id) {
        const anime = await this.db.query.animes.findFirst({
            where: (0, drizzle_orm_1.eq)(schema_1.animes.id, id),
            with: {
                comment: true,
            },
        });
        if (!anime) {
            throw new common_1.NotFoundException('No anime with this id exists');
        }
        return anime;
    }
    async create(anime) {
        const [newanime] = await this.db
            .insert(schema_1.animes)
            .values(anime)
            .$returningId();
        return this.getById(newanime.id);
    }
    async update(id, changes) {
        await this.db.update(schema_1.animes).set(changes).where((0, drizzle_orm_1.eq)(schema_1.animes.id, id));
        return this.getById(id);
    }
    async delete(id) {
        const [result] = await this.db.delete(schema_1.animes).where((0, drizzle_orm_1.eq)(schema_1.animes.id, id));
        if (result.affectedRows === 0) {
            throw new common_1.NotFoundException('No place with this id exists');
        }
    }
};
exports.AnimeService = AnimeService;
exports.AnimeService = AnimeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, drizzle_provider_1.InjectDrizzle)()),
    __metadata("design:paramtypes", [Object])
], AnimeService);
//# sourceMappingURL=anime.service.js.map