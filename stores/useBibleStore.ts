import { create } from 'zustand';

type BibleStore = {
  ready: boolean;

  currentBook: string;

  currentChapter: number;

  setReady: (
    value: boolean
  ) => void;

  setBook: (
    book: string
  ) => void;

  setChapter: (
    chapter: number
  ) => void;
};

export const useBibleStore =
  create<BibleStore>((set) => ({
    ready: false,

    currentBook: 'Genesis',

    currentChapter: 1,

    setReady: (value) =>
      set({
        ready: value,
      }),

    setBook: (book) =>
      set({
        currentBook: book,

        currentChapter: 1,
      }),

    setChapter: (chapter) =>
      set({
        currentChapter: chapter,
      }),
  }));