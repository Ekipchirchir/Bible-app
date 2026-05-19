import bible from '../assets/kjv.json';

import { db } from './db';

type BibleBook = {
  name: string;

  chapters: string[][];
};

export async function seedBible() {
  try {
    const existing = db.getFirstSync(
      `
      SELECT COUNT(*) as count
      FROM verses
    `
    ) as { count: number };

    if (existing.count > 0) {
      console.log(
        'BIBLE ALREADY SEEDED'
      );

      return true;
    }

    const books = bible as BibleBook[];


    db.execSync('BEGIN');

    books.forEach((book) => {
      book.chapters.forEach(
        (chapter, chapterIndex) => {
          chapter.forEach(
            (verseText, verseIndex) => {
              db.runSync(
                `
                INSERT INTO verses (
                  book,
                  chapter,
                  verse,
                  text
                )
                VALUES (?, ?, ?, ?)
              `,
                [
                  book.name,

                  chapterIndex + 1,

                  verseIndex + 1,

                  verseText,
                ]
              );
            }
          );
        }
      );
    });

    db.execSync('COMMIT');


    return true;
  } catch (error) {
    console.log(
      'SEED ERROR',
      error
    );

    try {
      db.execSync('ROLLBACK');
    } catch {}

    return false;
  }
}