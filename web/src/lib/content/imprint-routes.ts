import { getNavigationLabels } from '@/i18n/navigation';
import { imprintText, type ImprintSlug } from '@/i18n/imprints';
import { localizePath } from '@/i18n/utils';

export type ImprintSection = 'journals' | 'research' | 'for-authors' | 'about';

/*
  Which copy keys (src/i18n/imprints.ts) fill each imprint page. The page
  components own the layout; the imprints differ only in what they have to say.
  A title given as several keys is one sentence broken over lines.
*/
interface Items { prefix: string; keys: string[]; body?: string }
interface Closing { kicker?: string; title: string[]; body?: string; links: { key: string; path: string }[] }
interface ImprintContent {
  /** Shown first wherever the imprint's journals are listed. */
  journalOrder: string[];
  submit: string;
  journals: { intro?: { title: string; body: string }; closing: Closing };
  research: {
    hero: { title: string[]; lede: string };
    position?: { kicker: string; title: string; bodies: string[] };
    fields: Items & { kicker: string; meta: string; journals?: Record<string, string[]> };
    principles?: Items & { kicker?: string; title: string; lede?: string };
  };
  authors: { hero: { title: string[]; lede: string }; steps: string[]; standards: string };
  about: {
    statement: { kicker: string; title: string; bodies: string[] };
    items: Items & { kicker: string; lead: string };
    closing: Closing;
  };
}

const journals = (key: string) => ({ key, path: 'journals/' });
const authors = (key: string) => ({ key, path: 'for-authors/' });
const research = (key: string) => ({ key, path: 'research/' });
const editorial = (key: string) => ({ key, path: '/standards/editorial/' });

export const imprintContent: Record<ImprintSlug, ImprintContent> = {
  ridgeline: {
    journalOrder: ['afs', 'jesa', 'pfr'],
    submit: 'submitResearch',
    journals: { closing: { kicker: 'authorsKicker', title: ['authorsTitleOne', 'authorsTitleTwo'], body: 'authorsBody', links: [authors('submitResearch')] } },
    research: {
      hero: { title: ['purposeTitleOne', 'purposeTitleTwo', 'purposeTitleThree'], lede: 'purposeBody' },
      fields: {
        kicker: 'areasKicker', meta: 'areasMeta', prefix: 'section.area.', keys: ['ai', 'engineering', 'sustainability', 'society', 'frontiers'],
        journals: { ai: ['afs'], engineering: ['jesa'], sustainability: ['pfr'], society: ['afs'], frontiers: ['pfr'] },
      },
    },
    authors: { hero: { title: ['authorsTitleOne', 'authorsTitleTwo'], lede: 'authorsBody' }, steps: ['choose', 'prepare', 'submit'], standards: 'section.authors.standards' },
    about: {
      statement: { kicker: 'section.about.purposeKicker', title: 'section.about.purposeTitle', bodies: ['section.about.purposeBodyOne', 'section.about.purposeBodyTwo'] },
      items: { kicker: 'section.about.principlesKicker', lead: 'section.about.principlesMeta', prefix: 'section.principle.', keys: ['rigour', 'responsibility', 'relevance'] },
      closing: { kicker: 'section.about.ctaKicker', title: ['section.about.ctaTitle'], links: [journals('exploreJournals'), authors('forAuthors')] },
    },
  },
  'health-nexus': {
    journalOrder: ['healthnexus', 'hndh', 'hncbt'],
    submit: 'submitResearch',
    journals: { closing: { kicker: 'section.journals.closingKicker', title: ['section.journals.closingTitle'], body: 'section.journals.closingBody', links: [authors('submitResearch')] } },
    research: {
      hero: { title: ['section.research.title'], lede: 'section.research.lede' },
      position: { kicker: 'section.research.positionKicker', title: 'section.research.positionTitle', bodies: ['section.research.positionBodyOne', 'section.research.positionBodyTwo'] },
      fields: { kicker: 'fieldsKicker', meta: 'fieldsMeta', prefix: 'field.', keys: ['clinical', 'public', 'digital', 'ai', 'cancer', 'translational'], journals: { clinical: ['healthnexus'], public: ['healthnexus'], digital: ['hndh'], ai: ['hndh'], cancer: ['hncbt'], translational: ['hncbt'] } },
      principles: { kicker: 'section.research.approachKicker', title: 'section.research.approachTitle', prefix: 'section.commitment.', keys: ['evidence', 'context', 'responsibility'] },
    },
    authors: { hero: { title: ['section.for-authors.title'], lede: 'section.for-authors.lede' }, steps: ['choose', 'prepare', 'submit'], standards: 'section.authors.standards' },
    about: {
      statement: { kicker: 'section.about.remitKicker', title: 'section.about.remitTitle', bodies: ['section.about.remitBodyOne', 'section.about.remitBodyTwo'] },
      items: { kicker: 'section.about.guidesKicker', lead: 'section.about.guidesMeta', prefix: 'section.principle.', keys: ['connected', 'open', 'durable', 'human'] },
      closing: { kicker: 'section.about.groupKicker', title: ['section.about.groupTitle'], body: 'section.about.groupBody', links: [editorial('section.about.groupLink'), journals('section.about.remitLink')] },
    },
  },
  'verdant-science': {
    journalOrder: ['csgs', 'fsss', 'rggd', 'ses'],
    submit: 'submitManuscript',
    journals: { closing: { kicker: 'section.journals.closingKicker', title: ['section.journals.closingTitle'], body: 'section.journals.closingBody', links: [authors('submitManuscript')] } },
    research: {
      hero: { title: ['researchTitle'], lede: 'researchBody' },
      fields: {
        kicker: 'section.about.fieldsKicker', meta: 'section.about.fieldsMeta', prefix: 'section.field.', keys: ['climate', 'food', 'land', 'rural', 'health'],
        journals: { climate: ['csgs'], food: ['fsss'], land: ['csgs', 'rggd'], rural: ['rggd'], health: ['ses'] },
      },
    },
    authors: { hero: { title: ['authorsTitle'], lede: 'authorsBody' }, steps: ['choose', 'prepare', 'submit'], standards: 'section.authors.standards' },
    about: {
      statement: { kicker: 'section.about.positionKicker', title: 'section.about.positionTitle', bodies: ['section.about.positionBodyOne', 'section.about.positionBodyTwo'] },
      items: { kicker: 'section.about.principlesKicker', lead: 'section.about.principlesTitle', prefix: 'section.principle.', keys: ['scope', 'evidence', 'relevance'] },
      closing: { kicker: 'section.about.authorsKicker', title: ['section.about.authorsTitle'], body: 'section.about.authorsBody', links: [authors('submitManuscript'), editorial('editorialStandards')] },
    },
  },
  charter: {
    journalOrder: ['jlpcs', 'cropt', 'ggsr', 'jpoii'],
    submit: 'submitManuscript',
    journals: { closing: { kicker: 'section.journals.closingKicker', title: ['section.journals.closingTitleOne', 'section.journals.closingTitleTwo'], body: 'section.journals.closingBody', links: [research('section.journals.closingLink')] } },
    research: {
      hero: { title: ['section.research.title'], lede: 'section.research.lede' },
      position: { kicker: 'section.research.positionKicker', title: 'section.research.positionTitle', bodies: ['section.research.positionBodyOne', 'section.research.positionBodyTwo'] },
      fields: { kicker: 'section.research.fieldsKicker', meta: 'section.research.fieldsMeta', prefix: 'field.', body: 'note', keys: ['law', 'psychology', 'communication', 'political', 'global', 'policy', 'oversight', 'computational', 'education', 'society'],
        journals: { law: ['jlpcs'], psychology: ['jlpcs', 'jscc'], communication: ['jscc', 'jlpcs'], political: ['cropt'], global: ['ggsr'], policy: ['pemr'], oversight: ['jpoii'], computational: ['cssr'], education: ['irels'], society: ['jscc'] } },
      principles: { kicker: 'section.research.assessKicker', title: 'section.research.assessTitle', lede: 'section.research.assessBody', prefix: 'section.principle.', keys: ['question', 'method', 'context', 'interdisciplinary'] },
    },
    authors: { hero: { title: ['section.for-authors.title'], lede: 'section.for-authors.lede' }, steps: ['find', 'argument', 'submit', 'review'], standards: 'section.authors.expectations' },
    about: {
      statement: { kicker: 'section.about.remitKicker', title: 'section.about.remitTitle', bodies: ['section.about.remitBodyOne', 'section.about.remitBodyTwo'] },
      items: { kicker: 'section.about.guidesKicker', lead: 'section.about.guidesMeta', prefix: 'section.commitment.', keys: ['independence', 'responsible', 'publicValue', 'durable'] },
      closing: { kicker: 'section.about.groupKicker', title: ['section.about.groupTitle'], body: 'section.about.groupBody', links: [editorial('section.about.groupLink'), authors('section.about.contactLink')] },
    },
  },
  threnody: {
    journalOrder: ['silence', 'resonance', 'tts', 'cprt', 'grhas', 'jdes'],
    submit: 'submitManuscript',
    journals: {
      intro: { title: 'section.journals.programmeTitle', body: 'section.journals.programmeBody' },
      closing: { kicker: 'section.journals.recordKicker', title: ['section.journals.recordTitleOne', 'section.journals.recordTitleTwo'], body: 'section.journals.recordBody', links: [research('section.journals.recordLink')] },
    },
    research: {
      hero: { title: ['section.research.title'], lede: 'section.research.lede' },
      position: { kicker: 'section.research.positionKicker', title: 'section.research.positionTitle', bodies: ['section.research.positionBodyOne', 'section.research.positionBodyTwo'] },
      fields: { kicker: 'section.research.fieldsKicker', meta: 'section.research.fieldsMeta', prefix: 'section.field.', keys: ['history', 'arts', 'belief', 'sound'],
        journals: { history: ['grhas'], arts: ['jdes', 'resonance'], belief: ['tts', 'cprt'], sound: ['silence', 'resonance'] } },
      principles: { title: 'section.research.principlesTitle', lede: 'section.research.principlesBody', prefix: 'section.principle.', keys: ['evidence', 'context', 'interdisciplinarity', 'record'] },
    },
    authors: { hero: { title: ['section.for-authors.title'], lede: 'section.for-authors.lede' }, steps: ['journal', 'argument', 'submit', 'review'], standards: 'section.authors.expectations' },
    about: {
      statement: { kicker: 'section.about.remitKicker', title: 'section.about.remitTitle', bodies: ['section.about.remitBodyOne', 'section.about.remitBodyTwo'] },
      items: { kicker: 'section.about.guidesKicker', lead: 'section.about.guidesMeta', prefix: 'section.commitment.', keys: ['independence', 'peerReview', 'correction', 'access'] },
      closing: { kicker: 'section.about.groupKicker', title: ['section.about.groupTitle'], body: 'section.about.groupBody', links: [editorial('section.about.groupLink'), journals('section.about.remitLink')] },
    },
  },
};

/** Copy lookups for one imprint in one locale. */
export function getImprintCopy(slug: ImprintSlug, locale: string) {
  // Korean puts spaces between words, but not between a number and its counter.
  const joiner = ['zh-hans', 'zh-hant', 'ja'].includes(locale) ? '' : ' ';
  const tx = (key: string) => imprintText(slug, locale, key, '');
  return {
    tx,
    joiner,
    join: (keys: string[]) => keys.map(tx).filter(Boolean).join(joiner),
    count: (n: number, key: string) => `${n}${locale === 'ko' ? '' : joiner}${tx(key)}`,
    items: ({ prefix, keys, body = 'body' }: Items) => keys.map((key) => ({ key, title: tx(`${prefix}${key}.title`), body: tx(`${prefix}${key}.${body}`) })),
    /** Paths starting with a slash are site paths; others sit under the imprint. */
    href: (path = '') => localizePath(path.startsWith('/') ? path : `/imprints/${slug}/${path}`, locale),
  };
}

export function sortImprintJournals<T extends { slug: string }>(slug: ImprintSlug, list: T[]): T[] {
  const order = imprintContent[slug].journalOrder;
  const rank = (item: T) => (order.includes(item.slug) ? order.indexOf(item.slug) : order.length);
  return [...list].sort((a, b) => rank(a) - rank(b));
}

/** The five-item imprint menu, pointing at real pages for every item. */
export function getImprintNavigation(slug: ImprintSlug, locale: string) {
  const labels = getNavigationLabels(locale);
  const base = `/imprints/${slug}/`;
  return [
    { key: 'home', label: labels.home, href: localizePath(base, locale) },
    { key: 'journals', label: labels.journals, href: localizePath(`${base}journals/`, locale) },
    { key: 'research', label: labels.research, href: localizePath(`${base}research/`, locale) },
    { key: 'for-authors', label: labels.forAuthors, href: localizePath(`${base}for-authors/`, locale) },
    { key: 'about', label: labels.about, href: localizePath(`${base}about/`, locale) },
  ];
}
