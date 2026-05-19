import { db } from './db';

export function initializeDatabase() {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS verses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,

        book TEXT NOT NULL,

        chapter INTEGER NOT NULL,

        verse INTEGER NOT NULL,

        text TEXT NOT NULL
      );
    `);

   
  } catch (error) {
    console.log(
      'DATABASE ERROR',
      error
    );
  }
}