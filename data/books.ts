import bible from '../assets/kjv.json';

type BibleChapter = {
  chapter: number;
};

type BibleBook = {
  name: string;

  chapters: BibleChapter[];
};

export const BOOKS_DATA = (
  bible as BibleBook[]
).map((book) => ({
  name: book.name,

  totalChapters:
    book.chapters.length,
}));

export const BOOKS =
  BOOKS_DATA.map(
    (book) => book.name
  );

export const getBookChapters = (
  bookName: string
) => {
  const book =
    BOOKS_DATA.find(
      (b) => b.name === bookName
    );

  return (
    book?.totalChapters ?? 1
  );
};