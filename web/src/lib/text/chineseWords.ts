import { breakable } from './phrases';

// A tag (quoted attributes may contain ">"), a comment, or an element whose content is not running text.
const MARKUP = /<!--[\s\S]*?-->|<(script|style|textarea|select|title|code|pre|svg)\b[\s\S]*?<\/\1>|<span class="(?:phrase|whole-words)">[\s\S]*?<\/span>|<(?:"[^"]*"|'[^']*'|[^'">])*>/g;
const CHINESE = /[\u3400-\u9fff]{3}/;

/** Adds <wbr> between the words of Chinese text; typography.css forbids every other break. */
export function wrapChineseWords(html: string): string {
  const start = html.search(/<body\b/);
  if (start < 0) return html;
  let out = html.slice(0, start);
  let from = start;
  // Entities such as &amp; are left alone.
  const text = (value: string) => value.split(/(&[#\w]+;)/).map((part) => (CHINESE.test(part) ? breakable(part) : part)).join('');
  for (const match of html.slice(start).matchAll(MARKUP)) {
    const at = start + match.index!;
    out += text(html.slice(from, at)) + match[0];
    from = at + match[0].length;
  }
  return out + text(html.slice(from));
}
