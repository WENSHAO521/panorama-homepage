// Classify explicit scholarly notices before broader announcement keywords.
export function classifyType(title) {
  const value = String(title || '').trim().toLowerCase();
  if (/^(?:\[(?:retraction(?: notice)?)\]|retraction(?: notice)?\s*[:—–-]|retraction of\b|notice of retraction\b)/i.test(value)) return 'Retraction';
  if (/^(?:\[(?:correction|corrigendum|erratum)\]|(?:correction|corrigendum|erratum)(?: notice)?\s*[:—–-]|correction to\b|corrigendum to\b|erratum to\b)/i.test(value)) return 'Correction';
  if (/^(?:\[expression of concern\]|expression of concern\s*[:—–-]|expression of concern (?:for|regarding|about)\b)/i.test(value)) return 'Expression of concern';
  if (value.includes('call for paper') || value.includes('call for submission')) return 'Call for papers';
  if (value.includes('recruit')) return 'Recruitment';
  if (/^\[publisher notice\]/i.test(value) || value.includes('launch') || value.includes('open')) return 'Notice';
  return 'Update';
}
