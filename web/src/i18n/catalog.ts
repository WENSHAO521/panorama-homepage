import type { LocaleCode } from './config';
import type { Imprint } from '@/types';

type ImprintCopy = {
  scope: string;
  description: string;
  disciplines: string[];
};

const imprintCopy: Record<string, Partial<Record<LocaleCode, ImprintCopy>>> = {
  ridgeline: {
    'zh-hans': { scope: '技术、工程与人工智能', description: "Ridgeline 是 Panorama Scholarly Group 旗下专注于技术、工程与应用人工智能研究的出版品牌。", disciplines: ['技术', '工程', '人工智能'] },
    'zh-hant': { scope: '技術、工程與人工智能', description: "Ridgeline 是 Panorama Scholarly Group 旗下專注於技術、工程與應用人工智能研究的出版品牌。", disciplines: ['技術', '工程', '人工智能'] },
    ja: { scope: 'テクノロジー・工学・AI', description: 'Ridgelineは、テクノロジー、工学、応用AIの研究を扱うPanorama Scholarly Groupの出版ブランドです。', disciplines: ['テクノロジー', '工学', '人工知能'] },
    ko: { scope: '기술·공학·인공지능', description: 'Ridgeline은 기술, 공학, 응용 인공지능 연구를 펴내는 Panorama Scholarly Group의 출판 브랜드입니다.', disciplines: ['기술', '공학', '인공지능'] },
    de: { scope: 'Technologie, Ingenieurwesen & KI', description: "Ridgeline ist das Imprint der Panorama Scholarly Group für Forschung zu Technologie, Ingenieurwesen und angewandter KI.", disciplines: ['Technologie', 'Ingenieurwesen', 'Künstliche Intelligenz'] },
    fr: { scope: 'Technologie, ingénierie et IA', description: 'Ridgeline, marque éditoriale de Panorama Scholarly Group consacrée aux recherches en technologie, ingénierie et IA appliquée.', disciplines: ['Technologie', 'Ingénierie', 'Intelligence artificielle'] },
    es: { scope: 'Tecnología, ingeniería e IA', description: "Ridgeline es el sello de Panorama Scholarly Group dedicado a la investigación en tecnología, ingeniería e IA aplicada.", disciplines: ['Tecnología', 'Ingeniería', 'Inteligencia artificial'] },
    ru: { scope: 'Технологии, инженерия и ИИ', description: 'Ridgeline — импринт Panorama Scholarly Group, который публикует исследования в области технологий, инженерии и прикладного ИИ.', disciplines: ['Технологии', 'Инженерия', 'Искусственный интеллект'] },
    ar: { scope: 'التكنولوجيا والهندسة والذكاء الاصطناعي', description: 'Ridgeline علامة نشر تابعة لمجموعة Panorama Scholarly Group تُعنى ببحوث التكنولوجيا والهندسة والذكاء الاصطناعي التطبيقي.', disciplines: ['التكنولوجيا', 'الهندسة', 'الذكاء الاصطناعي'] },
  },
  'health-nexus': {
    'zh-hans': { scope: '医学与健康科学', description: 'Health Nexus 是 Panorama Scholarly Group 旗下专注于医学、公共卫生与健康科学研究的出版品牌。', disciplines: ['医学', '公共卫生', '数字健康与医学人工智能'] },
    'zh-hant': { scope: '醫學與健康科學', description: 'Health Nexus 是 Panorama Scholarly Group 旗下專注於醫學、公共衛生與健康科學研究的出版品牌。', disciplines: ['醫學', '公共衛生', '數碼健康與醫學人工智能'] },
    ja: { scope: '医学・健康科学', description: 'Health Nexusは、医学、公衆衛生、健康科学の研究を扱うPanorama Scholarly Groupの出版ブランドです。', disciplines: ['医学', '公衆衛生', 'デジタルヘルス・医療AI'] },
    ko: { scope: '의학·보건과학', description: 'Health Nexus는 의학, 공중보건, 보건과학 연구를 펴내는 Panorama Scholarly Group의 출판 브랜드입니다.', disciplines: ['의학', '공중보건', '디지털 헬스·의료 AI'] },
    de: { scope: 'Medizin & Gesundheitswissenschaften', description: 'Health Nexus ist das Imprint der Panorama Scholarly Group für Forschung in Medizin, Public Health und Gesundheitswissenschaften.', disciplines: ['Medizin', 'Public Health', 'Digitale Gesundheit & medizinische KI'] },
    fr: { scope: 'Médecine et sciences de la santé', description: 'Health Nexus, marque éditoriale de Panorama Scholarly Group consacrée à la médecine, à la santé publique et aux sciences de la santé.', disciplines: ['Médecine', 'Santé publique', 'Santé numérique et IA médicale'] },
    es: { scope: 'Medicina y ciencias de la salud', description: 'Health Nexus es el sello de Panorama Scholarly Group dedicado a la investigación en medicina, salud pública y ciencias de la salud.', disciplines: ['Medicina', 'Salud pública', 'Salud digital e IA médica'] },
    ru: { scope: 'Медицина и науки о здоровье', description: 'Health Nexus — импринт Panorama Scholarly Group, который публикует исследования в области медицины, общественного здравоохранения и наук о здоровье.', disciplines: ['Медицина', "Общественное здравоохранение", 'Цифровая медицина и медицинский ИИ'] },
    ar: { scope: 'الطب وعلوم الصحة', description: 'Health Nexus علامة نشر تابعة لمجموعة Panorama Scholarly Group تُعنى ببحوث الطب والصحة العامة وعلوم الصحة.', disciplines: ['الطب', 'الصحة العامة', 'الصحة الرقمية والذكاء الاصطناعي الطبي'] },
  },
  'verdant-science': {
    'zh-hans': { scope: '可持续发展、环境与生命科学', description: 'Verdant Science 是 Panorama Scholarly Group 旗下专注于可持续发展、环境科学与生命科学研究的出版品牌。', disciplines: ['可持续发展', '环境科学', '生命科学'] },
    'zh-hant': { scope: '可持續發展、環境與生命科學', description: 'Verdant Science 是 Panorama Scholarly Group 旗下專注於可持續發展、環境科學與生命科學研究的出版品牌。', disciplines: ['可持續發展', '環境科學', '生命科學'] },
    ja: { scope: 'サステナビリティ・環境・生命科学', description: 'Verdant Scienceは、サステナビリティ、環境科学、生命科学の研究を扱うPanorama Scholarly Groupの出版ブランドです。', disciplines: ['サステナビリティ', '環境科学', '生命科学'] },
    ko: { scope: '지속가능성·환경·생명과학', description: 'Verdant Science는 지속가능성, 환경과학, 생명과학 연구를 펴내는 Panorama Scholarly Group의 출판 브랜드입니다.', disciplines: ['지속가능성', '환경과학', '생명과학'] },
    de: { scope: 'Nachhaltigkeit, Umwelt & Lebenswissenschaften', description: 'Verdant Science ist das Imprint der Panorama Scholarly Group für Forschung zu Nachhaltigkeit, Umwelt und Lebenswissenschaften.', disciplines: ['Nachhaltigkeit', 'Umweltwissenschaften', 'Lebenswissenschaften'] },
    fr: { scope: 'Durabilité, environnement et sciences de la vie', description: 'Verdant Science, marque éditoriale de Panorama Scholarly Group consacrée aux recherches sur la durabilité, l’environnement et les sciences de la vie.', disciplines: ['Durabilité', 'Sciences de l’environnement', 'Sciences de la vie'] },
    es: { scope: 'Sostenibilidad, medio ambiente y ciencias de la vida', description: 'Verdant Science es el sello de Panorama Scholarly Group dedicado a la investigación sobre sostenibilidad, medio ambiente y ciencias de la vida.', disciplines: ['Sostenibilidad', 'Ciencias ambientales', 'Ciencias de la vida'] },
    ru: { scope: 'Устойчивое развитие, окружающая среда и науки о жизни', description: 'Verdant Science — импринт Panorama Scholarly Group, который публикует исследования в области устойчивого развития, окружающей среды и наук о жизни.', disciplines: ['Устойчивое развитие', 'Науки об окружающей среде', 'Науки о жизни'] },
    ar: { scope: 'الاستدامة والبيئة وعلوم الحياة', description: 'Verdant Science علامة نشر تابعة لمجموعة Panorama Scholarly Group تُعنى ببحوث الاستدامة والبيئة وعلوم الحياة.', disciplines: ['الاستدامة', 'علوم البيئة', 'علوم الحياة'] },
  },
  charter: {
    'zh-hans': { scope: '政策、法律与治理', description: 'Charter 是 Panorama Scholarly Group 旗下专注于政策、法律与治理研究的出版品牌。', disciplines: ['公共政策', '法律', '治理'] },
    'zh-hant': { scope: '政策、法律與治理', description: 'Charter 是 Panorama Scholarly Group 旗下專注於政策、法律與治理研究的出版品牌。', disciplines: ['公共政策', '法律', '治理'] },
    ja: { scope: '政策・法・ガバナンス', description: 'Charterは、政策、法、ガバナンスの研究を扱うPanorama Scholarly Groupの出版ブランドです。', disciplines: ['公共政策', '法学', 'ガバナンス'] },
    ko: { scope: '정책·법·거버넌스', description: 'Charter는 정책, 법, 거버넌스 연구를 펴내는 Panorama Scholarly Group의 출판 브랜드입니다.', disciplines: ['공공정책', '법학', '거버넌스'] },
    de: { scope: "Politikgestaltung, Recht & Governance", description: "Charter ist das Imprint der Panorama Scholarly Group für Forschung zu Politikgestaltung, Recht und Governance.", disciplines: ["Politikgestaltung", 'Recht', 'Governance'] },
    fr: { scope: 'Politiques publiques, droit et gouvernance', description: 'Charter, marque éditoriale de Panorama Scholarly Group consacrée aux recherches sur les politiques publiques, le droit et la gouvernance.', disciplines: ['Politiques publiques', 'Droit', 'Gouvernance'] },
    es: { scope: 'Políticas públicas, derecho y gobernanza', description: 'Charter es el sello de Panorama Scholarly Group dedicado a la investigación sobre políticas públicas, derecho y gobernanza.', disciplines: ['Políticas públicas', 'Derecho', 'Gobernanza'] },
    ru: { scope: "Государственная политика, право и управление", description: 'Charter — импринт Panorama Scholarly Group, который публикует исследования в области государственной политики, права и управления.', disciplines: ['Государственная политика', 'Право', 'Управление'] },
    ar: { scope: 'السياسات العامة والقانون والحوكمة', description: 'Charter علامة نشر تابعة لمجموعة Panorama Scholarly Group تُعنى ببحوث السياسات العامة والقانون والحوكمة.', disciplines: ['السياسات العامة', 'القانون', 'الحوكمة'] },
  },
  threnody: {
    'zh-hans': { scope: '人文学科、艺术与哲学', description: 'Threnody 是 Panorama Scholarly Group 旗下专注于人文学科、艺术与哲学研究的出版品牌。', disciplines: ['人文学科', '艺术', '哲学'] },
    'zh-hant': { scope: '人文學科、藝術與哲學', description: 'Threnody 是 Panorama Scholarly Group 旗下專注於人文學科、藝術與哲學研究的出版品牌。', disciplines: ['人文學科', '藝術', '哲學'] },
    ja: { scope: '人文学・芸術・哲学', description: 'Threnodyは、人文学、芸術、哲学の研究を扱うPanorama Scholarly Groupの出版ブランドです。', disciplines: ['人文学', '芸術', '哲学'] },
    ko: { scope: '인문학·예술·철학', description: 'Threnody는 인문학, 예술, 철학 연구를 펴내는 Panorama Scholarly Group의 출판 브랜드입니다.', disciplines: ['인문학', '예술', '철학'] },
    de: { scope: 'Geisteswissenschaften, Kunst & Philosophie', description: 'Threnody ist das Imprint der Panorama Scholarly Group für Forschung in Geisteswissenschaften, Kunst und Philosophie.', disciplines: ['Geisteswissenschaften', 'Kunst', 'Philosophie'] },
    fr: { scope: 'Sciences humaines, arts et philosophie', description: 'Threnody, marque éditoriale de Panorama Scholarly Group consacrée aux recherches en sciences humaines, en arts et en philosophie.', disciplines: ['Sciences humaines', 'Arts', 'Philosophie'] },
    es: { scope: 'Humanidades, artes y filosofía', description: 'Threnody es el sello de Panorama Scholarly Group dedicado a la investigación en humanidades, artes y filosofía.', disciplines: ['Humanidades', 'Artes', 'Filosofía'] },
    ru: { scope: 'Гуманитарные науки, искусство и философия', description: 'Threnody — импринт Panorama Scholarly Group, который публикует исследования в области гуманитарных наук, искусства и философии.', disciplines: ['Гуманитарные науки', 'Искусство', 'Философия'] },
    ar: { scope: 'العلوم الإنسانية والفنون والفلسفة', description: 'Threnody علامة نشر تابعة لمجموعة Panorama Scholarly Group تُعنى ببحوث العلوم الإنسانية والفنون والفلسفة.', disciplines: ['العلوم الإنسانية', 'الفنون', 'الفلسفة'] },
  },
};

export function getLocalizedImprint(imprint: Imprint, locale = 'en'): Imprint {
  const localized = imprintCopy[imprint.slug]?.[locale as LocaleCode];
  return localized ? { ...imprint, ...localized } : imprint;
}

export function getLocalizedImprints(imprints: Imprint[], locale = 'en'): Imprint[] {
  return imprints.map((imprint) => getLocalizedImprint(imprint, locale));
}
