// On Chinese, Japanese and Korean pages the display font draws ’ and “ at full
// width, which leaves a gap inside English titles ("Marx’ s"). Titles that are
// written in Latin script (not just carrying a name, as in "Panorama Scholarly
// Group 簽署 DORA") get the Latin serif first (.latin-title, typography.css); any CJK
// words in them fall through to the page's own face.
const CJK = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g;
const LATIN = /\p{Script=Latin}/gu;
const LATIN_WORD = /\p{Script=Latin}+/gu;

export const hasCjk = (text: string): boolean => text.search(CJK) >= 0;

export const isLatinTitle = (text: string): boolean =>
  !hasCjk(text) || ((text.match(LATIN_WORD)?.length ?? 0) > 6 && (text.match(LATIN)?.length ?? 0) > (text.match(CJK)?.length ?? 0) * 2.5);

export const latinTitleClass = (title: string): string | undefined =>
  isLatinTitle(title) ? 'latin-title' : undefined;
