// Big books are split into several files so each stays small enough to edit.
// data/books/<slug>.json holds the first chapters; <slug>.part2.json, .part3.json ... hold the rest.
// Books not listed here are a single file.
export const BOOK_PARTS: Record<string, number> = {
  "1-chronicles": 2,
  "1-corinthians": 2,
  "1-samuel": 4,
  "2-samuel": 3,
  "acts": 4,
  "daniel": 2,
  "exodus": 5,
  "genesis": 7,
  "hebrews": 2,
  "isaiah": 7,
  "jeremiah": 7,
  "job": 4,
  "john": 3,
  "joshua": 3,
  "luke": 5,
  "mark": 3,
  "matthew": 4,
  "nehemiah": 2,
  "proverbs": 3,
  "psalms": 9,
  "revelation": 2,
  "romans": 2,
};
