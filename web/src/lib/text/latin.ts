// On Chinese, Japanese and Korean pages the display font draws ’ and “ at full
// width, which leaves a gap inside English titles ("Marx’ s"). Titles without
// any CJK text get the Latin serif first (.latin-title, typography.css).
const CJK = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/;

export const latinTitleClass = (title: string): string | undefined =>
  CJK.test(title) ? undefined : 'latin-title';
