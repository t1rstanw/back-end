"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.animesRelations = exports.commentRelations = exports.usersRelations = exports.comments = exports.users = exports.animes = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const mysql_core_1 = require("drizzle-orm/mysql-core");
exports.animes = (0, mysql_core_1.mysqlTable)('animes', {
    id: (0, mysql_core_1.int)('id', { unsigned: true }).primaryKey().autoincrement(),
    title: (0, mysql_core_1.varchar)('title', { length: 255 }).notNull(),
    studio: (0, mysql_core_1.varchar)('studio', { length: 255 }).notNull(),
    rating: (0, mysql_core_1.tinyint)('rating', { unsigned: true }).notNull(),
}, (table) => [(0, mysql_core_1.uniqueIndex)('idx_animes_title_unique').on(table.title)]);
exports.users = (0, mysql_core_1.mysqlTable)('users', {
    id: (0, mysql_core_1.int)('id', { unsigned: true }).primaryKey().autoincrement(),
    name: (0, mysql_core_1.varchar)('name', { length: 255 }).notNull(),
});
exports.comments = (0, mysql_core_1.mysqlTable)('comments', {
    id: (0, mysql_core_1.serial)('id').primaryKey(),
    userId: (0, mysql_core_1.int)('userId', { unsigned: true }).references(() => exports.users.id, {
        onDelete: 'no action',
    }),
    AnimeID: (0, mysql_core_1.int)('AnimeID', { unsigned: true }).references(() => exports.animes.id, {
        onDelete: 'cascade',
    }),
    commentText: (0, mysql_core_1.text)('commentText').notNull(),
    datePosted: (0, mysql_core_1.datetime)('datePosted')
        .notNull()
        .default((0, drizzle_orm_1.sql) `CURRENT_TIMESTAMP`),
});
exports.usersRelations = (0, drizzle_orm_1.relations)(exports.users, ({ many }) => ({
    comment: many(exports.comments),
}));
exports.commentRelations = (0, drizzle_orm_1.relations)(exports.comments, ({ one }) => ({
    user: one(exports.users, {
        fields: [exports.comments.userId],
        references: [exports.users.id],
    }),
    anime: one(exports.animes, {
        fields: [exports.comments.AnimeID],
        references: [exports.animes.id],
    }),
}));
exports.animesRelations = (0, drizzle_orm_1.relations)(exports.animes, ({ many }) => ({
    comment: many(exports.comments),
}));
//# sourceMappingURL=schema.js.map