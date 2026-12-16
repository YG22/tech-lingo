import { WORD_SETS, type Word, type Level } from "../data/words";

const normalize = (value: string) => value.trim().toLocaleLowerCase().replace(/\s+/g, " ");

export function findWordSets(word: Word) {
  return (Object.keys(WORD_SETS) as Level[]).flatMap(level =>
    WORD_SETS[level]
      .filter(set => set.words.some(item => normalize(item.en) === normalize(word.en) && normalize(item.he) === normalize(word.he)))
      .map(set => ({ level, setId: set.id })),
  );
}

/** Search every set, keeping one result per English/Hebrew pair. */
export function searchWords(query: string): Word[] {
  const term = normalize(query);
  if (!term) return [];
  const found = new Map<string, Word>();
  for (const sets of Object.values(WORD_SETS)) {
    for (const set of sets) {
      for (const word of set.words) {
        if (normalize(word.en).includes(term) || normalize(word.he).includes(term)) {
          found.set(`${normalize(word.en)}|${normalize(word.he)}`, word);
        }
      }
    }
  }
  return [...found.values()].sort((a, b) => {
    const exactA = normalize(a.en) === term || normalize(a.he) === term;
    const exactB = normalize(b.en) === term || normalize(b.he) === term;
    return Number(exactB) - Number(exactA) || a.en.localeCompare(b.en);
  });
}