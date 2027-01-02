import type { LocaleCode } from './config';

export interface PublishingRouteCopy {
  title: string;
  description: string;
  label: string;
}

export interface PublishingPageCopy {
  title: string;
  metaDescription: string;
  overline: string;
  heroTitle: string;
  heroLede: string;
  exploreJournals: string;
  meetImprints: string;
  visualAria: string;
  visualLineOne: string;
  visualLineTwo: string;
  pathwaysOverline: string;
  pathwaysTitle: string;
  routes: PublishingRouteCopy[];
  imprintsOverline: string;
  imprintsTitle: string;
  imprintsLede: string;
  activeJournals: string;
  tableAria: string;
  imprintHeader: string;
  scopeHeader: string;
  programmeHeader: string;
  activeJournalsLabel: string;
  imprintsClosing: string;
  exploreAllImprints: string;
  nextOverline: string;
  nextTitle: string;
  nextBody: string;
  editorialStandards: string;
  contactGroup: string;
}

export type BookFormatKind = 'monograph' | 'edited' | 'report' | 'textbook' | 'proceedings' | 'thesis' | 'interdisciplinary';

export interface BookFormatCopy {
  /** Which page drawing stands for the format (components/book/BookFormatPage.astro). */
  kind: BookFormatKind;
  name: string;
  description: string;
}

export interface BooksPageCopy {
  title: string;
  metaDescription: string;
  overline: string;
  heroTitle: string;
  heroLede: string;
  heroAlt: string;
  browseBooks: string;
  submitProposal: string;
  actionsAria: string;
  pathsTitle: string;
  readersTitle: string;
  readersBody: string;
  visitPlatform: string;
  authorsTitle: string;
  authorsBody: string;
  programmeOverline: string;
  programmeTitle: string;
  programmeIntro: string;
  published: string;
  forthcoming: string;
  formats: BookFormatCopy[];
  ctaTitle: string;
  exploreBooks: string;
}

const publishing: Record<LocaleCode, PublishingPageCopy> = {
  en: {
    title: 'Publishing',
    metaDescription: 'Explore the journals, books, imprints and publishing standards of Panorama Scholarly Group.',
    overline: 'The publishing programme',
    heroTitle: 'Advancing scholarship through distinctive publishing imprints',
    heroLede: 'Through our journals, books and imprints, we provide a distinct publishing home for rigorous scholarship.',
    exploreJournals: 'Explore journals', meetImprints: 'Meet the imprints',
    visualAria: 'Five publishing imprints connected through one publishing programme', visualLineOne: 'Five distinctive imprints.', visualLineTwo: 'Shared editorial standards.',
    pathwaysOverline: 'How the programme is organised', pathwaysTitle: 'One group. Diverse approaches to scholarship.',
    routes: [
      { title: 'Journals', description: 'Active scholarly journals and new titles in preparation across five publishing imprints.', label: 'Explore journals' },
      { title: 'Books', description: 'Scholarly monographs and edited volumes developed through the Panorama Scholarly Books programme.', label: 'Explore books' },
      { title: 'Standards', description: 'Principles for editorial practice, publication ethics, open access and accessibility.', label: 'Read standards' },
    ],
    imprintsOverline: 'Our five imprints', imprintsTitle: 'Distinctive identities. Shared standards.', imprintsLede: 'Five distinctive imprints united by a commitment to rigorous, open and accountable scholarship.',
    activeJournals: 'active journals', tableAria: 'Panorama Scholarly Group imprints', imprintHeader: 'Imprint', scopeHeader: 'Scope', programmeHeader: 'Programme', activeJournalsLabel: 'Journal status',
    imprintsClosing: 'Each imprint has a distinct editorial remit and shares the Group’s commitment to quality and access.', exploreAllImprints: 'Explore all imprints',
    nextOverline: 'Authors. Editors. Partners.', nextTitle: 'Move scholarship forward, together', nextBody: 'We work with researchers, editors, institutions and scholarly communities to support rigorous research, responsible publishing and the dissemination of knowledge.', editorialStandards: 'Read editorial standards', contactGroup: 'Contact the group',
  },
  'zh-hans': {
    title: '出版', metaDescription: '了解 Panorama Scholarly Group 的期刊、图书、出版品牌与出版标准。', overline: '出版业务', heroTitle: '各具特色的出版品牌，共同推动学术发展', heroLede: '我们通过期刊、图书和出版品牌，出版严谨的研究，回应当下的重要问题。', exploreJournals: '浏览期刊', meetImprints: '了解出版品牌', visualAria: '五个出版品牌同属一个出版体系', visualLineOne: '五个出版品牌，', visualLineTwo: '共同的编辑标准。', pathwaysOverline: '业务构成', pathwaysTitle: '一个集团，多种方式走近学术',
    routes: [{ title: '期刊', description: '五个出版品牌旗下运营中及筹备中的学术期刊，可直达各刊网站。', label: '浏览期刊' }, { title: '图书', description: '通过 Panorama Scholarly Books 出版的学术专著与编著。', label: '浏览图书' }, { title: '标准', description: '编辑、伦理、开放获取与无障碍原则，保障负责任的出版。', label: '阅读标准' }],
    imprintsOverline: '我们的五个出版品牌', imprintsTitle: '特色鲜明，标准一致', imprintsLede: '五大出版品牌，秉持共同承诺：学术应当开放、负责任。', activeJournals: '种在办期刊', tableAria: 'Panorama Scholarly Group 出版品牌', imprintHeader: '出版品牌', scopeHeader: '领域', programmeHeader: '简介', activeJournalsLabel: '期刊状态', imprintsClosing: '每个出版品牌各有特色，也同样重视质量，致力于让研究开放易得。', exploreAllImprints: '了解全部出版品牌', nextOverline: '作者、编辑与合作伙伴', nextTitle: '携手推动学术发展', nextBody: '我们与研究人员、编辑、机构和学术界携手，以清晰、严谨的态度策划、出版和传播研究，让成果走向世界。', editorialStandards: '阅读编辑标准', contactGroup: '联系集团',
  },
  'zh-hant': {
    title: '出版', metaDescription: '了解 Panorama Scholarly Group 的期刊、圖書、出版品牌與出版標準。', overline: '出版業務', heroTitle: '各具特色的出版品牌，共同推動學術發展', heroLede: '我們透過期刊、圖書和出版品牌，出版嚴謹的研究，回應當下的重要問題。', exploreJournals: '瀏覽期刊', meetImprints: '了解出版品牌', visualAria: '五個出版品牌同屬一個出版體系', visualLineOne: '五個出版品牌，', visualLineTwo: '共同的編輯標準。', pathwaysOverline: '業務構成', pathwaysTitle: '一個集團，多種方式走近學術',
    routes: [{ title: '期刊', description: '五個出版品牌旗下營運中及籌備中的學術期刊，可直達各刊網站。', label: '瀏覽期刊' }, { title: '圖書', description: '透過 Panorama Scholarly Books 出版的學術專著與編著。', label: '瀏覽圖書' }, { title: '標準', description: '編輯、倫理、開放取用與無障礙原則，保障負責任的出版。', label: '閱讀標準' }],
    imprintsOverline: '我們的五個出版品牌', imprintsTitle: '特色鮮明，標準一致', imprintsLede: '五大出版品牌，秉持共同承諾：學術應當開放、負責任。', activeJournals: '種現行期刊', tableAria: 'Panorama Scholarly Group 出版品牌', imprintHeader: '出版品牌', scopeHeader: '領域', programmeHeader: '簡介', activeJournalsLabel: '期刊狀態', imprintsClosing: '每個出版品牌各有特色，也同樣重視質素，致力讓研究開放易得。', exploreAllImprints: '了解全部出版品牌', nextOverline: '作者、編輯與合作夥伴', nextTitle: '攜手推動學術發展', nextBody: '我們與研究人員、編輯、機構和學術界攜手，以清晰、嚴謹的態度策劃、出版和傳播研究，讓成果走向世界。', editorialStandards: '閱讀編輯標準', contactGroup: '聯絡集團',
  },
  ja: {
    title: '出版', metaDescription: 'Panorama Scholarly Groupの学術誌、書籍、出版ブランド、出版基準をご紹介します。', overline: '出版事業', heroTitle: '個性ある出版ブランドで、学術を前へ', heroLede: '学術誌、書籍、出版ブランドを通じて、厳密な研究と、いま向き合うべき問いにふさわしい場を提供します。', exploreJournals: '学術誌を見る', meetImprints: '出版ブランドを見る', visualAria: '1つの出版事業のもとに集まる5つの出版ブランド', visualLineOne: '5つの出版ブランド。', visualLineTwo: '1つの編集基準。', pathwaysOverline: '出版事業の構成', pathwaysTitle: '1つのグループに、学術へのいくつもの入口',
    routes: [{ title: '学術誌', description: '5つの出版ブランドが刊行する査読付き学術誌。各誌のウェブサイトに直接アクセスできます。', label: '学術誌を見る' }, { title: '書籍', description: 'Panorama Scholarly Booksが手がける学術専門書と論文集。', label: '書籍を見る' }, { title: '基準', description: '責任ある出版のための、編集、倫理、オープンアクセス、アクセシビリティの原則。', label: '基準を読む' }],
    imprintsOverline: '5つの出版ブランド', imprintsTitle: '個性はそれぞれ、基準は共通', imprintsLede: '開かれた、説明責任のある学術を目指す5つの出版ブランドです。', activeJournals: '誌を刊行中', tableAria: 'Panorama Scholarly Group の出版ブランド', imprintHeader: '出版ブランド', scopeHeader: '領域', programmeHeader: '概要', activeJournalsLabel: '刊行状況', imprintsClosing: '出版ブランドはそれぞれ個性ある編集の場を研究に提供し、質とアクセスへの約束を共有しています。', exploreAllImprints: 'すべての出版ブランドを見る', nextOverline: '著者、編集者、パートナーの皆さまへ', nextTitle: '学術を、ともに前へ', nextBody: '研究者、編集者、機関、学術コミュニティと協力し、研究を明確に、厳密に、世界へ向けて育て、出版し、届けています。', editorialStandards: '編集基準を読む', contactGroup: 'お問い合わせ',
  },
  ko: {
    title: '출판', metaDescription: 'Panorama Scholarly Group의 학술지, 도서, 출판 브랜드, 출판 기준을 살펴보세요.', overline: '출판 프로그램', heroTitle: '저마다의 편집 색깔로 학문을 발전시킵니다', heroLede: '학술지와 도서, 출판 브랜드를 통해 엄밀한 연구와 지금 중요한 질문이 자리 잡을 분명한 터전을 만듭니다.', exploreJournals: '학술지 둘러보기', meetImprints: '출판 브랜드 보기', visualAria: '하나의 출판 프로그램으로 연결된 다섯 출판 브랜드', visualLineOne: '다섯 출판 브랜드.', visualLineTwo: '하나의 편집 기준.', pathwaysOverline: '출판 프로그램 구성', pathwaysTitle: '하나의 그룹, 학문으로 가는 여러 갈래의 길',
    routes: [{ title: "학술지", description: '다섯 출판 브랜드가 발행하는 동료 심사 학술지. 각 학술지 웹사이트로 바로 이동할 수 있습니다.', label: '학술지 둘러보기' }, { title: '도서', description: 'Panorama Scholarly Books에서 펴내는 학술 단행본과 편저.', label: '도서 둘러보기' }, { title: '기준', description: '책임 있는 출판을 위한 편집, 윤리, 오픈 액세스, 접근성 원칙.', label: '기준 읽기' }],
    imprintsOverline: '다섯 출판 브랜드', imprintsTitle: '정체성은 다양하게, 기준은 하나로', imprintsLede: '다섯 출판 브랜드가 개방적이고 책임 있는 학문이라는 하나의 약속으로 이어집니다.', activeJournals: '종의 학술지를 발행하고 있습니다', tableAria: 'Panorama Scholarly Group 출판 브랜드', imprintHeader: "출판 브랜드", scopeHeader: '분야', programmeHeader: '소개', activeJournalsLabel: '발간 상태', imprintsClosing: '출판 브랜드마다 연구에 어울리는 고유한 편집 공간을 마련하면서, 품질과 접근성에 대한 약속은 함께 지킵니다.', exploreAllImprints: '모든 출판 브랜드 보기', nextOverline: '저자. 편집자. 파트너.', nextTitle: '학문의 내일을 함께 만들어 갑니다', nextBody: '연구자, 편집자, 기관, 학술 공동체와 함께 명료하고 엄밀하며 세계에 닿는 연구를 기획하고 출판하고 나눕니다.', editorialStandards: '편집 기준 읽기', contactGroup: '그룹에 문의하기',
  },
  de: {
    title: 'Verlag', metaDescription: 'Entdecken Sie die Zeitschriften, Bücher, Imprints und Publikationsstandards der Panorama Scholarly Group.', overline: 'Das Verlagsprogramm', heroTitle: 'Mit eigenständigen Imprints die Wissenschaft voranbringen', heroLede: 'Mit Zeitschriften, Büchern und Imprints geben wir fundierter Forschung und den drängenden Fragen unserer Zeit einen klaren redaktionellen Rahmen.', exploreJournals: 'Zeitschriften entdecken', meetImprints: 'Die Imprints kennenlernen', visualAria: 'Fünf redaktionelle Profile, verbunden in einem Verlagsprogramm', visualLineOne: 'Fünf Imprints.', visualLineTwo: 'Ein redaktioneller Standard.', pathwaysOverline: 'So ist das Programm aufgebaut', pathwaysTitle: 'Eine Gruppe. Viele Wege in die Wissenschaft.',
    routes: [{ title: 'Zeitschriften', description: 'Laufende Zeitschriften und Titel in Vorbereitung aus fünf Imprints, mit direktem Zugang zu den jeweiligen Zeitschriftenwebsites.', label: 'Zeitschriften entdecken' }, { title: 'Bücher', description: 'Wissenschaftliche Monografien und Sammelbände aus dem Programm von Panorama Scholarly Books.', label: 'Bücher entdecken' }, { title: 'Standards', description: 'Grundsätze zu Redaktion, Ethik, Open Access und Barrierefreiheit für verantwortungsvolles Publizieren.', label: 'Standards lesen' }],
    imprintsOverline: 'Unsere fünf Imprints', imprintsTitle: 'Eigenständige Profile. Gemeinsame Standards.', imprintsLede: 'Fünf redaktionelle Profile, vereint im Bekenntnis zu offener, verantwortungsvoller Wissenschaft.', activeJournals: 'laufende Zeitschriften', tableAria: 'Imprints der Panorama Scholarly Group', imprintHeader: 'Imprint', scopeHeader: 'Themen', programmeHeader: 'Programm', activeJournalsLabel: 'Zeitschriftenstatus', imprintsClosing: 'Jedes Imprint bietet Forschung einen eigenen redaktionellen Rahmen. Der Anspruch an Qualität und Zugänglichkeit ist überall derselbe.', exploreAllImprints: 'Alle Imprints entdecken', nextOverline: 'Autoren. Herausgeber. Partner.', nextTitle: 'Gemeinsam Wissenschaft voranbringen', nextBody: 'Gemeinsam mit Forschenden, Redaktionen, Institutionen und Fachgemeinschaften entwickeln, veröffentlichen und verbreiten wir Forschung – verständlich, sorgfältig und weltweit.', editorialStandards: 'Redaktionsstandards lesen', contactGroup: 'Gruppe kontaktieren',
  },
  fr: {
    title: 'Édition', metaDescription: 'Découvrez les revues, les livres, les marques éditoriales et les normes de publication de Panorama Scholarly Group.', overline: 'Le programme éditorial', heroTitle: 'Cinq univers éditoriaux pour faire avancer la recherche', heroLede: 'Avec nos revues, nos livres et nos marques éditoriales, nous offrons un cadre éditorial clair aux travaux rigoureux et aux questions qui comptent aujourd’hui.', exploreJournals: 'Découvrir les revues', meetImprints: 'Découvrir nos marques éditoriales', visualAria: 'Cinq identités éditoriales réunies dans un même programme', visualLineOne: 'Cinq marques éditoriales.', visualLineTwo: 'Une même exigence.', pathwaysOverline: 'L’organisation du programme', pathwaysTitle: 'Un groupe. Plusieurs chemins vers la recherche.',
    routes: [{ title: 'Revues', description: 'Des revues en activité et des titres en préparation répartis entre cinq marques éditoriales, avec un accès direct au site de chaque revue.', label: 'Découvrir les revues' }, { title: 'Livres', description: 'Monographies scientifiques et ouvrages collectifs publiés dans le cadre du programme Panorama Scholarly Books.', label: 'Découvrir les livres' }, { title: 'Normes', description: 'Principes éditoriaux, éthiques, d’accès ouvert et d’accessibilité pour une édition responsable.', label: 'Lire les normes' }],
    imprintsOverline: 'Nos cinq marques éditoriales', imprintsTitle: 'Des identités distinctes. Des exigences communes.', imprintsLede: 'Cinq univers éditoriaux unis par l’engagement en faveur d’une recherche ouverte et responsable.', activeJournals: 'revues en cours', tableAria: 'Marques éditoriales de Panorama Scholarly Group', imprintHeader: 'Marque éditoriale', scopeHeader: 'Domaines', programmeHeader: 'Programme', activeJournalsLabel: 'Statut des revues', imprintsClosing: 'Chaque marque éditoriale offre à la recherche un cadre qui lui est propre, avec un même engagement de qualité et d’accès.', exploreAllImprints: 'Voir toutes les marques éditoriales', nextOverline: 'Auteurs. Rédacteurs. Partenaires.', nextTitle: 'Faisons avancer la recherche, ensemble', nextBody: 'Avec les chercheurs, les rédacteurs, les institutions et les communautés scientifiques, nous élaborons, publions et diffusons une recherche claire, rigoureuse et d’envergure internationale.', editorialStandards: 'Lire les normes éditoriales', contactGroup: 'Contacter le groupe',
  },
  es: {
    title: 'Edición', metaDescription: 'Conozca las revistas, los libros, los sellos editoriales y las normas de Panorama Scholarly Group.', overline: 'El programa editorial', heroTitle: 'Mundos editoriales distintos para hacer avanzar el conocimiento', heroLede: 'Con nuestras revistas, libros y sellos, ofrecemos un espacio editorial bien definido a los trabajos rigurosos y a las preguntas que hoy importan.', exploreJournals: 'Ver las revistas', meetImprints: "Conocer los sellos editoriales", visualAria: 'Cinco identidades editoriales en un mismo programa', visualLineOne: 'Cinco sellos editoriales.', visualLineTwo: 'Un mismo nivel de exigencia.', pathwaysOverline: 'Estructura del programa editorial', pathwaysTitle: 'Un grupo. Varios caminos hacia el conocimiento.',
    routes: [{ title: 'Revistas', description: 'Revistas académicas activas y nuevos títulos en preparación en cinco sellos editoriales.', label: 'Ver las revistas' }, { title: 'Libros', description: 'Monografías académicas y obras colectivas publicadas en el programa Panorama Scholarly Books.', label: 'Ver los libros' }, { title: 'Normas', description: 'Principios editoriales, éticos, de acceso abierto y de accesibilidad para una edición responsable.', label: 'Leer las normas' }],
    imprintsOverline: 'Nuestros cinco sellos editoriales', imprintsTitle: 'Identidades propias. Normas comunes.', imprintsLede: 'Cinco mundos editoriales unidos por el compromiso con una investigación abierta y responsable.', activeJournals: 'revistas activas', tableAria: 'Sellos editoriales de Panorama Scholarly Group', imprintHeader: 'Sello', scopeHeader: 'Ámbito', programmeHeader: 'Programa', activeJournalsLabel: 'Estado de las revistas', imprintsClosing: 'Cada sello ofrece a la investigación un espacio editorial propio, con un mismo compromiso con la calidad y el acceso.', exploreAllImprints: 'Ver todos los sellos', nextOverline: 'Autores. Editores. Socios.', nextTitle: 'Hagamos avanzar juntos el conocimiento', nextBody: 'Trabajamos con investigadores, editores, instituciones y comunidades académicas para desarrollar, publicar y difundir una investigación clara, rigurosa y de alcance internacional.', editorialStandards: 'Leer las normas editoriales', contactGroup: 'Contactar con el grupo',
  },
  ru: {
    title: 'Издательство', metaDescription: 'Познакомьтесь с журналами, книгами, импринтами и стандартами Panorama Scholarly Group.', overline: 'Издательская программа', heroTitle: 'Разные редакционные миры, которые продвигают науку', heroLede: 'В журналах, книгах и импринтах мы создаём чёткое редакционное пространство для строгих исследований и вопросов, важных сегодня.', exploreJournals: 'Все журналы', meetImprints: 'Наши импринты', visualAria: 'Пять редакционных лиц в одной издательской программе', visualLineOne: 'Пять импринтов.', visualLineTwo: 'Единый уровень требований.', pathwaysOverline: 'Устройство издательской программы', pathwaysTitle: 'Одна группа. Несколько путей к научной публикации.',
    routes: [{ title: 'Журналы', description: 'Действующие научные журналы и новые издания в подготовке в рамках пяти издательских импринтов.', label: 'Все журналы' }, { title: 'Книги', description: 'Научные монографии и сборники, которые выходят в программе Panorama Scholarly Books.', label: 'Наши книги' }, { title: 'Стандарты', description: 'Редакционные и этические принципы, открытый доступ и доступность сайта: основы ответственного издательства.', label: 'Наши стандарты' }],
    imprintsOverline: 'Пять наших импринтов', imprintsTitle: 'Разные лица. Общие стандарты.', imprintsLede: 'Пять издательских направлений, объединённых приверженностью открытой и ответственной науке.', activeJournals: 'действующий журнал|действующих журнала|действующих журналов', tableAria: 'Импринты Panorama Scholarly Group', imprintHeader: 'Импринт', scopeHeader: 'Тематика', programmeHeader: 'Программа', activeJournalsLabel: 'Статус журналов', imprintsClosing: 'Каждый импринт даёт исследованиям своё редакционное пространство, и все они одинаково заботятся о качестве и доступе.', exploreAllImprints: 'Все импринты', nextOverline: 'Авторы. Редакторы. Партнёры.', nextTitle: 'Развиваем науку вместе', nextBody: 'Вместе с исследователями, редакторами, организациями и научными сообществами мы готовим, публикуем и распространяем ясные и строгие исследования международного уровня.', editorialStandards: 'Редакционные стандарты', contactGroup: 'Связаться с группой',
  },
  ar: {
    title: 'النشر', metaDescription: 'تعرّف إلى دوريات Panorama Scholarly Group وكتبها وعلامات النشر التابعة لها ومعاييرها.', overline: 'برنامج النشر', heroTitle: 'عوالم تحريرية متميزة ترتقي بالمعرفة', heroLede: 'نوفّر من خلال دورياتنا وكتبنا وعلامات النشر لدينا مساحة تحريرية واضحة للبحوث الرصينة وللأسئلة المهمة اليوم.', exploreJournals: 'تصفّح الدوريات', meetImprints: 'تعرّف إلى علامات النشر', visualAria: "خمس هويات تحريرية يجمعها برنامج نشر واحد", visualLineOne: 'خمس علامات نشر.', visualLineTwo: 'معايير تحريرية مشتركة.', pathwaysOverline: 'بنية برنامج النشر', pathwaysTitle: 'مجموعة واحدة. وطرق عدة إلى النشر العلمي.',
    routes: [{ title: 'الدوريات', description: 'دوريات علمية نشطة وعناوين جديدة قيد الإعداد ضمن خمس علامات نشر.', label: 'تصفّح الدوريات' }, { title: 'الكتب', description: 'كتب علمية متخصصة وكتب جماعية تصدر ضمن برنامج Panorama Scholarly Books.', label: 'تصفّح الكتب' }, { title: 'المعايير', description: 'مبادئ التحرير والأخلاقيات والوصول المفتوح وإمكانية الوصول من أجل نشر مسؤول.', label: 'اقرأ المعايير' }],
    imprintsOverline: 'علامات النشر الخمس', imprintsTitle: 'هويات متميزة. معايير مشتركة.', imprintsLede: 'خمسة عوالم تحريرية يجمعها الالتزام بعلم مفتوح ومسؤول.', activeJournals: 'دورية جارية|دوريتان جاريتان|دوريات جارية|دورية جارية', tableAria: 'علامات النشر في Panorama Scholarly Group', imprintHeader: 'علامة النشر', scopeHeader: 'النطاق', programmeHeader: 'البرنامج', activeJournalsLabel: 'حالة الدوريات', imprintsClosing: 'تمنح كل علامة نشر البحوث مساحة تحريرية خاصة بها، ويجمعها التزام واحد بالجودة والإتاحة.', exploreAllImprints: 'جميع علامات النشر', nextOverline: 'مؤلفون. محررون. شركاء.', nextTitle: 'لنرتقِ بالمعرفة معًا', nextBody: 'نعمل مع الباحثين والمحررين والمؤسسات والأوساط العلمية على إعداد بحوث واضحة ورصينة ذات حضور دولي، ونشرها وإيصالها إلى قرائها.', editorialStandards: 'اقرأ المعايير التحريرية', contactGroup: 'تواصل مع المجموعة',
  },
};

const books: Record<LocaleCode, BooksPageCopy> = {
  en: {
    title: 'Books', metaDescription: 'Explore published and forthcoming scholarly books, book series and proposal guidelines from Panorama Scholarly Books.', overline: 'Panorama Scholarly Books', heroTitle: 'From scholarly research to books', heroLede: 'Panorama Scholarly Books is the academic book publishing imprint of Panorama Scholarly Group Limited, with a programme spanning the humanities, social sciences, education and interdisciplinary research.', heroAlt: "Covers of published and forthcoming titles from Panorama Scholarly Books", browseBooks: 'Browse the catalogue', submitProposal: 'How to submit a proposal', actionsAria: 'Book programme actions', pathsTitle: 'Books for readers, authors and editors', readersTitle: 'For readers', readersBody: 'Explore published and forthcoming titles across the humanities, social sciences and interdisciplinary fields. Individual catalogue records provide publication status, edition-specific ISBNs where assigned, and availability or access arrangements.', visitPlatform: 'Browse the catalogue', authorsTitle: 'For authors and editors', authorsBody: 'We welcome book proposals within the imprint’s published scope. Projects undergo editorial screening and evaluation, with external expert review where appropriate. Publication is subject to acceptance, agreed publishing terms and final approval.', programmeOverline: 'Our publishing programme', programmeTitle: 'Types of work considered', programmeIntro: 'The following categories are within the scope of our author guidelines. Consult the book platform for series-specific requirements, proposal documents, publication procedures and applicable fees.', published: 'Published', forthcoming: 'Forthcoming', formats: [{ kind: 'monograph', name: 'Monographs', description: 'Sustained original research on a defined subject.' }, { kind: 'edited', name: 'Edited volumes', description: 'Original chapters brought together by one or more editors.' }, { kind: 'report', name: 'Research reports', description: 'Structured findings from research projects, reviews or policy investigations.' }, { kind: 'textbook', name: 'Academic textbooks', description: 'Pedagogically structured works for higher education.' }, { kind: 'proceedings', name: 'Conference proceedings', description: 'Collections of peer-reviewed conference papers.' }, { kind: 'thesis', name: 'Doctoral thesis-based books', description: 'Substantially revised and expanded works based on doctoral theses.' }, { kind: 'interdisciplinary', name: 'Interdisciplinary works', description: 'Research that engages more than one field of enquiry.' }], ctaTitle: 'Ideas travel further together', exploreBooks: 'Browse the catalogue',
  },
  'zh-hans': {
    title: "图书",
    metaDescription: "了解 Panorama Scholarly Books 已出版及即将出版的学术图书、丛书及选题申报指南。",
    overline: "Panorama Scholarly Books",
    heroTitle: "从学术研究到图书出版",
    heroLede: "Panorama Scholarly Books 是全景學術集團有限公司（Panorama Scholarly Group Limited）旗下的学术图书出版品牌，出版方向涵盖人文学科、社会科学、教育及跨学科研究。",
    heroAlt: "Panorama Scholarly Books 已出版及即将出版的图书封面",
    browseBooks: "浏览图书目录",
    submitProposal: "了解图书选题提交方式",
    actionsAria: "图书出版业务",
    pathsTitle: "面向读者、作者及主编的学术图书出版",
    readersTitle: "面向读者",
    readersBody: "浏览人文、社会科学及跨学科领域已出版和即将出版的图书。具体目录记录列明出版状态、已分配的各版本 ISBN，以及供应或获取方式。",
    visitPlatform: "浏览图书目录",
    authorsTitle: "面向作者与主编",
    authorsBody: "欢迎提交符合本品牌公布出版范围的图书选题。项目须经编辑初审和评估，并视需要安排外部专家评审。是否出版取决于录用决定、商定的出版条款及最终批准。",
    programmeOverline: "我们的图书出版",
    programmeTitle: "受理的著作类型",
    programmeIntro: "以下类别属于作者指南所列出版范围。具体丛书要求、选题文件、出版流程及适用费用，请参阅图书出版平台。",
    published: "已出版",
    forthcoming: "即将出版",
    formats: [{"kind":"monograph","name":"学术专著","description":"围绕明确主题展开的系统性原创研究。"},{"kind":"edited","name":"编著","description":"由一位或多位主编组织汇集的原创章节。"},{"kind":"report","name":"研究报告","description":"研究项目、综述或政策调查形成的结构化成果。"},{"kind":"textbook","name":"学术教材","description":"面向高等教育、具有明确教学结构的著作。"},{"kind":"proceedings","name":"会议论文集","description":"经过同行评议的会议论文汇编。"},{"kind":"thesis","name":"博士论文改编著作","description":"以博士论文为基础，经充分修订和扩充形成的著作。"},{"kind":"interdisciplinary","name":"跨学科著作","description":"涉及多个学科领域的研究。"}],
    ctaTitle: "携手推动学术思想传播",
    exploreBooks: "浏览图书目录",
  },
  'zh-hant': {
    title: "圖書",
    metaDescription: "了解 Panorama Scholarly Books 已出版及即將出版的學術圖書、叢書及出版提案指南。",
    overline: "Panorama Scholarly Books",
    heroTitle: "從學術研究到圖書出版",
    heroLede: "Panorama Scholarly Books 是全景學術集團有限公司（Panorama Scholarly Group Limited）旗下的學術圖書出版品牌，出版方向涵蓋人文學科、社會科學、教育及跨學科研究。",
    heroAlt: "Panorama Scholarly Books 已出版及即將出版的圖書封面",
    browseBooks: "瀏覽圖書目錄",
    submitProposal: "了解圖書提案提交方式",
    actionsAria: "圖書出版業務",
    pathsTitle: "面向讀者、作者及主編的學術圖書出版",
    readersTitle: "面向讀者",
    readersBody: "瀏覽人文、社會科學及跨學科領域已出版和即將出版的圖書。具體目錄記錄列明出版狀態、已分配的各版本 ISBN，以及供應或取用方式。",
    visitPlatform: "瀏覽圖書目錄",
    authorsTitle: "面向作者與主編",
    authorsBody: "歡迎提交符合本品牌公布出版範圍的圖書提案。項目須經編輯初審和評估，並視需要安排外部專家評審。是否出版取決於錄用決定、商定的出版條款及最終批准。",
    programmeOverline: "我們的圖書出版",
    programmeTitle: "受理的著作類型",
    programmeIntro: "以下類別屬於作者指南所列出版範圍。具體叢書要求、提案文件、出版流程及適用費用，請參閱圖書出版平台。",
    published: "已出版",
    forthcoming: "即將出版",
    formats: [{"kind":"monograph","name":"學術專著","description":"圍繞明確主題開展的系統性原創研究。"},{"kind":"edited","name":"編著","description":"由一位或多位主編組織彙集的原創章節。"},{"kind":"report","name":"研究報告","description":"研究項目、綜述或政策調查形成的結構化成果。"},{"kind":"textbook","name":"學術教材","description":"面向高等教育、具有明確教學結構的著作。"},{"kind":"proceedings","name":"會議論文集","description":"經過同行評審的會議論文彙編。"},{"kind":"thesis","name":"博士論文改編著作","description":"以博士論文為基礎，經充分修訂和擴充形成的著作。"},{"kind":"interdisciplinary","name":"跨學科著作","description":"涉及多個學科領域的研究。"}],
    ctaTitle: "攜手推動學術思想傳播",
    exploreBooks: "瀏覽圖書目錄",
  },
  ja: {
    title: '書籍', metaDescription: 'Panorama Scholarly Booksの刊行済み・刊行予定の学術書、書籍シリーズ、出版企画ガイドラインをご紹介します。', overline: 'Panorama Scholarly Books', heroTitle: '学術研究から書籍へ', heroLede: 'Panorama Scholarly Booksは、Panorama Scholarly Group Limitedの学術書出版ブランドです。人文学、社会科学、教育、学際研究を対象とする出版事業を展開しています。', heroAlt: 'Panorama Scholarly Booksの刊行済み・刊行予定の書籍の表紙', browseBooks: '書籍カタログを見る', submitProposal: '出版企画の提出方法', actionsAria: '書籍出版に関する操作', pathsTitle: '読者・著者・編者のための書籍', readersTitle: '読者の方へ', readersBody: '人文学、社会科学、学際分野の刊行済み・刊行予定の書籍をご覧いただけます。各書籍のカタログには、出版状況、付与されている場合は版ごとのISBN、入手またはアクセス方法が掲載されています。', visitPlatform: '書籍カタログを見る', authorsTitle: '著者・編者の方へ', authorsBody: '公表された出版対象範囲に合致する書籍企画を歓迎します。企画は編集部による予備審査および評価を経て、必要に応じて外部専門家による審査を行います。出版には、採択、出版条件への合意、最終承認が必要です。', programmeOverline: '書籍の出版事業', programmeTitle: '審査対象となる著作の種類', programmeIntro: '以下は著者向けガイドラインの対象となる著作の種類です。シリーズ別の要件、企画書類、出版手続、適用される費用については書籍プラットフォームをご確認ください。', published: '刊行済み', forthcoming: '刊行予定', formats: [{ kind: 'monograph', name: '学術専門書', description: '明確な主題について継続的に掘り下げた独創的研究。' }, { kind: 'edited', name: '編著・論文集', description: '一人または複数の編者が独自の研究をまとめた書籍。' }, { kind: 'report', name: '研究報告書', description: '研究プロジェクト、レビュー、政策調査の成果を体系的にまとめたもの。' }, { kind: 'textbook', name: '学術教科書', description: '高等教育向けに教育的な構成を備えた著作。' }, { kind: 'proceedings', name: '学術会議論文集', description: '査読を経た学術会議の論文をまとめたもの。' }, { kind: 'thesis', name: '博士論文を基にした書籍', description: '博士論文を基に大幅な改訂・加筆を行った著作。' }, { kind: 'interdisciplinary', name: '学際的著作', description: '複数の学問分野にまたがる研究。' }], ctaTitle: 'アイデアは、ともにあるほど遠くへ届く', exploreBooks: '書籍カタログを見る',
  },
  ko: {
    title: '도서', metaDescription: 'Panorama Scholarly Books의 출간 및 출간 예정 학술 도서, 총서와 출판 기획 제안 지침을 살펴보세요.', overline: 'Panorama Scholarly Books', heroTitle: '학술 연구에서 도서로', heroLede: 'Panorama Scholarly Books는 Panorama Scholarly Group Limited의 학술 도서 출판 브랜드로, 인문학, 사회과학, 교육 및 학제 간 연구를 아우르는 출판 프로그램을 운영합니다.', heroAlt: 'Panorama Scholarly Books의 출간 및 출간 예정 도서 표지', browseBooks: '도서 카탈로그 보기', submitProposal: '출판 기획 제안 방법', actionsAria: '도서 출판 관련 메뉴', pathsTitle: '독자, 저자 및 편저자를 위한 도서', readersTitle: '독자를 위한 안내', readersBody: '인문학, 사회과학 및 학제 간 분야의 출간 도서와 출간 예정 도서를 살펴보세요. 개별 카탈로그 기록에서 출판 상태, 부여된 경우 판본별 ISBN, 구입 또는 이용 방법을 확인할 수 있습니다.', visitPlatform: '도서 카탈로그 보기', authorsTitle: '저자와 편저자를 위한 안내', authorsBody: '공개된 출판 범위에 부합하는 도서 출판 기획을 환영합니다. 기획은 편집부의 예비 심사와 평가를 거치며, 필요한 경우 외부 전문가의 심사를 진행합니다. 출판은 기획 채택, 출판 조건에 대한 합의 및 최종 승인을 전제로 합니다.', programmeOverline: '출판 프로그램', programmeTitle: '검토 대상 저작물 유형', programmeIntro: '아래 유형은 저자 안내 지침의 범위에 포함됩니다. 총서별 요건, 기획 제안 서류, 출판 절차 및 적용 비용은 도서 플랫폼에서 확인하세요.', published: '출간', forthcoming: '출간 예정', formats: [{ kind: 'monograph', name: '학술 단행본', description: '명확한 주제를 지속적으로 탐구하는 독창적인 연구.' }, { kind: 'edited', name: '편저', description: '한 명 이상의 편저자가 독창적인 연구 장을 모아 구성한 도서.' }, { kind: 'report', name: '연구 보고서', description: '연구 프로젝트, 문헌 검토 또는 정책 조사의 결과를 체계적으로 정리한 저작물.' }, { kind: 'textbook', name: '학술 교재', description: '고등교육을 위해 교육적으로 구성된 저작물.' }, { kind: 'proceedings', name: '학술대회 논문집', description: '동료 심사를 거친 학술대회 논문을 모은 저작물.' }, { kind: 'thesis', name: '박사학위논문 기반 도서', description: '박사학위논문을 바탕으로 대폭 수정하고 확장한 저작물.' }, { kind: 'interdisciplinary', name: '학제 간 저술', description: '둘 이상의 학문 분야를 아우르는 연구.' }], ctaTitle: '생각은 함께할 때 더 멀리 갑니다', exploreBooks: '도서 카탈로그 보기',
  },
  de: {
    title: 'Bücher', metaDescription: 'Entdecken Sie erschienene und geplante wissenschaftliche Bücher, Buchreihen und Richtlinien für Buchvorschläge von Panorama Scholarly Books.', overline: 'Panorama Scholarly Books', heroTitle: 'Aus Forschung werden Bücher, die bleiben', heroLede: 'Panorama Scholarly Books ist das wissenschaftliche Buchimprint von Panorama Scholarly Group Limited. Das Programm umfasst Geistes- und Sozialwissenschaften, Bildung sowie interdisziplinäre Forschung.', heroAlt: 'Cover erschienener und geplanter Bücher von Panorama Scholarly Books', browseBooks: 'Buchkatalog ansehen', submitProposal: 'Hinweise zum Einreichen eines Buchvorschlags', actionsAria: 'Links zum Buchprogramm', pathsTitle: 'Bücher entdecken und mit uns publizieren', readersTitle: 'Für Leserinnen und Leser', readersBody: 'Entdecken Sie erschienene und geplante Titel aus den Geistes- und Sozialwissenschaften sowie interdisziplinären Forschungsgebieten. Die einzelnen Katalogeinträge geben den Publikationsstatus, gegebenenfalls die ausgabenspezifische ISBN und die Bezugs- oder Zugangsmöglichkeiten an.', visitPlatform: 'Zu unserer Buchplattform', authorsTitle: 'Für Autoren und Herausgeber', authorsBody: 'Wir begrüßen Buchvorschläge, die dem veröffentlichten Profil des Imprints entsprechen. Projekte werden redaktionell vorgeprüft und bewertet, gegebenenfalls unter Einbeziehung externer Fachgutachten. Die Veröffentlichung setzt Annahme, vereinbarte Publikationsbedingungen und endgültige Freigabe voraus.', programmeOverline: 'Unser Verlagsprogramm', programmeTitle: 'Raum für Wissenschaft in vielen Formen', programmeIntro: 'Die folgenden Werkarten fallen unter unsere Autorenrichtlinien. Angaben zu reihenspezifischen Anforderungen, einzureichenden Unterlagen, Publikationsverfahren und gegebenenfalls anfallenden Gebühren finden Sie auf der Buchplattform.', published: 'Erschienen', forthcoming: 'In Vorbereitung', formats: [{ kind: 'monograph', name: 'Monografien', description: 'Vertiefte Forschung zu wichtigen Fragen und neuen Ideen.' }, { kind: 'edited', name: 'Sammelbände', description: 'Vielfältige Perspektiven zu zentralen Themen.' }, { kind: 'report', name: 'Forschungsberichte', description: 'Evidenz und Analysen für Politik, Praxis und Gesellschaft.' }, { kind: 'textbook', name: 'Wissenschaftliche Lehrbücher', description: 'Didaktisch strukturierte Werke für die Hochschullehre.' }, { kind: 'proceedings', name: 'Tagungsbände', description: 'Sammlungen fachlich begutachteter Tagungsbeiträge.' }, { kind: 'thesis', name: 'Bücher auf Grundlage von Dissertationen', description: 'Umfassend überarbeitete und erweiterte Werke auf Grundlage von Dissertationen.' }, { kind: 'interdisciplinary', name: 'Interdisziplinäre Werke', description: 'Fächer verbinden, um komplexe Herausforderungen anzugehen.' }], ctaTitle: 'Gemeinsam kommen Ideen weiter', exploreBooks: 'Zu unseren Büchern',
  },
  fr: {
    title: 'Livres', metaDescription: 'Découvrez les ouvrages scientifiques parus et à paraître, les collections et les consignes de soumission de projets de Panorama Scholarly Books.', overline: 'Panorama Scholarly Books', heroTitle: 'Des recherches qui deviennent des livres durables', heroLede: 'Panorama Scholarly Books est la marque d’édition de livres scientifiques de Panorama Scholarly Group Limited. Son programme couvre les sciences humaines et sociales, l’éducation et la recherche interdisciplinaire.', heroAlt: 'Couvertures d’ouvrages parus et à paraître de Panorama Scholarly Books', browseBooks: 'Consulter le catalogue', submitProposal: 'Modalités de soumission d’un projet', actionsAria: 'Liens du programme de livres', pathsTitle: 'Lire nos livres, publier avec nous', readersTitle: 'Pour les lecteurs', readersBody: 'Découvrez les ouvrages parus et à paraître en sciences humaines et sociales et dans les domaines interdisciplinaires. Les notices du catalogue indiquent le statut de publication, les ISBN propres à chaque édition lorsqu’ils sont attribués, et les modalités de disponibilité ou d’accès.', visitPlatform: 'Aller sur notre plateforme de livres', authorsTitle: 'Pour les auteurs et les directeurs d’ouvrage', authorsBody: 'Nous accueillons les projets d’ouvrages qui correspondent au périmètre éditorial annoncé. Les projets font l’objet d’un examen préalable et d’une évaluation éditoriale, avec expertise externe lorsque cela est approprié. La publication est subordonnée à l’acceptation, à l’accord sur les conditions d’édition et à l’approbation finale.', programmeOverline: 'Notre programme éditorial', programmeTitle: 'Un lieu pour la recherche sous toutes ses formes', programmeIntro: 'Les catégories suivantes relèvent des consignes aux auteurs. Consultez la plateforme de livres pour connaître les exigences des collections, les documents requis, les procédures de publication et les frais applicables.', published: 'Paru', forthcoming: 'À paraître', formats: [{ kind: 'monograph', name: 'Monographies', description: 'Des recherches approfondies sur des questions importantes et des idées neuves.' }, { kind: 'edited', name: 'Ouvrages collectifs', description: 'Des regards variés réunis autour de grands thèmes.' }, { kind: 'report', name: 'Rapports de recherche', description: 'Des données et des analyses au service des politiques publiques, des pratiques et de la société.' }, { kind: 'textbook', name: 'Manuels universitaires', description: 'Ouvrages structurés à des fins pédagogiques pour l’enseignement supérieur.' }, { kind: 'proceedings', name: 'Actes de colloques', description: 'Recueils de communications de colloque évaluées par les pairs.' }, { kind: 'thesis', name: 'Ouvrages issus de thèses de doctorat', description: 'Ouvrages fondés sur des thèses de doctorat, substantiellement remaniés et enrichis.' }, { kind: 'interdisciplinary', name: 'Ouvrages interdisciplinaires', description: 'Des ouvrages qui relient les disciplines face à des défis complexes.' }], ctaTitle: 'Ensemble, les idées vont plus loin', exploreBooks: 'Découvrir nos livres',
  },
  es: {
    title: 'Libros', metaDescription: 'Explore los libros académicos publicados y en preparación, las colecciones y las orientaciones para propuestas de Panorama Scholarly Books.', overline: 'Panorama Scholarly Books', heroTitle: 'De la investigación al libro que perdura', heroLede: 'Panorama Scholarly Books es el sello de libros académicos de Panorama Scholarly Group Limited, con un programa que abarca las humanidades, las ciencias sociales, la educación y la investigación interdisciplinaria.', heroAlt: 'Presentación realista en tapa dura de la primera publicación de Panorama Scholarly Books, con un libro azul oscuro detrás', browseBooks: 'Consultar el catálogo', submitProposal: 'Enviar una propuesta de libro', actionsAria: 'Enlaces del programa de libros', pathsTitle: 'Lea nuestros libros y publique con nosotros', readersTitle: 'Para lectores', readersBody: 'Explore los títulos publicados y en preparación en humanidades, ciencias sociales e investigación interdisciplinaria. Las fichas del catálogo indican el estado de publicación, los ISBN de cada edición cuando se han asignado y las condiciones de disponibilidad o acceso.', visitPlatform: 'Ir a nuestra plataforma de libros', authorsTitle: 'Para autores y editores', authorsBody: 'Recibimos propuestas de libros dentro del ámbito publicado del sello. Los proyectos pasan por una evaluación editorial inicial y una evaluación especializada, con revisión por expertos externos cuando proceda. La publicación está sujeta a la aceptación, a las condiciones editoriales acordadas y a la aprobación final.', programmeOverline: 'Nuestro programa editorial', programmeTitle: 'Un lugar para el conocimiento en todas sus formas', programmeIntro: 'Las categorías siguientes se incluyen en las orientaciones para autores. Consulte la plataforma de libros para conocer los requisitos de cada colección, los documentos de propuesta, los procedimientos de publicación y los cargos aplicables.', published: 'Publicado', forthcoming: 'Próximamente', formats: [{ kind: 'monograph', name: 'Monografías', description: 'Investigación en profundidad sobre cuestiones importantes e ideas nuevas.' }, { kind: 'edited', name: 'Obras colectivas', description: 'Miradas diversas reunidas en torno a grandes temas.' }, { kind: 'report', name: 'Informes de investigación', description: 'Datos y análisis para las políticas públicas, la práctica y la sociedad.' }, { kind: 'textbook', name: 'Manuales académicos', description: 'Recursos fiables para la enseñanza y el aprendizaje.' }, { kind: 'proceedings', name: 'Actas de congresos', description: 'Colecciones de trabajos de congresos evaluados por pares.' }, { kind: 'thesis', name: 'Libros basados en tesis doctorales', description: 'Obras basadas en tesis doctorales, sustancialmente revisadas y ampliadas.' }, { kind: 'interdisciplinary', name: 'Obras interdisciplinarias', description: 'Investigaciones que abordan más de un campo de estudio.' }], ctaTitle: 'Juntas, las ideas llegan más lejos', exploreBooks: 'Ver nuestros libros',
  },
  ru: {
    title: 'Книги', metaDescription: 'Познакомьтесь с вышедшими и готовящимися научными книгами, книжными сериями и правилами подачи издательских предложений Panorama Scholarly Books.', overline: 'Panorama Scholarly Books', heroTitle: 'Исследования становятся книгами, которые остаются', heroLede: 'Panorama Scholarly Books — импринт научной книги Panorama Scholarly Group Limited, охватывающий гуманитарные и социальные науки, образование и междисциплинарные исследования.', heroAlt: 'Реалистичное изображение первого издания Panorama Scholarly Books в твёрдом переплёте; на заднем плане — тёмно-синяя книга', browseBooks: 'Каталог книг', submitProposal: 'Подать заявку на издание книги', actionsAria: 'Ссылки книжной программы', pathsTitle: 'Читайте наши книги, публикуйтесь у нас', readersTitle: 'Для читателей', readersBody: 'Познакомьтесь с вышедшими и готовящимися книгами по гуманитарным и социальным наукам и междисциплинарным исследованиям. В карточках каталога указаны статус публикации, ISBN соответствующих изданий при их наличии и условия доступности или доступа.', visitPlatform: 'Наша книжная платформа', authorsTitle: 'Для авторов и редакторов', authorsBody: 'Мы принимаем издательские предложения в рамках опубликованной тематики импринта. Проекты проходят первоначальную редакционную проверку и оценку, при необходимости с привлечением внешних экспертов. Публикация возможна при условии принятия проекта, согласования издательских условий и окончательного утверждения.', programmeOverline: 'Наша издательская программа', programmeTitle: 'Место для науки во всех её формах', programmeIntro: 'Следующие категории предусмотрены правилами для авторов. Требования отдельных серий, документы для подачи предложения, порядок публикации и применимые сборы указаны на книжной платформе.', published: 'Вышла', forthcoming: 'Готовится к выходу', formats: [{ kind: 'monograph', name: 'Монографии', description: 'Глубокие исследования важных вопросов и новых идей.' }, { kind: 'edited', name: 'Сборники', description: 'Разные взгляды на большие темы под одной обложкой.' }, { kind: 'report', name: 'Исследовательские отчёты', description: "Данные и анализ для государственной политики, практики и общества." }, { kind: 'textbook', name: 'Учебники', description: 'Надёжные ресурсы для преподавания и обучения.' }, { kind: 'proceedings', name: 'Труды конференций', description: 'Сборники рецензируемых материалов конференций.' }, { kind: 'thesis', name: 'Книги на основе докторских диссертаций', description: 'Существенно переработанные и дополненные работы на основе докторских диссертаций.' }, { kind: 'interdisciplinary', name: 'Междисциплинарные работы', description: 'Исследования, охватывающие несколько научных областей.' }], ctaTitle: 'Вместе идеи идут дальше', exploreBooks: 'Наши книги',
  },
  ar: {
    title: 'الكتب', metaDescription: 'تصفّح الكتب العلمية المنشورة والمرتقب صدورها وسلاسل الكتب وإرشادات تقديم المقترحات لدى Panorama Scholarly Books.', overline: 'Panorama Scholarly Books',
    heroTitle: 'من البحث العلمي إلى نشر الكتب', heroLede: 'Panorama Scholarly Books هي علامة نشر الكتب الأكاديمية التابعة لشركة Panorama Scholarly Group Limited، ويشمل برنامجها العلوم الإنسانية والاجتماعية والتربية والبحوث متعددة التخصصات.',
    heroAlt: 'أغلفة الكتب المنشورة والمرتقب صدورها لدى Panorama Scholarly Books', browseBooks: 'تصفّح دليل الكتب', submitProposal: 'كيفية تقديم مقترح كتاب', actionsAria: 'روابط برنامج نشر الكتب',
    pathsTitle: 'كتب للقراء والمؤلفين والمحررين', readersTitle: 'للقراء', readersBody: 'تصفّح العناوين المنشورة والمرتقب صدورها في العلوم الإنسانية والاجتماعية والمجالات متعددة التخصصات. وتبيّن سجلات الدليل حالة النشر وأرقام ISBN الخاصة بكل طبعة عند تخصيصها، وترتيبات التوافر أو الوصول.',
    visitPlatform: 'تصفّح دليل الكتب', authorsTitle: 'للمؤلفين والمحررين', authorsBody: 'نرحّب بمقترحات الكتب التي تقع ضمن نطاق النشر المعلن للعلامة. وتخضع المشروعات للفحص والتقييم التحريريين، وللمراجعة من خبراء خارجيين عند الاقتضاء. ويُشترط للنشر القبول والاتفاق على شروط النشر والموافقة النهائية.',
    programmeOverline: 'برنامجنا للنشر', programmeTitle: 'أنواع الأعمال التي ننظر في نشرها', programmeIntro: 'تندرج الفئات الآتية ضمن نطاق إرشادات المؤلفين. ويُرجى الرجوع إلى منصة الكتب لمعرفة متطلبات السلاسل ووثائق المقترحات وإجراءات النشر والرسوم المطبّقة.',
    published: 'صدر', forthcoming: 'مرتقب الصدور',
    formats: [{ kind: 'monograph', name: 'دراسات علمية متخصصة', description: 'بحوث أصيلة معمّقة حول موضوع محدد.' }, { kind: 'edited', name: 'كتب جماعية محرّرة', description: 'فصول أصيلة يجمعها محرر واحد أو أكثر.' }, { kind: 'report', name: 'تقارير بحثية', description: 'نتائج منظمة لمشروعات بحثية أو مراجعات أو دراسات في السياسات.' }, { kind: 'textbook', name: 'كتب جامعية', description: 'أعمال منظّمة تربويًا للتعليم العالي.' }, { kind: 'proceedings', name: 'وقائع المؤتمرات العلمية', description: 'مجموعات من أوراق المؤتمرات الخاضعة لتحكيم الأقران.' }, { kind: 'thesis', name: 'كتب مستندة إلى أطروحات الدكتوراه', description: 'أعمال تستند إلى أطروحات الدكتوراه بعد تنقيحها وتوسيعها بصورة جوهرية.' }, { kind: 'interdisciplinary', name: 'أعمال متعددة التخصصات', description: 'بحوث تتناول أكثر من مجال معرفي.' }],
    ctaTitle: 'معًا تصل الأفكار إلى مدى أبعد', exploreBooks: 'تصفّح دليل الكتب',
  },
};

export function getPublishingCopy(locale = 'en'): PublishingPageCopy {
  return publishing[locale as LocaleCode] ?? publishing.en;
}

export function getBooksCopy(locale = 'en'): BooksPageCopy {
  return books[locale as LocaleCode] ?? books.en;
}
