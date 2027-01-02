/** Locales with the complete active/preparation journal programme. */
export function hasProgrammeStatus(locale: string): boolean {
  return ['en', 'zh-hans', 'zh-hant', 'ja', 'ko', 'de', 'fr', 'es', 'ru', 'ar'].includes(locale);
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
  if (locale === 'ja') return {
    active: '刊行中', preparation: '創刊準備中', all: 'すべての刊行状況', filter: '刊行状況で絞り込む',
    heading: '刊行状況', total: '合計', activeJournals: '刊行中の学術誌',
    beforeLink: 'ここでは投稿リンクのある刊行中の学術誌のみを掲載しています。刊行状況と対象範囲については、',
    link: '学術誌一覧', afterLink: 'をご確認ください。', inPreparation: '（創刊準備中）',
  };
  if (locale === 'ko') return {
    active: '발간 중', preparation: '창간 준비 중', all: '모든 발간 상태', filter: '학술지 발간 상태로 필터링',
    heading: '발간 상태', total: '합계', activeJournals: '발간 중인 학술지',
    beforeLink: '여기에는 투고 링크가 있는 발간 중인 학술지만 표시됩니다. 발간 상태 및 연구 범위는 ',
    link: '학술지 목록', afterLink: '을 확인하시기 바랍니다.', inPreparation: ' (창간 준비 중)',
  };
  if (locale === 'de') return {
    active: 'Laufend', preparation: 'In Vorbereitung', all: 'Alle Status', filter: 'Nach Zeitschriftenstatus filtern',
    heading: 'Zeitschriftenstatus', total: 'Gesamt', activeJournals: 'laufende Zeitschriften',
    beforeLink: 'Hier sind nur laufende Zeitschriften mit einem Einreichungslink aufgeführt. Status und Fachprofil der Zeitschriften finden Sie im ',
    link: 'Zeitschriftenverzeichnis', afterLink: '.', inPreparation: ' (in Vorbereitung)',
  };
  if (locale === 'fr') return {
    active: 'En activité', preparation: 'En préparation', all: 'Tous les statuts', filter: 'Filtrer par statut de revue',
    heading: 'Statut des revues', total: 'Total', activeJournals: 'revues en activité',
    beforeLink: 'Seules les revues en activité disposant d’un lien de soumission sont présentées ici. Pour connaître leur statut et leur périmètre, consultez le ',
    link: 'répertoire des revues', afterLink: '.', inPreparation: ' (en préparation)',
  };
  if (locale === 'es') return {
    active: 'En actividad', preparation: 'En preparación', all: 'Todos los estados', filter: 'Filtrar por estado de la revista',
    heading: 'Estado de las revistas', total: 'Total', activeJournals: 'revistas activas',
    beforeLink: 'Aquí solo se muestran las revistas activas que disponen de un enlace de envío. Consulte el estado y el ámbito de las revistas en el ',
    link: 'directorio de revistas', afterLink: '.', inPreparation: ' (en preparación)',
  };
  if (locale === 'ru') return {
    active: 'Выпускается', preparation: 'В подготовке', all: 'Все статусы', filter: 'Фильтровать по статусу журнала',
    heading: 'Статус журналов', total: 'Всего', activeJournals: 'действующих журналов',
    beforeLink: 'Здесь представлены только действующие журналы со ссылкой для подачи рукописи. Статус и тематику журналов можно уточнить в ',
    link: 'каталоге журналов', afterLink: '.', inPreparation: ' (в подготовке)',
  };
  if (locale === 'ar') return {
    active: 'نشطة', preparation: 'قيد الإعداد', all: 'جميع الحالات', filter: 'تصفية حسب حالة الدورية',
    heading: 'حالة الدوريات', total: 'الإجمالي', activeJournals: 'دوريات نشطة',
    beforeLink: 'تُعرض هنا الدوريات النشطة التي تتوفر لها روابط لتقديم المخطوطات فقط. للاطلاع على حالة الدوريات ونطاقها، راجع ',
    link: 'دليل الدوريات', afterLink: '.', inPreparation: ' (قيد الإعداد)',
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
  if (locale === 'ja') return `刊行中 ${active}誌 · 創刊準備中 ${preparation}誌`;
  if (locale === 'ko') return `발간 중 ${active}종 · 창간 준비 중 ${preparation}종`;
  if (locale === 'de') return `${active} ${full ? (active === 1 ? 'laufende Zeitschrift' : 'laufende Zeitschriften') : 'laufend'} · ${preparation} in Vorbereitung`;
  if (locale === 'fr') return `${active} ${full ? (active === 1 ? 'revue en activité' : 'revues en activité') : 'en activité'} · ${preparation} en préparation`;
  if (locale === 'es') return `${active} ${full ? (active === 1 ? 'revista activa' : 'revistas activas') : (active === 1 ? 'activa' : 'activas')} · ${preparation} en preparación`;
  if (locale === 'ar') return `الدوريات النشطة: ${active} · قيد الإعداد: ${preparation}`;
  if (locale === 'ru') {
    const form = new Intl.PluralRules('ru').select(active);
    const journal = form === 'one' ? 'действующий журнал' : form === 'few' ? 'действующих журнала' : 'действующих журналов';
    return `${active} ${journal} · ${preparation} в подготовке`;
  }
  return `${active} ${full ? (active === 1 ? 'active journal' : 'active journals') : 'active'} · ${preparation} in preparation`;
}
