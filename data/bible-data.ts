// AUTO-GENERATED — do not edit by hand.
// Combines every per-book file in data/books/ into one object keyed by book name.
// Big books are split into parts (<slug>.part2.json ...) — see data/book-parts.ts.
// To edit Scripture text, edit the matching file in data/books/ (e.g. data/books/john.json).

import b0 from "./books/genesis.json";
import b1 from "./books/exodus.json";
import b2 from "./books/leviticus.json";
import b3 from "./books/numbers.json";
import b4 from "./books/deuteronomy.json";
import b5 from "./books/joshua.json";
import b6 from "./books/judges.json";
import b7 from "./books/ruth.json";
import b8 from "./books/1-samuel.json";
import b9 from "./books/2-samuel.json";
import b10 from "./books/1-kings.json";
import b11 from "./books/2-kings.json";
import b12 from "./books/1-chronicles.json";
import b13 from "./books/2-chronicles.json";
import b14 from "./books/ezra.json";
import b15 from "./books/nehemiah.json";
import b16 from "./books/esther.json";
import b17 from "./books/job.json";
import b18 from "./books/psalms.json";
import b19 from "./books/proverbs.json";
import b20 from "./books/ecclesiastes.json";
import b21 from "./books/song-of-solomon.json";
import b22 from "./books/isaiah.json";
import b23 from "./books/jeremiah.json";
import b24 from "./books/lamentations.json";
import b25 from "./books/ezekiel.json";
import b26 from "./books/daniel.json";
import b27 from "./books/hosea.json";
import b28 from "./books/joel.json";
import b29 from "./books/amos.json";
import b30 from "./books/obadiah.json";
import b31 from "./books/jonah.json";
import b32 from "./books/micah.json";
import b33 from "./books/nahum.json";
import b34 from "./books/habakkuk.json";
import b35 from "./books/zephaniah.json";
import b36 from "./books/haggai.json";
import b37 from "./books/zechariah.json";
import b38 from "./books/malachi.json";
import b39 from "./books/matthew.json";
import b40 from "./books/mark.json";
import b41 from "./books/luke.json";
import b42 from "./books/john.json";
import b43 from "./books/acts.json";
import b44 from "./books/romans.json";
import b45 from "./books/1-corinthians.json";
import b46 from "./books/2-corinthians.json";
import b47 from "./books/galatians.json";
import b48 from "./books/ephesians.json";
import b49 from "./books/philippians.json";
import b50 from "./books/colossians.json";
import b51 from "./books/1-thessalonians.json";
import b52 from "./books/2-thessalonians.json";
import b53 from "./books/1-timothy.json";
import b54 from "./books/2-timothy.json";
import b55 from "./books/titus.json";
import b56 from "./books/philemon.json";
import b57 from "./books/hebrews.json";
import b58 from "./books/james.json";
import b59 from "./books/1-peter.json";
import b60 from "./books/2-peter.json";
import b61 from "./books/1-john.json";
import b62 from "./books/2-john.json";
import b63 from "./books/3-john.json";
import b64 from "./books/jude.json";
import b65 from "./books/revelation.json";
import b12_2 from "./books/1-chronicles.part2.json";
import b45_2 from "./books/1-corinthians.part2.json";
import b8_2 from "./books/1-samuel.part2.json";
import b8_3 from "./books/1-samuel.part3.json";
import b8_4 from "./books/1-samuel.part4.json";
import b9_2 from "./books/2-samuel.part2.json";
import b9_3 from "./books/2-samuel.part3.json";
import b43_2 from "./books/acts.part2.json";
import b43_3 from "./books/acts.part3.json";
import b43_4 from "./books/acts.part4.json";
import b26_2 from "./books/daniel.part2.json";
import b1_2 from "./books/exodus.part2.json";
import b1_3 from "./books/exodus.part3.json";
import b1_4 from "./books/exodus.part4.json";
import b1_5 from "./books/exodus.part5.json";
import b0_2 from "./books/genesis.part2.json";
import b0_3 from "./books/genesis.part3.json";
import b0_4 from "./books/genesis.part4.json";
import b0_5 from "./books/genesis.part5.json";
import b0_6 from "./books/genesis.part6.json";
import b0_7 from "./books/genesis.part7.json";
import b22_2 from "./books/isaiah.part2.json";
import b22_3 from "./books/isaiah.part3.json";
import b22_4 from "./books/isaiah.part4.json";
import b22_5 from "./books/isaiah.part5.json";
import b22_6 from "./books/isaiah.part6.json";
import b22_7 from "./books/isaiah.part7.json";
import b23_2 from "./books/jeremiah.part2.json";
import b23_3 from "./books/jeremiah.part3.json";
import b23_4 from "./books/jeremiah.part4.json";
import b23_5 from "./books/jeremiah.part5.json";
import b23_6 from "./books/jeremiah.part6.json";
import b23_7 from "./books/jeremiah.part7.json";
import b17_2 from "./books/job.part2.json";
import b17_3 from "./books/job.part3.json";
import b17_4 from "./books/job.part4.json";
import b42_2 from "./books/john.part2.json";
import b42_3 from "./books/john.part3.json";
import b5_2 from "./books/joshua.part2.json";
import b5_3 from "./books/joshua.part3.json";
import b41_2 from "./books/luke.part2.json";
import b41_3 from "./books/luke.part3.json";
import b41_4 from "./books/luke.part4.json";
import b41_5 from "./books/luke.part5.json";
import b40_2 from "./books/mark.part2.json";
import b40_3 from "./books/mark.part3.json";
import b39_2 from "./books/matthew.part2.json";
import b39_3 from "./books/matthew.part3.json";
import b39_4 from "./books/matthew.part4.json";
import b15_2 from "./books/nehemiah.part2.json";
import b19_2 from "./books/proverbs.part2.json";
import b19_3 from "./books/proverbs.part3.json";
import b18_2 from "./books/psalms.part2.json";
import b18_3 from "./books/psalms.part3.json";
import b18_4 from "./books/psalms.part4.json";
import b18_5 from "./books/psalms.part5.json";
import b18_6 from "./books/psalms.part6.json";
import b18_7 from "./books/psalms.part7.json";
import b18_8 from "./books/psalms.part8.json";
import b18_9 from "./books/psalms.part9.json";
import b65_2 from "./books/revelation.part2.json";
import b44_2 from "./books/romans.part2.json";
import b57_2 from "./books/hebrews.part2.json";

const data = {
  "Genesis": { ...b0, ...b0_2, ...b0_3, ...b0_4, ...b0_5, ...b0_6, ...b0_7 },
  "Exodus": { ...b1, ...b1_2, ...b1_3, ...b1_4, ...b1_5 },
  "Leviticus": b2,
  "Numbers": b3,
  "Deuteronomy": b4,
  "Joshua": { ...b5, ...b5_2, ...b5_3 },
  "Judges": b6,
  "Ruth": b7,
  "1 Samuel": { ...b8, ...b8_2, ...b8_3, ...b8_4 },
  "2 Samuel": { ...b9, ...b9_2, ...b9_3 },
  "1 Kings": b10,
  "2 Kings": b11,
  "1 Chronicles": { ...b12, ...b12_2 },
  "2 Chronicles": b13,
  "Ezra": b14,
  "Nehemiah": { ...b15, ...b15_2 },
  "Esther": b16,
  "Job": { ...b17, ...b17_2, ...b17_3, ...b17_4 },
  "Psalms": { ...b18, ...b18_2, ...b18_3, ...b18_4, ...b18_5, ...b18_6, ...b18_7, ...b18_8, ...b18_9 },
  "Proverbs": { ...b19, ...b19_2, ...b19_3 },
  "Ecclesiastes": b20,
  "Song of Solomon": b21,
  "Isaiah": { ...b22, ...b22_2, ...b22_3, ...b22_4, ...b22_5, ...b22_6, ...b22_7 },
  "Jeremiah": { ...b23, ...b23_2, ...b23_3, ...b23_4, ...b23_5, ...b23_6, ...b23_7 },
  "Lamentations": b24,
  "Ezekiel": b25,
  "Daniel": { ...b26, ...b26_2 },
  "Hosea": b27,
  "Joel": b28,
  "Amos": b29,
  "Obadiah": b30,
  "Jonah": b31,
  "Micah": b32,
  "Nahum": b33,
  "Habakkuk": b34,
  "Zephaniah": b35,
  "Haggai": b36,
  "Zechariah": b37,
  "Malachi": b38,
  "Matthew": { ...b39, ...b39_2, ...b39_3, ...b39_4 },
  "Mark": { ...b40, ...b40_2, ...b40_3 },
  "Luke": { ...b41, ...b41_2, ...b41_3, ...b41_4, ...b41_5 },
  "John": { ...b42, ...b42_2, ...b42_3 },
  "Acts": { ...b43, ...b43_2, ...b43_3, ...b43_4 },
  "Romans": { ...b44, ...b44_2 },
  "1 Corinthians": { ...b45, ...b45_2 },
  "2 Corinthians": b46,
  "Galatians": b47,
  "Ephesians": b48,
  "Philippians": b49,
  "Colossians": b50,
  "1 Thessalonians": b51,
  "2 Thessalonians": b52,
  "1 Timothy": b53,
  "2 Timothy": b54,
  "Titus": b55,
  "Philemon": b56,
  "Hebrews": { ...b57, ...b57_2 },
  "James": b58,
  "1 Peter": b59,
  "2 Peter": b60,
  "1 John": b61,
  "2 John": b62,
  "3 John": b63,
  "Jude": b64,
  "Revelation": { ...b65, ...b65_2 },
} as Record<string, Record<string, unknown>>;

export default data;
