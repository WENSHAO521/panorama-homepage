/** Locales with the complete active/preparation journal programme. */
export function hasProgrammeStatus(locale: string): boolean {
  return ['en', 'zh-hans', 'zh-hant'].includes(locale);
}

export function getJournalStatusCopy(locale: string) {
  if (locale === 'zh-hans') return {
    active: '运营中', preparation: '筹备中', all: '全部状态', filter: '按期刊状态筛选',
    heading: '期刊状态', total: '合计', activeJournals: '种运营中期刊',
    beforeLink: '此处仅列出设有投稿链接的运营中期刊。期刊状态及学科范围请参阅',
    link: '期刊目录', afterLink: '。', inPreparation: '（筹备中）',
  };
  if (locale === 'zh-hant') return {
    active: '營運中', preparation: '籌備中', all: '全部狀態', filter: '按期刊狀態篩選',
    heading: '期刊狀態', total: '合計', activeJournals: '種營運中期刊',
    beforeLink: '此處僅列出設有投稿連結的營運中期刊。期刊狀態及學科範圍請參閱',
    link: '期刊目錄', afterLink: '。', inPreparation: '（籌備中）',
  };
  return {
    active: 'Active', preparation: 'In preparation', all: 'All statuses', filter: 'Filter by journal status',
    heading: 'Journal status', total: 'Total', activeJournals: 'active journals',
    beforeLink: 'Only active journals with a submission link are listed here. For journal status and scope, see the ',
    link: 'journal programme', afterLink: '.', inPreparation: ' (in preparation)',
  };
}

export function journalStatusSummary(locale: string, active: number, preparation: number, full = false): string {
  if (locale === 'zh-hans') return `${active} 种运营中 · ${preparation} 种筹备中`;
  if (locale === 'zh-hant') return `${active} 種營運中 · ${preparation} 種籌備中`;
  return `${active} ${full ? (active === 1 ? 'active journal' : 'active journals') : 'active'} · ${preparation} in preparation`;
}
