import { db } from './db';

export function getVerses(
  book: string,
  chapter: number
) {
  try {
    return db.getAllSync(
      `
      SELECT *
      FROM verses
      WHERE book = ?
      AND chapter = ?
      ORDER BY verse ASC
    `,
      [book, chapter]
    );
  } catch (error) {
    console.log(
      'QUERY ERROR',
      error
    );

    return [];
  }
}