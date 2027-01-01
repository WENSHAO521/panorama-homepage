import { breakable } from './phrases';

// A tag (quoted attributes may contain ">"), a comment, or an element whose content is not running text.
const MARKUP = /<!--[\s\S]*?-->|<(script|style|textarea|select|title|code|pre|svg)\b[\s\S]*?<\/\1>|<span class="(?:phrase|whole-words)">[\s\S]*?<\/span>|<(?:"[^"]*"|'[^']*'|[^'">])*>/g;
// Six characters or fewer stay on one line anyway.
const CHINESE = /(?:[\u3400-\u9fff][^\u3400-\u9fff]*){7}/;
const VOID = /^(?:area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
// Often flex or grid boxes, where a bare <wbr> could cut the text into several items.
const BOX = /^(?:a|button|summary|label|li)$/;

// Text put together from an English pattern: no space between two Chinese characters, and a Chinese full stop.
const HAN = '\\u3400-\\u9fff';
const SPACE = new RegExp(`(?<=[${HAN}]) +(?=[${HAN}])`, 'g');
const STOP = new RegExp(`(?<=[${HAN}])\\. +(?=[${HAN}])`, 'g');
const tidy = (value: string) => value.replace(STOP, '。').replace(SPACE, '');

/** Adds <wbr> between the words of Chinese text; typography.css forbids every other break. */
export function wrapChineseWords(html: string): string {
  const start = html.search(/<body\b/);
  if (start < 0) return html;
  const open: string[] = [];
  const text = (raw: string) => {
    const value = tidy(raw);
    if (!CHINESE.test(value)) return value;
    // Entities such as &amp; are left alone.
    const broken = value.split(/(&[#\w]+;)/).map((part, i) => (i % 2 ? part : breakable(part))).join('');
    if (!BOX.test(open[open.length - 1] ?? '') || !broken.includes('<wbr>')) return broken;
    const [, before, label, after] = broken.match(/^(\s*)([\s\S]*?)(\s*)$/)!;
    return `${before}<zh-words>${label}</zh-words>${after}`;
  };
  let out = html.slice(0, start);
  let from = start;
  for (const match of html.slice(start).matchAll(MARKUP)) {
    const at = start + match.index!;
    out += text(html.slice(from, at)) + match[0];
    from = at + match[0].length;
    const tag = match[0].match(/^<(\/?)([a-z][\w-]*)/i);
    if (!tag || match[1] || (match[0] !== '</span>' && match[0].endsWith('</span>'))) continue;
    const name = tag[2].toLowerCase();
    if (tag[1]) { const i = open.lastIndexOf(name); if (i >= 0) open.length = i; }
    else if (!VOID.test(name) && !match[0].endsWith('/>')) open.push(name);
  }
  return out + text(html.slice(from));
}
