// Line-break hints for CJK headlines.
//
// Chinese and Japanese have no spaces, so a browser may break a title in the
// middle of a word ("，共 / 同"). We build the markup so that:
//   - each clause (split after punctuation) is one inline-block, so lines
//     break between clauses first;
//   - a clause that is still too wide for the line wraps only at real word
//     boundaries (<wbr>, found with Intl.Segmenter);
//   - single-character function words ("更", "的", Japanese particles) stay
//     attached to a neighbouring word, and punctuation to the word it closes;
//   - a clause never ends in a line of one short word ("世界" on its own);
//   - a Latin name of several words ("Panorama Scholarly Group") stays whole.
// Titles that are mostly Latin wrap at their spaces like any English title; only
// the Chinese or Japanese words in them are kept whole.
// CSS (`word-break: keep-all`, typography.css) forbids every other break.

import { hasCjk, isLatinTitle } from './latin';

const PUNCT = /[，、；：。！？,;:!?]/;
const CLOSING = /^[，、；：。！？,;:!?.）)」』】》〉”’…]+$/;
const OPENING = /^[（(「『【《〈“‘]+$/;
// Chinese: function words that belong to the NEXT word / the PREVIOUS word.
const ZH_PREFIX = new Set([...'更很最不没沒在为為向从從与與和及对對把被將将使让讓给給于於以各並并且亦應应請请由經经該该本可視视仍須须']);
// Words the browser's dictionary cuts in two ("負|責任", "元|資料").
const ZH_WORDS = [
  '負責任', '负责任', '元資料', '元数据', '可持續', '可持续', '跨學科', '跨学科', '跨領域', '跨领域', '單一', '单一',
  '舉報', '举报', '審稿人', '审稿人', '典藏庫', '典藏库', '第三方', '出版方', '合作方', '資助方', '资助方', '簽署方', '签署方',
  '服務商', '服务商', '匯於一體', '汇于一体', '之日起', '合在一起', '每一項', '每一项', '私隱', '隐私', '研究院', '出版物', '識別碼', '识别码',
];
const ZH_WORD = new RegExp(ZH_WORDS.join('|'), 'g');
const ZH_SUFFIX = new Set([...'的了着著过過之地得性者']);
// Japanese: one-kanji endings that belong to the previous word, and prefixes.
const JA_SUFFIX = new Set([...'的者誌性化館版']);
const JA_PREFIX = new Set([...'再各全新']);
const HIRAGANA = /^[぀-ゟ]{1,3}$/; // particles and verb endings
const DATE_UNIT = /^[年月日号號條条項项個个種种]$/;
// Two or more Latin words in a row, with the particle that follows them.
const LATIN_NAME = /\p{Script=Latin}[\p{Script=Latin}\d&.'’-]*(?:\s+[\p{Script=Latin}&][\p{Script=Latin}\d&.'’-]*)+(?:\s*[的がのはをとにへ])?/u;

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function isPhraseLocale(locale: string): boolean {
  return /^(zh|ja)/.test(locale);
}

const size = (word: string) => [...word].filter((ch) => !PUNCT.test(ch)).length;

function segments(clause: string, ja: boolean): string[] {
  const cuts = new Set<number>();
  for (const { index } of new Intl.Segmenter(ja ? 'ja' : 'zh', { granularity: 'word' }).segment(clause)) cuts.add(index);
  if (!ja) for (const match of clause.matchAll(ZH_WORD)) {
    const end = match.index + match[0].length;
    for (let i = match.index + 1; i < end; i++) cuts.delete(i);
    cuts.add(match.index).add(end);
  }
  const at = [...cuts].sort((a, b) => a - b);
  return at.map((from, i) => clause.slice(from, at[i + 1])).filter(Boolean);
}

function words(clause: string, ja: boolean): string[] {
  const out: string[] = [];
  let carry = '';
  let loose = false; // the last item is a run of single characters
  for (const segment of segments(clause, ja)) {
    const single = [...segment].length === 1;
    const previous = out[out.length - 1] ?? '';
    const suffix = CLOSING.test(segment)
      || (single && (ja ? JA_SUFFIX : ZH_SUFFIX).has(segment))
      || (ja && HIRAGANA.test(segment) && !PUNCT.test(previous.slice(-1)) && size(previous) + segment.length <= (single ? 9 : 7))
      || (/\d$/.test(previous) && DATE_UNIT.test(segment));
    if (suffix && !carry && out.length) { out[out.length - 1] += segment; continue; }
    if (OPENING.test(segment) || (single && (ja ? JA_PREFIX : ZH_PREFIX).has(segment))) { carry += segment; continue; }
    // Single characters in a row are a word the dictionary lacks ("涵蓋", "彌敦道"): keep them together.
    const han = !ja && single && /[\u3400-\u9fff]/.test(segment);
    if (han && loose && !carry && !PUNCT.test(previous.slice(-1)) && size(previous) < 5) { out[out.length - 1] += segment; continue; }
    out.push(carry + segment);
    loose = han && !carry;
    carry = '';
  }
  if (carry) out.push(carry);
  return out;
}

// A last line of one short word looks like a mistake: keep it with the word before.
function joinLast(list: string[]): string[] {
  if (list.length < 3) return list;
  const last = list[list.length - 1];
  const before = list[list.length - 2];
  if (size(last) > 2 || size(before) + size(last) > 7 || /\s$/.test(before)) return list;
  return [...list.slice(0, -2), before + last];
}

// "Vol. 3" and "No. 1" stay together, and a dash never starts a line.
const bindLatin = (html: string) =>
  html.replace(/\b(Vol|No)\.\s+(?=\d)/g, '$1.\u00a0').replace(/\s+([—–])(?=\s)/g, '\u00a0$1');

// Short compounds such as "real-world" stay on one line.
const latinHtml = (text: string) =>
  bindLatin(escapeHtml(text)).replace(/[\p{L}]+(?:-[\p{L}]+)+/gu, (word) => (word.length <= 12 ? `<span class="compound">${word}</span>` : word));

const wordsHtml = (text: string, ja: boolean) => joinLast(words(text, ja)).map(escapeHtml).join('<wbr>');

/** Text that is already HTML (entities stay as they are), Chinese only. */
export const breakable = (html: string): string => joinLast(words(html, false)).join('<wbr>');

/** Running text: whole words, no clause blocks. For leads and other short paragraphs. */
export function flowHtml(text: string, locale: string): string {
  if (!isPhraseLocale(locale)) return escapeHtml(text);
  return `<span class="whole-words">${wordsHtml(text, locale.startsWith('ja'))}</span>`;
}

function clauseHtml(clause: string, ja: boolean): string {
  const block = (html: string) => `<span class="phrase">${html}</span>`;
  const name = clause.match(LATIN_NAME);
  if (!name) return block(wordsHtml(clause, ja));
  const before = clause.slice(0, name.index);
  const after = clause.slice(name.index! + name[0].length);
  // An opening bracket or a closing mark stays with the name.
  if (/[（(「『《“]$/.test(before) || (after && CLOSING.test(after.trim()))) return block(wordsHtml(clause, ja));
  const part = (text: string) => (text.trim() ? block(wordsHtml(text.trim(), ja)) : '');
  const space = (text: string, edge: RegExp) => (edge.test(text) ? ' ' : '<wbr>');
  return [
    part(before),
    before.trim() ? space(before, /\s$/) : '',
    block(escapeHtml(name[0].trim())),
    after.trim() ? space(after, /^\s/) : '',
    part(after),
  ].join('');
}

export function phraseHtml(text: string, locale: string): string {
  if (!isPhraseLocale(locale)) return latinHtml(text);
  const ja = locale.startsWith('ja');
  if (isLatinTitle(text)) {
    if (!hasCjk(text)) return latinHtml(text);
    return text
      .split(/([\u3040-\u30ff\u3400-\u9fff]+)/)
      .map((part, index) => (index % 2 ? `<span class="whole-words">${wordsHtml(part, ja)}</span>` : latinHtml(part)))
      .join('');
  }
  const clauses: string[] = [];
  let current = '';
  for (const ch of text) {
    current += ch;
    if (PUNCT.test(ch)) { clauses.push(current); current = ''; }
  }
  if (current) clauses.push(current);
  // "數據、程式碼與補充材料": a short first item never stands alone on its line.
  for (let i = 0; i < clauses.length - 1; i += 1) {
    if (clauses[i].endsWith('、') && size(clauses[i]) <= 3) clauses.splice(i, 2, clauses[i] + clauses[i + 1]);
  }
  return clauses.map((clause) => clauseHtml(clause, ja)).join('<wbr>');
}
