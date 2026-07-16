/* eslint-disable prettier/prettier */
import { drizzle } from 'drizzle-orm/mysql2';
import * as mysql from 'mysql2/promise';
import * as schema from './schema';

const connection = mysql.createPool({
  uri: process.env.DATABASE_URL,
  connectionLimit: 5,
});

const db = drizzle(connection, {
  schema,
  mode: 'default',
});
async function resetDatabase() {
  console.log('🗑️ Resetting database...');
  await db.delete(schema.comments);

  await db.delete(schema.animes);
  await db.delete(schema.users);

  console.log('✅ Database reset completed\n');
}
async function seedAnimes() {
  console.log('📍 Seeding animes...');

  await db.insert(schema.animes).values([
    {
      id: 1,
      title: 'black clover',
      studio: 'studio pierrot',
      rating: 1,
    },
    {
      id: 2,
      title: 'mha',
      studio: 'studio bones',
      rating: 3,
    },
    {
      id: 3,
      title: 'chainsaw man',
      studio: 'mappa',
      rating: 4,
    },
  ]);

  console.log('✅ Places seeded successfully\n');
}
async function seedUsers() {
  console.log('👥 Seeding users...');

  await db.insert(schema.users).values([
    {
      id: 1,
      name: 'Thomas Aelbrecht',
    },
    {
      id: 2,
      name: 'Pieter Van Der Helst',
    },
    {
      id: 3,
      name: 'Karine Samyn',
    },
  ]);

  console.log('✅ Users seeded successfully\n');
}
async function seedComments() {
  console.log('👥 Seeding comments...');

  await db.insert(schema.comments).values([
    {
      id: 1,
      userId: 1,
      AnimeID: 1,
      commentText: 'Very good, funny gojo',
      datePosted: new Date(2021, 10, 9, 12, 58),
    },
    {
      id: 2,
      userId: 2,
      AnimeID: 3,
      commentText: "Amazing storyline, can't wait for season 2!",
      datePosted: new Date(2022, 3, 15, 14, 22),
    },
    {
      id: 3,
      userId: 1,
      AnimeID: 1,
      commentText: 'Animation was top tier, especially the fight scenes!',
      datePosted: new Date(2023, 6, 2, 18, 5),
    },
    {
      id: 4,
      userId: 2,
      AnimeID: 1,
      commentText: 'Emotional episode… had me tearing up fr',
      datePosted: new Date(2021, 11, 20, 9, 40),
    },
    {
      id: 5,
      userId: 1,
      AnimeID: 2,
      commentText: 'The comedy hits every time 😂',
      datePosted: new Date(2022, 8, 29, 21, 13),
    },
    {
      id: 6,
      userId: 1,
      AnimeID: 3,
      commentText: 'Great character development, highly recommend!',
      datePosted: new Date(2023, 0, 11, 16, 47),
    },
  ]);
  console.log('✅ comments seeded successfully\n');
}
async function main() {
  console.log('🌱 Starting database seeding...\n');

  await resetDatabase();
  await seedAnimes();
  await seedUsers();
  await seedComments();

  console.log('🎉 Database seeding completed successfully!');
}
main()
  .then(async () => {
    await connection.end();
  })
  .catch(async (e) => {
    console.error(e);
    await connection.end();
    process.exit(1);
  });
