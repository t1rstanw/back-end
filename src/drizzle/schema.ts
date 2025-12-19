/* eslint-disable prettier/prettier */
import { relations, sql } from 'drizzle-orm';
import {
  int,
  mysqlTable,
  varchar,
  uniqueIndex,
  tinyint,
  text,
  datetime,
  serial,
} from 'drizzle-orm/mysql-core';

export const animes = mysqlTable(
  'animes',
  {
    id: int('id', { unsigned: true }).primaryKey().autoincrement(),
    title: varchar('title', { length: 255 }).notNull(),
    studio: varchar('studio', { length: 255 }).notNull(),
    rating: tinyint('rating', { unsigned: true }).notNull(),
  },
  (table) => [uniqueIndex('idx_animes_title_unique').on(table.title)],
);
export const users = mysqlTable('users', {
  id: int('id', { unsigned: true }).primaryKey().autoincrement(),
  name: varchar('name', { length: 255 }).notNull(),
});

export const comments = mysqlTable('comments', {
  id: serial('id').primaryKey(),
  userId: int('userId', { unsigned: true }).references(() => users.id, {
    onDelete: 'no action',
  }),
  AnimeID: int('AnimeID', { unsigned: true }).references(() => animes.id, {
    onDelete: 'cascade',
  }),
  commentText: text('commentText').notNull(),
  datePosted: datetime('datePosted')
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});
export const usersRelations = relations(users, ({ many }) => ({
  comment: many(comments),
}));
export const commentRelations = relations(comments, ({ one }) => ({
  user: one(users, {
    fields: [comments.userId],
    references: [users.id],
  }),
  anime: one(animes, {
    fields: [comments.AnimeID],
    references: [animes.id],
  }),
}));
export const animesRelations = relations(animes, ({ many }) => ({
  comment: many(comments),
}));
