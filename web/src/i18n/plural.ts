// Counted nouns. Russian and Arabic need more than a singular and a plural,
// so their strings list every form separated by "|":
//   ru: one|few|many         1 журнал, 3 журнала, 24 журналов
//   ar: one|two|few|other    1 دورية, 2 دوريتان, 3 دوريات, 24 دورية
// A string without "|" is returned unchanged, so other locales are unaffected.
const formOrder: Record<string, Intl.LDMLPluralRule[]> = {
  ru: ['one', 'few', 'many'],
  ar: ['one', 'two', 'few', 'other'],
};

export function countForm(text: string, count: number, locale: string): string {
  const forms = text.split('|');
  if (forms.length === 1) return text;
  const index = (formOrder[locale] ?? []).indexOf(new Intl.PluralRules(locale).select(count));
  return forms[index] ?? forms[forms.length - 1];
}

/** Sentence break after a counted phrase: Chinese and Japanese use "。" and no space. */
export function sentenceBreak(locale: string): string {
  return ['zh-hans', 'zh-hant', 'ja'].includes(locale) ? '。' : '. ';
}
