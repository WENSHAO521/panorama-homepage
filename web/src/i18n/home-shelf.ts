/** Controls of the homepage journal shelf. */
export interface ShelfCopy { all: string; wall: string; shelf: string; previous: string; next: string; filter: string }

const copy: Record<string, ShelfCopy> = {
  en: { all: 'All', wall: 'Show all covers', shelf: 'Back to the shelf', previous: 'Previous journal', next: 'Next journal', filter: 'Filter journals by imprint' },
  'zh-hans': { all: '全部', wall: '展开全部封面', shelf: '收起', previous: '上一种期刊', next: '下一种期刊', filter: '按出版品牌筛选期刊' },
  'zh-hant': { all: '全部', wall: '展開全部封面', shelf: '收起', previous: '上一種期刊', next: '下一種期刊', filter: '按出版品牌篩選期刊' },
  ja: { all: 'すべて', wall: '表紙をすべて表示', shelf: '本棚に戻す', previous: '前の学術誌', next: '次の学術誌', filter: '出版ブランドで絞り込む' },
  ko: { all: '전체', wall: '표지 모두 보기', shelf: '접기', previous: '이전 학술지', next: '다음 학술지', filter: '출판 브랜드로 필터링' },
  de: { all: 'Alle', wall: 'Alle Cover zeigen', shelf: 'Zurück zum Regal', previous: 'Vorherige Zeitschrift', next: 'Nächste Zeitschrift', filter: 'Zeitschriften nach Imprint filtern' },
  fr: { all: 'Toutes', wall: 'Voir toutes les couvertures', shelf: 'Revenir au rayon', previous: 'Revue précédente', next: 'Revue suivante', filter: 'Filtrer les revues par marque éditoriale' },
  es: { all: 'Todas', wall: 'Ver todas las portadas', shelf: 'Volver al estante', previous: 'Revista anterior', next: 'Revista siguiente', filter: 'Filtrar las revistas por sello' },
  ru: { all: 'Все', wall: 'Показать все обложки', shelf: 'Вернуться к полке', previous: 'Предыдущий журнал', next: 'Следующий журнал', filter: 'Фильтровать журналы по импринту' },
  ar: { all: 'الكل', wall: 'عرض جميع الأغلفة', shelf: 'العودة إلى الرف', previous: 'الدورية السابقة', next: 'الدورية التالية', filter: 'تصفية الدوريات حسب العلامة' },
};

export const getShelfCopy = (locale: string): ShelfCopy => copy[locale] ?? copy.en;
