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
exports.UserService = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const class_transformer_1 = require("class-transformer");
const user_dto_1 = require("./user.dto");
const drizzle_provider_1 = require("../drizzle/drizzle.provider");
const schema_1 = require("../drizzle/schema");
const common_1 = require("@nestjs/common");
let UserService = class UserService {
    db;
    constructor(db) {
        this.db = db;
    }
    async getAll() {
        const usersList = await this.db.query.users.findMany();
        const items = usersList.map((user) => (0, class_transformer_1.plainToInstance)(user_dto_1.PublicUserResponseDto, user));
        return { items };
    }
    async getById(id) {
        const user = await this.db.query.users.findFirst({
            columns: {
                id: true,
                name: true,
            },
            where: (0, drizzle_orm_1.eq)(schema_1.users.id, id),
            with: {
                comment: true,
            },
        });
        if (!user) {
            throw new common_1.NotFoundException(`No user with this id exists`);
        }
        return (0, class_transformer_1.plainToInstance)(user_dto_1.PublicUserResponseDto, user);
    }
    async create(dto) {
        const [newUser] = await this.db
            .insert(schema_1.users)
            .values({
            ...dto,
        })
            .$returningId();
        return this.getById(newUser.id);
    }
    async updateById(id, changes) {
        const [result] = await this.db
            .update(schema_1.users)
            .set(changes)
            .where((0, drizzle_orm_1.eq)(schema_1.users.id, id));
        if (result.affectedRows === 0) {
            throw new common_1.NotFoundException('No user with this id exists');
        }
        return this.getById(id);
    }
    async deleteById(id) {
        const [result] = await this.db.delete(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.id, id));
        if (result.affectedRows === 0) {
            throw new common_1.NotFoundException('No transaction with this id exists');
        }
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    __param(0, (0, drizzle_provider_1.InjectDrizzle)()),
    __metadata("design:paramtypes", [Object])
], UserService);
//# sourceMappingURL=user.service.js.map