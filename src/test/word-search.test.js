import { describe, expect, test } from "bun:test";
import { findWordSets, searchWords } from "../lib/word-search.ts";
import { WORD_SETS } from "../data/words.ts";

describe("general vocabulary search", () => {
  test("each result links only to sets that actually contain its word and translation", () => {
    for (const word of searchWords("a")) {
      const locations = findWordSets(word);
      expect(locations.length).toBeGreaterThan(0);
      for (const { level, setId } of locations) {
        expect(WORD_SETS[level].find(set => set.id === setId)?.words).toContainEqual(word);
      }
    }
    expect(findWordSets({ en: "Application", he: "אפליקציה" })).toContainEqual({ level: "easy", setId: 1 });
  });
  test("matches English without case sensitivity and ignores surrounding spaces", () => {
    expect(searchWords("  APPLICATION  ")).toContainEqual({ en: "Application", he: "אפליקציה" });
  });
  test("matches Hebrew translations", () => {
    expect(searchWords("אפליקציה")).toContainEqual({ en: "Application", he: "אפליקציה" });
  });
  test("matches part of a word", () => {
    expect(searchWords("pplic")).toContainEqual({ en: "Application", he: "אפליקציה" });
  });
  test("searches all levels and all sets, including additional vocabulary", () => {
    for (const sets of Object.values(WORD_SETS)) {
      for (const set of sets) {
        for (const word of set.words) expect(searchWords(word.en)).toContainEqual(word);
      }
    }
  });
  test("empty and unmatched searches have no results", () => {
    expect(searchWords("  ")).toEqual([]);
    expect(searchWords("zzzz-no-such-word")).toEqual([]);
  });
  test("does not repeat identical word/translation pairs", () => {
    const results = searchWords("a");
    expect(new Set(results.map(word => `${word.en.toLowerCase()}|${word.he}`)).size).toBe(results.length);
  });
});