// One data model for the three homepage directions, so they can only differ in design.
import type { ImageMetadata } from 'astro';
import articleData from '@/data/articles.json';
import imprintsData from '@/data/imprints.json';
import type { Imprint } from '@/types';
import { bookShelf } from './book-shelf';
import { externalSystems } from '@/data/site';
import { getAnnouncements } from '@/data/announcements';
import { getLocalizedImprints } from '@/i18n/catalog';
import { getContent } from '@/i18n/content';
import { getJournalStatusCopy, hasProgrammeStatus, journalStatusSummary } from '@/i18n/journal-status';
import { getNavigationLabels } from '@/i18n/navigation';
import { countForm } from '@/i18n/plural';
import { getBooksCopy, getPublishingCopy } from '@/i18n/sections';
import { getStandardsCopy } from '@/i18n/standards';
import { localizePath } from '@/i18n/utils';
import { isRetractedArticle } from '@/lib/articleFilter.mjs';
import { getJournalCoverAsset } from '@/lib/assets/journalCovers';
import { getImprintJournalProgramme } from '@/lib/content/imprints';
import { getJournalProgramme, hasJournalIssn } from '@/lib/content/journals';

// The journals' own banner artwork, cropped below the lettering.
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/home/*.jpg', { eager: true });
export const art = (name: string) => files[`/src/assets/home/${name}.jpg`]?.default;

const others: Record<string, string> = { 'zh-hans': ' 等', 'zh-hant': ' 等', ja: ' ほか', ko: ' 외' };
// Journals without a banner of their own borrow the closest one from their imprint.
const fallbackArt: Record<string, string> = {
  ridgeline: 'j-cssr', 'health-nexus': 'j-hndh', 'verdant-science': 'j-fsss', charter: 'j-jpoii', threnody: 'j-grahs',
};
const artByCover: Record<string, string> = {
  AFS: 'c-AFS', JESA: 'c-JESA', HealthNexus: 'c-HealthNexus', RGGD: 'c-RGGD', CRoPT: 'c-CRoPT',
  CPRT: 'j-cprt', CSGS: 'j-csgs', CSSR: 'j-cssr', FSSS: 'j-fsss', GGSR: 'j-ggsr', GRAHS: 'j-grahs', HNCBT: 'j-hncbt', HNDH: 'j-hndh',
  JLPCS: 'j-jlpcs', JPOII: 'j-jpoii', JSCC: 'j-jscc', REMR: 'j-pemr', PFR: 'landscape', RESONANCE: 'j-resonance', SES: 'j-ses', Silence: 'j-silence', TTS: 'j-tts',
};

export function homeModel(locale: string) {
  const t = getContent(locale);
  const nav = getNavigationLabels(locale);
  const path = (p: string) => localizePath(p, locale);
  const showProgramme = hasProgrammeStatus(locale);
  const statusCopy = getJournalStatusCopy(locale);
  const countJoin = ['zh-hans', 'zh-hant', 'ja', 'ko'].includes(locale) ? '' : ' ';
  const date = (value: string) =>
    new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : locale, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
      .format(new Date(value + 'T00:00:00Z'));

  const imprints = getLocalizedImprints(imprintsData as Imprint[], locale).map((imprint) => {
    const journals = getImprintJournalProgramme(imprint.slug, locale);
    const active = journals.filter(hasJournalIssn).length;
    return {
      ...imprint,
      href: path(`/imprints/${imprint.slug}/`),
      count: showProgramme
        ? journalStatusSummary(locale, active, journals.length - active)
        : `${journals.length}${countJoin}${countForm(t('common.journals'), journals.length, locale)}`,
      journals: journals.flatMap((journal) => {
        const cover = getJournalCoverAsset(journal.cover);
        const issn = journal.issn?.trim() || journal.eissn?.trim();
        return cover ? [{ ...journal, cover, issn, active: hasJournalIssn(journal), status: hasJournalIssn(journal) ? statusCopy.active : statusCopy.preparation }] : [];
      }),
    };
  });
  // Active titles, imprints taking turns so neighbouring covers differ.
  const longest = Math.max(...imprints.map((i) => i.journals.length));
  const mixed = Array.from({ length: longest }, (_, n) => imprints.flatMap((i) => i.journals[n] ?? [])).flat();

  const programme = getJournalProgramme();
  const articles = [...articleData.articles]
    .filter((article) => !isRetractedArticle(article))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((article) => {
      const journal = programme.find((j) => j.title === article.journal);
      const key = journal?.cover?.split('/').pop()?.replace('.png', '') ?? '';
      const imprint = journal?.imprint ?? 'ridgeline';
      return {
        ...article, imprint,
        cover: journal && getJournalCoverAsset(journal.cover),
        art: art(artByCover[key] ?? fallbackArt[imprint])!,
        dateLabel: date(article.publishedAt),
        byline: article.authors.length > 3 ? `${article.authors.slice(0, 3).join(', ')}${others[locale] ?? ' et al.'}` : article.authors.join(', '),
      };
    });

  // One article per journal, newest first.
  const seen = new Set<string>();
  const front = articles.filter((a) => !seen.has(a.journal) && seen.add(a.journal)).slice(0, 5);
  // Chinese and Japanese lines may break after the comma only.
  const statement = ['zh-hans', 'zh-hant', 'ja'].includes(locale) ? t('home.heroStatement').split(/(?<=[，、])/) : [t('home.heroStatement')];

  const isExternal = (value: string) => /^https?:\/\//i.test(value);
  const announcements = getAnnouncements(locale)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((item) => ({
      title: item.title, date: item.date, dateLabel: date(item.date),
      link: isExternal(item.href) ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : { href: path(item.href) },
      external: isExternal(item.href),
    }));

  const standardsCopy = getStandardsCopy(locale);
  const standards = ['/standards/editorial/', '/standards/ethics/', '/standards/open-access/', '/standards/research-assessment/']
    .flatMap((href) => standardsCopy.standards.filter((item) => item.href === href))
    .map((item) => ({ ...item, href: path(item.href) }));

  const booksCopy = getBooksCopy(locale);
  const routes = getPublishingCopy(locale).routes;
  const catalogue = `${externalSystems.books}/books/`;
  const books = bookShelf.map((book) => ({ ...book, href: `${catalogue}${book.slug}/`, statusLabel: book.status === 'published' ? booksCopy.published : booksCopy.forthcoming }));

  const ext = { target: '_blank', rel: 'noopener noreferrer' };
  return {
    t, nav, path, ext, imprints, mixed, articles, front, statement, announcements, standards, books, booksCopy, routes, catalogue, showProgramme,
    research: externalSystems.research,
    newTab: ` (${t('common.opensNewTab')})`,
  };
}
