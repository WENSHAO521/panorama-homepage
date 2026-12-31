import { hasProgrammeStatus } from '@/i18n/journal-status';
import imprintsData from '@/data/imprints.json';
import type { Imprint } from '@/types';
import { getActiveJournals, getJournalProgramme, hasJournalIssn } from './journals';

const imprints = imprintsData as Imprint[];

export function getAllImprints(): Imprint[] {
  return imprints;
}

export function getImprintBySlug(slug: string): Imprint | undefined {
  return imprints.find((i) => i.slug === slug);
}

/** Active journals under an imprint, alphabetized by title for the page locale. */
export function getJournalsForImprint(imprintSlug: string, locale = 'en') {
  const collator = new Intl.Collator(locale);
  return getActiveJournals()
    .filter((j) => j.imprint === imprintSlug)
    .sort((a, b) => collator.compare(a.title, b.title) || a.slug.localeCompare(b.slug, 'en'));
}

/** Complete imprint programme: active titles first, followed by journals in preparation. */
export function getImprintJournalProgramme(imprintSlug: string, locale = 'en') {
  if (!hasProgrammeStatus(locale)) return getJournalsForImprint(imprintSlug, locale);
  return getJournalProgramme().filter((j) => j.imprint === imprintSlug)
    .sort((a, b) => Number(hasJournalIssn(b)) - Number(hasJournalIssn(a)) || a.title.localeCompare(b.title, 'en'));
}
