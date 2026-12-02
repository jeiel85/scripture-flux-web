import { describe, it, expect } from 'vitest';
import { parseQuickVerse, getSuggestions } from './search-utils';

describe('parseQuickVerse', () => {
  it('parses Korean abbreviations with chapter and verse', () => {
    expect(parseQuickVerse('요 3:16')).toEqual({ bookIndex: 42, chapter: 3, verse: 16 });
    expect(parseQuickVerse('창 50:26')).toEqual({ bookIndex: 0, chapter: 50, verse: 26 });
  });

  it('rejects chapters and verses that do not exist', () => {
    // 창세기는 50장, 창 1장은 31절까지 있다.
    expect(parseQuickVerse('창 51:1')).toBeNull();
    expect(parseQuickVerse('창 1:32')).toBeNull();
    expect(parseQuickVerse('창 0:1')).toBeNull();
    expect(parseQuickVerse('창 1:0')).toBeNull();
  });

  it('does not suggest a verse that does not exist', () => {
    expect(getSuggestions('창 51:1')).toEqual([]);
    expect(getSuggestions('창 1:31')).toHaveLength(1);
  });
});
