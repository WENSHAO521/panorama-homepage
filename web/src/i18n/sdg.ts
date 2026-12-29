import type { LocaleCode } from './config';

export interface SdgReferenceCopy {
  sectionLabel: string;
  title: string;
  body: string;
  agendaLabel: string;
  siteLabel: string;
  guidelinesLabel: string;
  imageAlt: string;
  disclaimer: string;
}

export const sdgAgendaUrl = 'https://sdgs.un.org/2030agenda';
export const sdgSiteUrl = 'https://www.un.org/sustainabledevelopment';
export const sdgGuidelinesUrl = 'https://www.un.org/sustainabledevelopment/wp-content/uploads/2023/09/E_SDG_Guidelines_Sep20238.pdf';

const copy: Record<LocaleCode, SdgReferenceCopy> = {
  en: {
    sectionLabel: 'Sustainable development',
    title: 'Research in conversation with the 2030 Agenda',
    body: 'Some journals in our publishing programme use the Sustainable Development Goals as a reference for relevant research and editorial communication. This page links to official United Nations source materials and does not imply United Nations endorsement of Panorama Scholarly Group or any of its publications.',
    agendaLabel: 'Read the 2030 Agenda',
    siteLabel: 'Visit the UN SDG site',
    guidelinesLabel: 'Review the SDG logo guidelines',
    imageAlt: 'Sustainable Development Goals logo for use by non-United Nations entities, without the United Nations emblem',
    disclaimer: 'The content of this publication has not been approved by the United Nations and does not reflect the views of the United Nations or its officials or Member States.',
  },
  'zh-hans': {
    sectionLabel: '可持续发展',
    title: '呼应《2030年议程》的研究',
    body: '我们的部分期刊以可持续发展目标作为相关研究与编辑传播的参照。本页链接至联合国官方资料，不代表联合国认可 Panorama Scholarly Group 或其任何出版物。',
    agendaLabel: '阅读《2030年议程》',
    siteLabel: '访问联合国可持续发展目标网站',
    guidelinesLabel: '查看可持续发展目标标志使用指南',
    imageAlt: '供非联合国机构使用的可持续发展目标标志，不含联合国徽记',
    disclaimer: '本出版物的内容未经联合国核准，不代表联合国或其官员或会员国的观点。',
  },
  'zh-hant': {
    sectionLabel: '可持續發展',
    title: '呼應《2030年議程》的研究',
    body: '我們的部分期刊以可持續發展目標作為相關研究與編輯傳播的參照。本頁連結至聯合國官方資料，不代表聯合國認可 Panorama Scholarly Group 或其任何出版物。',
    agendaLabel: '閱讀《2030年議程》',
    siteLabel: '瀏覽聯合國可持續發展目標網站',
    guidelinesLabel: '查看可持續發展目標標誌使用指南',
    imageAlt: '供非聯合國機構使用的可持續發展目標標誌，不含聯合國徽記',
    disclaimer: '本出版物的內容未經聯合國核准，不代表聯合國或其官員或會員國的觀點。',
  },
  ja: {
    sectionLabel: '持続可能な開発',
    title: '「2030アジェンダ」と響き合う研究',
    body: '当グループの一部の学術誌では、関連する研究や編集上の発信にあたり、持続可能な開発目標（SDGs）を参照しています。このページでは国際連合の公式資料にリンクしていますが、国際連合がPanorama Scholarly Groupやその出版物を推奨していることを示すものではありません。',
    agendaLabel: '2030アジェンダを読む',
    siteLabel: '国連のSDGsサイトを見る',
    guidelinesLabel: 'SDGsロゴの使用ガイドラインを確認する',
    imageAlt: '国連以外の団体が使用するための、国連の紋章を含まない持続可能な開発目標（SDGs）ロゴ',
    disclaimer: '本出版物の内容は国際連合の承認を受けたものではなく、国際連合、その職員、または加盟国の見解を反映するものではありません。',
  },
  ko: {
    sectionLabel: "지속가능발전",
    title: '2030 의제와 함께하는 연구',
    body: '저희가 발행하는 일부 학술지는 관련 연구와 편집 커뮤니케이션에서 지속가능발전목표(SDGs)를 참고 틀로 삼습니다. 이 페이지는 유엔의 공식 자료로 연결되며, 유엔이 Panorama Scholarly Group이나 그 출판물을 보증한다는 뜻이 아닙니다.',
    agendaLabel: '2030 의제 읽기',
    siteLabel: '유엔 SDGs 사이트 바로가기',
    guidelinesLabel: 'SDG 로고 사용 지침 확인',
    imageAlt: '유엔 이외의 기관이 사용하는 지속가능발전목표 로고(유엔 엠블럼 없음)',
    disclaimer: '이 출판물의 내용은 유엔의 승인을 받은 것이 아니며, 유엔이나 그 관계자 또는 회원국의 견해를 반영하지 않습니다.',
  },
  de: {
    sectionLabel: 'Nachhaltige Entwicklung',
    title: 'Forschung im Dialog mit der Agenda 2030',
    body: 'Einige Zeitschriften unseres Verlagsprogramms nutzen die Ziele für nachhaltige Entwicklung (SDGs) als Bezugsrahmen für einschlägige Forschung und redaktionelle Kommunikation. Diese Seite verlinkt auf offizielle Materialien der Vereinten Nationen. Damit ist keine Unterstützung der Panorama Scholarly Group oder ihrer Publikationen durch die Vereinten Nationen verbunden.',
    agendaLabel: 'Agenda 2030 lesen',
    siteLabel: 'UN-Website zu den SDGs',
    guidelinesLabel: 'Richtlinien zum SDG-Logo',
    imageAlt: 'Logo der Ziele für nachhaltige Entwicklung zur Verwendung durch Organisationen außerhalb der Vereinten Nationen, ohne UN-Emblem',
    disclaimer: 'Der Inhalt dieser Veröffentlichung wurde nicht von den Vereinten Nationen genehmigt und gibt nicht die Ansichten der Vereinten Nationen, ihrer Amtsträger oder ihrer Mitgliedstaaten wieder.',
  },
  fr: {
    sectionLabel: 'Développement durable',
    title: 'La recherche en dialogue avec le Programme 2030',
    body: 'Certaines revues de notre programme éditorial prennent les objectifs de développement durable (ODD) comme référence pour des recherches et une communication éditoriale en rapport avec eux. Cette page renvoie aux documents officiels des Nations Unies et ne signifie pas que celles-ci approuvent Panorama Scholarly Group ou l’une de ses publications.',
    agendaLabel: 'Lire le Programme 2030',
    siteLabel: 'Voir le site des ODD de l’ONU',
    guidelinesLabel: 'Consulter les directives relatives au logo des ODD',
    imageAlt: 'Logo des objectifs de développement durable à l’usage des entités extérieures aux Nations Unies, sans l’emblème des Nations Unies',
    disclaimer: 'Le contenu de cette publication n’a pas été approuvé par les Nations Unies et ne reflète pas les vues de l’Organisation des Nations Unies, de ses fonctionnaires ou de ses États Membres.',
  },
  es: {
    sectionLabel: 'Desarrollo sostenible',
    title: 'La investigación en diálogo con la Agenda 2030',
    body: 'Algunas revistas de nuestro programa editorial toman los Objetivos de Desarrollo Sostenible como marco de referencia para la investigación y la comunicación editorial relacionadas con ellos. Esta página enlaza con materiales oficiales de las Naciones Unidas y no implica que las Naciones Unidas respalden a Panorama Scholarly Group ni a ninguna de sus publicaciones.',
    agendaLabel: 'Leer la Agenda 2030',
    siteLabel: 'Visitar el sitio de los ODS de la ONU',
    guidelinesLabel: 'Consultar las directrices de uso del logotipo de los ODS',
    imageAlt: 'Logotipo de los Objetivos de Desarrollo Sostenible para entidades no pertenecientes a las Naciones Unidas, sin el emblema de la ONU',
    disclaimer: 'El contenido de esta publicación no ha sido aprobado por las Naciones Unidas y no refleja las opiniones de las Naciones Unidas, sus funcionarios ni sus Estados Miembros.',
  },
  ru: {
    sectionLabel: 'Устойчивое развитие',
    title: 'Исследования и Повестка дня на период до 2030 года',
    body: 'Некоторые журналы нашей издательской программы ориентируются на Цели в области устойчивого развития, когда речь идёт о связанных с ними исследованиях и редакционных материалах. Эта страница ссылается на официальные материалы ООН и не означает, что ООН одобряет Panorama Scholarly Group или какие-либо её публикации.',
    agendaLabel: 'Читать Повестку дня на период до 2030 года',
    siteLabel: 'Сайт ООН о ЦУР',
    guidelinesLabel: 'Правила использования логотипа ЦУР',
    imageAlt: 'Логотип Целей в области устойчивого развития для организаций, не входящих в систему ООН, без эмблемы ООН',
    disclaimer: 'Содержание этой публикации не было одобрено Организацией Объединённых Наций и не отражает мнения Организации Объединённых Наций, её должностных лиц или государств-членов.',
  },
  ar: {
    sectionLabel: 'التنمية المستدامة',
    title: 'البحث وخطة عام 2030',
    body: 'تتخذ بعض دوريات برنامجنا أهداف التنمية المستدامة إطارًا مرجعيًا للبحوث والمواد التحريرية المتصلة بها. وتحيل هذه الصفحة إلى مواد رسمية للأمم المتحدة، ولا تعني أن الأمم المتحدة تؤيد Panorama Scholarly Group أو أيًا من منشوراتها.',
    agendaLabel: 'اقرأ خطة عام 2030',
    siteLabel: 'موقع الأمم المتحدة لأهداف التنمية المستدامة',
    guidelinesLabel: 'إرشادات استخدام شعار أهداف التنمية المستدامة',
    imageAlt: 'شعار أهداف التنمية المستدامة المخصص للجهات من خارج منظومة الأمم المتحدة، من دون شارة الأمم المتحدة',
    disclaimer: 'لم توافق الأمم المتحدة على محتوى هذا المنشور، وهو لا يعبّر عن آراء الأمم المتحدة أو مسؤوليها أو الدول الأعضاء فيها.',
  },
};

export function getSdgReferenceCopy(locale = 'en'): SdgReferenceCopy {
  return copy[locale as LocaleCode] ?? copy.en;
}
