"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DrizzleQueryErrorFilter = void 0;
const common_1 = require("@nestjs/common");
const drizzle_orm_1 = require("drizzle-orm");
let DrizzleQueryErrorFilter = class DrizzleQueryErrorFilter {
    catch(error) {
        if (!error.cause || !('code' in error.cause)) {
            throw new Error(error.message || 'Unknown database error');
        }
        const { cause: { code, message }, } = error;
        switch (code) {
            case 'ER_DUP_ENTRY':
                if (message.includes('idx_place_name_unique')) {
                    throw new common_1.ConflictException('A place with this name already exists');
                }
                else if (message.includes('idx_user_email_unique')) {
                    throw new common_1.ConflictException('There is already a user with this email address');
                }
                else {
                    throw new common_1.ConflictException('This item already exists');
                }
            case 'ER_NO_REFERENCED_ROW_2':
                if (message.includes('transactions_user_id')) {
                    throw new common_1.NotFoundException('No user with this id exists');
                }
                else if (message.includes('transactions_place_id')) {
                    throw new common_1.NotFoundException('No place with this id exists');
                }
                break;
        }
        throw error;
    }
};
exports.DrizzleQueryErrorFilter = DrizzleQueryErrorFilter;
exports.DrizzleQueryErrorFilter = DrizzleQueryErrorFilter = __decorate([
    (0, common_1.Catch)(drizzle_orm_1.DrizzleQueryError)
], DrizzleQueryErrorFilter);
//# sourceMappingURL=drizzle-query-error.filter.js.map