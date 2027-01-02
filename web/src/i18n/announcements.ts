import { badgesUrl, declarationUrl, signersUrl } from './research-assessment';
import type { LocaleCode } from './config';

export interface WebsiteUiUpdateCopy {
  title: string;
  description: string;
  intro: string;
  paragraphs: string[];
  changesTitle: string;
  changes: string[];
  closing: string;
}

const websiteUiUpdateCopy: Record<LocaleCode, WebsiteUiUpdateCopy> = {
  en: {
    title: 'A renewed digital experience for Panorama Scholarly Group',
    description: 'Panorama Scholarly Group completed a comprehensive update to the user interface of its website on 15 September 2026, improving consistency and clarity across the Group website and its publishing imprints.',
    intro: 'On 15 September 2026, Panorama Scholarly Group completed a comprehensive update to the user interface of its website.',
    paragraphs: [
      "The update establishes a more consistent visual identity and navigation system across the Group website and its publishing imprints. It clarifies the relationship between publishing, research, infrastructure, standards, and the Group's scholarly services.",
      'It also refines responsive layouts and the presentation of key actions and information, so that authors, editors, researchers, and readers can move through the site with greater clarity across devices.',
    ],
    changesTitle: 'The update includes',
    changes: [
      'A more consistent visual language across the Group website and its editorial imprints.',
      'Clearer navigation and information hierarchy across core sections.',
      'Responsive layouts designed for a more reliable experience across screen sizes.',
      'A more unified presentation of key actions, announcements, and scholarly resources.',
    ],
    closing: "We will continue to review and refine the website as Panorama Scholarly Group's publishing and research network develops.",
  },
  'zh-hans': {
    title: 'Panorama Scholarly Group 网站全新改版',
    description: '2026年9月15日，Panorama Scholarly Group 完成网站界面的全面更新，集团网站与旗下各出版品牌的视觉风格和使用体验更加统一、清晰。',
    intro: '2026年9月15日，Panorama Scholarly Group 完成网站界面的全面更新。',
    paragraphs: [
      '更新后，集团网站与旗下各出版品牌采用统一的视觉风格和导航体系，出版、研究、基础设施、标准与学术服务之间的关系也更加一目了然。',
      '我们还改进了响应式布局，优化了重要操作和信息的呈现方式，作者、编辑、研究人员和读者无论使用何种设备，都能更顺畅地浏览网站。',
    ],
    changesTitle: '主要更新',
    changes: [
      '集团网站与旗下各出版品牌视觉风格更加统一。',
      '主要栏目的导航和信息层级更加清晰。',
      '采用响应式布局，在不同尺寸的屏幕上都能稳定显示。',
      '重要操作、公告和学术资源的呈现方式更加一致。',
    ],
    closing: '随着集团出版与研究网络的发展，我们将继续检视并完善网站。',
  },
  'zh-hant': {
    title: 'Panorama Scholarly Group 網站全新改版',
    description: '2026年9月15日，Panorama Scholarly Group 完成網站介面的全面更新，集團網站與旗下各出版品牌的視覺風格和使用體驗更加統一、清晰。',
    intro: '2026年9月15日，Panorama Scholarly Group 完成網站介面的全面更新。',
    paragraphs: [
      '更新後，集團網站與旗下各出版品牌採用統一的視覺風格和導覽體系，出版、研究、基礎設施、標準與學術服務之間的關係也更加一目瞭然。',
      '我們還改進了響應式版面，改善了重要操作和資訊的呈現方式，作者、編輯、研究人員和讀者無論使用何種裝置，都能更順暢地瀏覽網站。',
    ],
    changesTitle: '主要更新',
    changes: [
      '集團網站與旗下各出版品牌視覺風格更加統一。',
      '主要欄目的導覽和資訊層級更加清晰。',
      '採用響應式版面，在不同尺寸的螢幕上都能穩定顯示。',
      '重要操作、公告和學術資源的呈現方式更加一致。',
    ],
    closing: '隨著集團出版與研究網絡的發展，我們將繼續檢視並完善網站。',
  },
  ja: {
    title: 'Panorama Scholarly Groupのウェブサイトをリニューアルしました',
    description: '2026年9月15日、Panorama Scholarly Groupはウェブサイトの画面デザインを全面的に刷新しました。グループサイトと各出版ブランドのサイトの一貫性と情報の明確さを向上させました。',
    intro: '2026年9月15日、Panorama Scholarly Groupはウェブサイトの画面デザインを全面的に刷新しました。',
    paragraphs: [
      'グループサイトと各出版ブランドのサイトでデザインとナビゲーションを統一し、出版、研究、学術基盤、基準、学術サービスの関係を分かりやすく整理しました。',
      'レスポンシブレイアウトや、主な操作・情報の見せ方も見直しました。著者、編集者、研究者、読者が端末の違いを越えて、より分かりやすく利用できるようにしました。',
    ],
    changesTitle: '主な更新内容',
    changes: [
      'グループサイトと各出版ブランドのサイトで、デザインを統一しました。',
      '主要なページのナビゲーションと情報の構成を整理しました。',
      'さまざまな画面サイズで、より安定した利用を目指すレスポンシブレイアウトにしました。',
      '主な操作、お知らせ、学術リソースの見せ方をそろえました。',
    ],
    closing: 'グループの出版・研究ネットワークの発展に合わせて、今後もウェブサイトの見直しと改善を続けていきます。',
  },
  ko: {
    title: '새롭게 단장한 Panorama Scholarly Group 웹사이트',
    description: 'Panorama Scholarly Group은 2026년 9월 15일 웹사이트 사용자 인터페이스를 전면 개편했습니다. 그룹 사이트와 각 출판 브랜드 사이트의 일관성과 정보의 명확성을 개선했습니다.',
    intro: 'Panorama Scholarly Group은 2026년 9월 15일 웹사이트 사용자 인터페이스 전면 개편을 마쳤습니다.',
    paragraphs: [
      '그룹 사이트와 각 출판 브랜드의 디자인과 메뉴 구성을 통일하고, 출판, 연구, 인프라, 기준, 학술 서비스가 서로 어떻게 연결되는지 한눈에 알 수 있도록 정리했습니다.',
      '반응형 레이아웃을 개선하고 주요 기능과 정보의 배치도 다듬었습니다. 저자, 편집자, 연구자, 독자가 다양한 기기에서 필요한 정보를 더 명확하게 찾을 수 있도록 개선했습니다.',
    ],
    changesTitle: '주요 개편 내용',
    changes: [
      '그룹 사이트와 출판 브랜드 전반에 일관된 디자인을 적용했습니다.',
      '주요 메뉴의 탐색 구조와 정보 체계를 더 명확하게 정리했습니다.',
      '다양한 화면 크기에서 더욱 안정적인 이용을 목표로 반응형 레이아웃을 개선했습니다.',
      '주요 기능, 공지, 학술 자료를 통일된 방식으로 보여 드립니다.',
    ],
    closing: 'Panorama Scholarly Group의 출판·연구 네트워크가 성장하는 데 맞춰 웹사이트도 꾸준히 점검하고 개선하겠습니다.',
  },
  de: {
    title: 'Die neue Website der Panorama Scholarly Group',
    description: 'Am 15. September 2026 hat die Panorama Scholarly Group die Überarbeitung ihrer Website-Oberfläche abgeschlossen. Der Gruppenauftritt und die Imprints wirken nun einheitlicher und lassen sich übersichtlicher nutzen.',
    intro: 'Am 15. September 2026 hat die Panorama Scholarly Group die umfassende Überarbeitung ihrer Website-Oberfläche abgeschlossen.',
    paragraphs: [
      'Gestaltung und Navigation der Gruppenwebsite und ihrer Imprints sind jetzt aus einem Guss. Auch wie Verlagsarbeit, Forschung, Infrastruktur, Standards und die wissenschaftlichen Dienste der Gruppe zusammenhängen, ist nun leichter zu erkennen.',
      'Zudem haben wir die responsiven Layouts und die Darstellung wichtiger Funktionen und Informationen verbessert. Ziel ist es, Autorinnen und Autoren, Redaktionen, Forschenden und Lesenden die Orientierung auf verschiedenen Geräten zu erleichtern.',
    ],
    changesTitle: 'Die wichtigsten Neuerungen',
    changes: [
      'Einheitlichere Gestaltung der Gruppenwebsite und ihrer Imprints',
      'Klarere Navigation und Informationsstruktur in den zentralen Bereichen',
      'Responsive Layouts für eine möglichst zuverlässige Nutzung auf unterschiedlichen Bildschirmgrößen',
      'Einheitlichere Darstellung wichtiger Funktionen, Mitteilungen und wissenschaftlicher Ressourcen',
    ],
    closing: 'Wir werden die Website mit dem Ausbau unseres Publikations- und Forschungsnetzwerks laufend prüfen und verbessern.',
  },
  fr: {
    title: 'Panorama Scholarly Group renouvelle son site',
    description: 'Le 15 septembre 2026, Panorama Scholarly Group a achevé la refonte complète de l’interface de son site. La navigation gagne en cohérence et en clarté, sur le site du groupe comme sur ceux de ses marques éditoriales.',
    intro: 'Le 15 septembre 2026, Panorama Scholarly Group a achevé la refonte complète de l’interface de son site.',
    paragraphs: [
      'Le site du groupe et ceux de ses marques éditoriales partagent désormais une même identité visuelle et une même navigation. Les liens entre l’édition, la recherche, les infrastructures, les normes et les services scientifiques du groupe apparaissent aussi plus clairement.',
      'Nous avons également amélioré l’adaptation des pages aux différents écrans ainsi que la présentation des fonctions et des informations essentielles. L’objectif est de faciliter la navigation des auteurs, des équipes éditoriales, des chercheurs et des lecteurs sur différents appareils.',
    ],
    changesTitle: 'Ce qui change',
    changes: [
      'Une identité visuelle plus homogène sur le site du groupe et ceux de ses marques éditoriales.',
      'Une navigation et une hiérarchie de l’information plus claires dans les principales rubriques.',
      'Des mises en page adaptatives conçues pour une utilisation plus fiable sur différentes tailles d’écran.',
      'Une présentation unifiée des principales fonctions, des annonces et des ressources scientifiques.',
    ],
    closing: 'Nous continuerons d’évaluer et d’améliorer le site à mesure que le réseau d’édition et de recherche de Panorama Scholarly Group se développe.',
  },
  es: {
    title: 'Panorama Scholarly Group renueva su sitio web',
    description: 'El 15 de septiembre de 2026, Panorama Scholarly Group completó una renovación integral de la interfaz de su sitio web. La navegación es ahora más clara y coherente, tanto en el sitio del grupo como en los de sus sellos editoriales.',
    intro: 'El 15 de septiembre de 2026, Panorama Scholarly Group completó una renovación integral de la interfaz de su sitio web.',
    paragraphs: [
      'El sitio del grupo y los de sus sellos editoriales comparten ahora un mismo diseño y una misma navegación. También se aprecia mejor cómo se relacionan la edición, la investigación, la infraestructura, las normas y los servicios académicos del grupo.',
      'Además, hemos mejorado la adaptación a los distintos tamaños de pantalla y la presentación de las funciones y la información más importantes, para que autores, editores, investigadores y lectores se orienten con facilidad en cualquier dispositivo.',
    ],
    changesTitle: 'Principales novedades',
    changes: [
      'Una imagen más coherente en el sitio del grupo y en los de sus sellos editoriales.',
      'Una navegación más clara y una información mejor jerarquizada en las secciones principales.',
      'Páginas que se adaptan mejor a cualquier tamaño de pantalla.',
      'Una presentación más uniforme de las funciones, los anuncios y los recursos académicos más importantes.',
    ],
    closing: 'Seguiremos revisando y mejorando el sitio a medida que crezca la red editorial y de investigación de Panorama Scholarly Group.',
  },
  ru: {
    title: 'Panorama Scholarly Group обновила сайт',
    description: '15 сентября 2026 года Panorama Scholarly Group завершила полное обновление интерфейса своего сайта. Навигация на сайте группы и на сайтах её импринтов стала понятнее и единообразнее.',
    intro: '15 сентября 2026 года Panorama Scholarly Group завершила полное обновление интерфейса своего сайта.',
    paragraphs: [
      'У сайта группы и сайтов её импринтов теперь единое оформление и единая навигация. Стало понятнее и то, как связаны между собой издательская работа, исследования, инфраструктура, стандарты и научные сервисы группы.',
      'Кроме того, страницы лучше подстраиваются под разные экраны, а важные функции и сведения стали заметнее. Авторам, редакторам, исследователям и читателям легко ориентироваться на сайте с любого устройства.',
    ],
    changesTitle: 'Что изменилось',
    changes: [
      'Единый визуальный стиль сайта группы и сайтов её импринтов.',
      'Более понятная навигация и структура информации в основных разделах.',
      'Страницы, которые корректно отображаются на экранах любого размера.',
      'Единое представление основных функций, объявлений и научных ресурсов.',
    ],
    closing: 'Мы продолжим совершенствовать сайт по мере развития издательской и исследовательской сети Panorama Scholarly Group.',
  },
  ar: {
    title: 'تجربة رقمية متجددة لمجموعة Panorama Scholarly Group',
    description: 'في 15 سبتمبر 2026، أتمّت Panorama Scholarly Group تحديثًا شاملًا لواجهة موقعها، فأصبح التصفح أوضح وأكثر اتساقًا في موقع المجموعة ومواقع علامات النشر التابعة لها.',
    intro: 'في 15 سبتمبر 2026، أتمّت Panorama Scholarly Group تحديثًا شاملًا لواجهة موقعها.',
    paragraphs: [
      'يجمع التحديث موقع المجموعة ومواقع علامات النشر التابعة لها في هوية بصرية واحدة ونظام تصفح واحد، ويوضّح الصلة بين النشر والبحث والبنية التحتية والمعايير والخدمات العلمية في المجموعة.',
      'كما حسّنّا طريقة عرض الصفحات على مختلف الشاشات، وأبرزنا أهم الوظائف والمعلومات، ليسهل على المؤلفين والمحررين والباحثين والقراء استخدام الموقع من أي جهاز.',
    ],
    changesTitle: 'أبرز ما في التحديث',
    changes: [
      'هوية بصرية أكثر اتساقًا في موقع المجموعة ومواقع علامات النشر التابعة لها.',
      'تصفح أسهل ومعلومات أوضح ترتيبًا في الأقسام الرئيسية.',
      'تصميمات متجاوبة تهدف إلى توفير تجربة أكثر موثوقية على الشاشات بمختلف أحجامها.',
      'عرض موحّد لأهم الوظائف والإعلانات والموارد العلمية.',
    ],
    closing: 'سنواصل مراجعة الموقع وتحسينه مع نمو شبكة النشر والبحث في Panorama Scholarly Group.',
  },
};

export function getWebsiteUiUpdateCopy(locale = 'en'): WebsiteUiUpdateCopy {
  return websiteUiUpdateCopy[locale as LocaleCode] ?? websiteUiUpdateCopy.en;
}

export interface DoraSignatoryCopy {
  title: string;
  description: string;
  intro: string;
  paragraphs: string[];
  changesTitle: string;
  changes: string[];
  resourcesTitle: string;
  resources: Array<{ label: string; href: string }>;
  closing: string;
}

const doraSignatoryCopy: Record<LocaleCode, DoraSignatoryCopy> = {
  en: {
    title: 'Panorama Scholarly Group signs DORA',
    description: 'Panorama Scholarly Group Limited has signed the San Francisco Declaration on Research Assessment (DORA), reaffirming its commitment to responsible research assessment and the recognition of diverse scholarly contributions.',
    intro: 'Panorama Scholarly Group Limited is pleased to announce that it has signed the San Francisco Declaration on Research Assessment (DORA).',
    paragraphs: [
      'As an organisational signatory, we support responsible research assessment. Alongside appropriate qualitative and quantitative evidence, we will consider the quality, significance, openness, integrity, and broader contribution of scholarly work.',
      'This commitment will inform the development of editorial guidance, journal information, metadata, and public communications across the Group. It is not a certification or a guarantee of any particular editorial or research outcome; it records our public commitment to continuous improvement.',
    ],
    changesTitle: 'Our commitment includes',
    changes: [
      'Recognising the varied contributions of authors, editors, reviewers, and research communities.',
      'Using metrics responsibly, transparently, and in context, rather than as a substitute for expert judgement.',
      'Reviewing relevant policies, guidance, workflows, and public communications as our publishing programme develops.',
      'Keeping this commitment visible and reviewing its implementation over time.',
    ],
    resourcesTitle: 'Related resources',
    resources: [
      { label: 'Read the DORA declaration', href: declarationUrl },
      { label: 'View DORA signatories', href: signersUrl },
      { label: 'DORA badge guidance', href: badgesUrl },
    ],
    closing: 'The DORA declaration and official signatory resources are available above. We welcome continued dialogue about fair, transparent, and responsible research assessment.',
  },
  'zh-hans': {
    title: 'Panorama Scholarly Group 签署 DORA',
    description: '全景學術集團有限公司已作为机构签署方签署《旧金山科研评价宣言》（DORA），重申对负责任科研评价的承诺，并认可多种形式的学术贡献。',
    intro: '全景學術集團有限公司宣布，集团已作为机构签署方签署《旧金山科研评价宣言》（DORA）。',
    paragraphs: [
      '作为签署机构，我们支持负责任的科研评价。我们将结合适当的定性与定量依据，综合考量学术成果的质量、意义、开放性、诚信及其更广泛的贡献。',
      '这一承诺将体现在集团编辑指南、期刊信息、元数据和对外传播的持续完善之中。签署宣言不等于获得认证，也不保证任何特定的编辑或研究结果；它是我们对持续改进作出的公开承诺。',
    ],
    changesTitle: '我们承诺',
    changes: [
      '认可作者、编辑、审稿人和科研群体的多种贡献。',
      '负责任、透明并结合具体情况使用指标，不以指标代替专家判断。',
      '随着出版业务的发展，定期检视相关政策、指南、工作流程和对外传播。',
      '公开这一承诺，并持续检视落实情况。',
    ],
    resourcesTitle: '相关资源',
    resources: [
      { label: '阅读 DORA 宣言', href: declarationUrl },
      { label: '查看 DORA 签署名单', href: signersUrl },
      { label: 'DORA 徽章使用说明', href: badgesUrl },
    ],
    closing: 'DORA 宣言及面向签署机构的官方资料见相关链接。欢迎就如何实现公平、透明、负责任的科研评价与我们继续交流。',
  },
  'zh-hant': {
    title: 'Panorama Scholarly Group 簽署 DORA',
    description: '全景學術集團有限公司已作為機構簽署方簽署《舊金山研究評估宣言》（DORA），重申對負責任研究評估的承諾，並認可多種形式的學術貢獻。',
    intro: '全景學術集團有限公司宣布，集團已作為機構簽署方簽署《舊金山研究評估宣言》（DORA）。',
    paragraphs: [
      '作為簽署機構，我們支持負責任的研究評估。我們將結合適當的定性與定量依據，綜合考量學術成果的質素、意義、開放性、誠信及其更廣泛的貢獻。',
      '這一承諾將體現在集團編輯指引、期刊資訊、元資料和對外傳播的持續完善之中。簽署宣言不等於獲得認證，也不保證任何特定的編輯或研究結果；它是我們對持續改進作出的公開承諾。',
    ],
    changesTitle: '我們承諾',
    changes: [
      '認可作者、編輯、審稿人和研究社群的多種貢獻。',
      '負責任、透明並結合具體情況使用指標，不以指標代替專家判斷。',
      '隨著出版業務的發展，定期檢視相關政策、指南、工作流程和對外傳播。',
      '公開這一承諾，並持續檢視落實情況。',
    ],
    resourcesTitle: '相關資源',
    resources: [
      { label: '閱讀 DORA 宣言', href: declarationUrl },
      { label: '查看 DORA 簽署名單', href: signersUrl },
      { label: 'DORA 徽章使用說明', href: badgesUrl },
    ],
    closing: 'DORA 宣言及面向簽署機構的官方資料見相關連結。歡迎就如何實現公平、透明、負責任的研究評估與我們繼續交流。',
  },
  ja: {
    title: 'Panorama Scholarly GroupがDORAに署名',
    description: 'Panorama Scholarly Group Limitedは「研究評価に関するサンフランシスコ宣言」（DORA）に署名し、責任ある研究評価と多様な学術的貢献の尊重に取り組むことを改めて表明しました。',
    intro: 'Panorama Scholarly Group Limitedは、このたび「研究評価に関するサンフランシスコ宣言」（DORA）に署名しましたので、お知らせします。',
    paragraphs: [
      '組織署名者として、責任ある研究評価を支持します。適切な質的・量的根拠とあわせて、学術成果の質、意義、開放性、研究公正、そしてより幅広い貢献を考慮します。',
      'この取り組みは、グループ全体の編集ガイドライン、各誌の情報、メタデータ、対外的な情報発信の整備に反映していきます。署名は認証ではなく、特定の編集上・研究上の結果を保証するものでもありません。継続的な改善に取り組むことを公に約束するものです。',
    ],
    changesTitle: '取り組みの内容',
    changes: [
      '著者、編集者、査読者、研究コミュニティのさまざまな貢献を評価します。',
      '指標を専門家の判断の代わりにすることなく、責任と透明性をもって、文脈を踏まえて使用します。',
      '出版事業の発展に合わせて、関連する方針、ガイドライン、業務手順、対外的な情報発信を見直します。',
      'この約束を公開し、実施状況を継続的に確認します。',
    ],
    resourcesTitle: '関連資料',
    resources: [
      { label: 'DORA宣言を読む', href: declarationUrl },
      { label: 'DORA署名機関の一覧を見る', href: signersUrl },
      { label: 'DORAバッジの使用について', href: badgesUrl },
    ],
    closing: 'DORA宣言と署名者に関する公式資料は、上記のリンクからご覧いただけます。公正で透明性の高い、責任ある研究評価のあり方について、今後も皆さまとの対話を続けてまいります。',
  },
  ko: {
    title: 'Panorama Scholarly Group, DORA 서명',
    description: 'Panorama Scholarly Group Limited는 연구 평가에 관한 샌프란시스코 선언(DORA)에 서명하고, 책임 있는 연구 평가와 다양한 학술적 기여의 인정에 힘쓰겠다는 뜻을 다시 한번 밝혔습니다.',
    intro: 'Panorama Scholarly Group Limited가 연구 평가에 관한 샌프란시스코 선언(DORA)에 서명했음을 알려 드립니다.',
    paragraphs: [
      '저희는 기관 서명자로서 책임 있는 연구 평가를 지지합니다. 적절한 정성적·정량적 근거와 더불어 학술 성과의 질, 의의, 개방성, 연구 진실성, 폭넓은 기여를 함께 살피겠습니다.',
      '이 약속은 앞으로 그룹의 편집 지침, 학술지 정보, 메타데이터, 대외 커뮤니케이션을 다듬는 데 반영됩니다. 서명은 인증이 아니며 특정한 편집 결과나 연구 성과를 보장하지도 않습니다. 꾸준히 개선해 나가겠다는 공개적인 약속입니다.',
    ],
    changesTitle: '약속의 내용',
    changes: [
      '저자, 편집자, 심사자, 연구 공동체의 다양한 기여를 인정합니다.',
      '지표를 전문가의 판단을 대신하는 수단으로 삼지 않고, 맥락에 맞게 책임 있고 투명하게 활용합니다.',
      '출판 프로그램의 발전에 맞춰 관련 정책, 지침, 업무 절차, 대외 커뮤니케이션을 점검합니다.',
      '이 약속을 계속 공개하고 이행 상황을 꾸준히 점검합니다.',
    ],
    resourcesTitle: '관련 자료',
    resources: [
      { label: 'DORA 선언문 읽기', href: declarationUrl },
      { label: 'DORA 서명 기관 목록 보기', href: signersUrl },
      { label: 'DORA 배지 사용 안내', href: badgesUrl },
    ],
    closing: '위 링크에서 DORA 선언문과 서명자 관련 공식 자료를 확인하실 수 있습니다. 공정하고 투명하며 책임 있는 연구 평가를 위한 논의에 언제나 열려 있습니다.',
  },
  de: {
    title: 'Panorama Scholarly Group unterzeichnet DORA',
    description: 'Die Panorama Scholarly Group Limited hat die San Francisco Declaration on Research Assessment (DORA) unterzeichnet und bekräftigt damit ihr Bekenntnis zu einer verantwortungsvollen Forschungsbewertung und zur Anerkennung vielfältiger wissenschaftlicher Beiträge.',
    intro: 'Wir freuen uns, dass die Panorama Scholarly Group Limited die San Francisco Declaration on Research Assessment (DORA) unterzeichnet hat.',
    paragraphs: [
      'Als unterzeichnende Organisation treten wir für eine verantwortungsvolle Forschungsbewertung ein. Neben geeigneten qualitativen und quantitativen Nachweisen berücksichtigen wir Qualität, Bedeutung, Offenheit und Integrität wissenschaftlicher Arbeiten sowie ihren weiter reichenden Beitrag.',
      'Diese Verpflichtung fließt in die Weiterentwicklung unserer redaktionellen Leitlinien, der Informationen zu den Zeitschriften, der Metadaten und der öffentlichen Kommunikation in der gesamten Gruppe ein. Die Unterzeichnung ist weder eine Zertifizierung noch eine Garantie für bestimmte redaktionelle oder wissenschaftliche Ergebnisse. Sie steht für unser öffentliches Bekenntnis, uns stetig zu verbessern.',
    ],
    changesTitle: 'Wir verpflichten uns,',
    changes: [
      'die vielfältigen Beiträge von Autorinnen und Autoren, Herausgeberinnen und Herausgebern, Gutachtenden und Forschungsgemeinschaften anzuerkennen;',
      'Kennzahlen verantwortungsvoll, transparent und im jeweiligen Kontext zu verwenden, statt mit ihnen das fachliche Urteil zu ersetzen;',
      'einschlägige Richtlinien, Hinweise, Abläufe und öffentliche Mitteilungen mit dem Ausbau unseres Verlagsprogramms zu überprüfen;',
      'diese Verpflichtung sichtbar zu halten und ihre Umsetzung regelmäßig zu prüfen.',
    ],
    resourcesTitle: 'Weiterführende Informationen',
    resources: [
      { label: 'DORA-Erklärung lesen', href: declarationUrl },
      { label: 'DORA-Unterzeichner ansehen', href: signersUrl },
      { label: 'Hinweise zum DORA-Badge', href: badgesUrl },
    ],
    closing: 'Die DORA-Erklärung und die offiziellen Informationen für Unterzeichnende finden Sie bei den weiterführenden Informationen. Wir freuen uns auf den weiteren Austausch über eine faire, transparente und verantwortungsvolle Forschungsbewertung.',
  },
  fr: {
    title: 'Panorama Scholarly Group signe la déclaration DORA',
    description: 'Panorama Scholarly Group Limited a signé la Déclaration de San Francisco sur l’évaluation de la recherche (DORA). Le groupe réaffirme ainsi son engagement en faveur d’une évaluation responsable de la recherche et de la reconnaissance de toutes les formes de contribution scientifique.',
    intro: 'Panorama Scholarly Group Limited est heureux d’annoncer qu’il a signé la Déclaration de San Francisco sur l’évaluation de la recherche (DORA).',
    paragraphs: [
      'En tant qu’organisation signataire, nous soutenons une évaluation responsable de la recherche. À côté d’éléments qualitatifs et quantitatifs appropriés, nous prendrons en compte la qualité, la portée, l’ouverture et l’intégrité des travaux scientifiques, ainsi que leur contribution au sens large.',
      'Cet engagement guidera l’évolution des consignes éditoriales, des informations sur les revues, des métadonnées et de la communication publique dans l’ensemble du groupe. Il ne constitue ni une certification ni la garantie d’un résultat éditorial ou scientifique ; il exprime publiquement notre volonté de progresser en continu.',
    ],
    changesTitle: 'Nous nous engageons à',
    changes: [
      'reconnaître la diversité des contributions des auteurs, des rédacteurs, des évaluateurs et des communautés de recherche ;',
      'utiliser les indicateurs de manière responsable, transparente et contextualisée, sans jamais les substituer au jugement des experts ;',
      'réexaminer les politiques, les consignes, les procédures et les communications concernées à mesure que notre programme éditorial se développe ;',
      'garder cet engagement visible et en suivre l’application dans la durée.',
    ],
    resourcesTitle: 'Ressources utiles',
    resources: [
      { label: 'Lire la déclaration DORA', href: declarationUrl },
      { label: 'Voir les signataires de la DORA', href: signersUrl },
      { label: 'Consignes d’utilisation du badge DORA', href: badgesUrl },
    ],
    closing: 'Vous trouverez la déclaration DORA et les ressources officielles destinées aux signataires dans la rubrique des ressources utiles. Nous souhaitons poursuivre le dialogue sur une évaluation de la recherche équitable, transparente et responsable.',
  },
  es: {
    title: 'Panorama Scholarly Group firma la declaración DORA',
    description: 'Panorama Scholarly Group Limited ha firmado la Declaración de San Francisco sobre la Evaluación de la Investigación (DORA). Reafirma así su compromiso con una evaluación responsable de la investigación y con el reconocimiento de contribuciones académicas de todo tipo.',
    intro: 'Panorama Scholarly Group Limited se complace en anunciar que ha firmado la Declaración de San Francisco sobre la Evaluación de la Investigación (DORA).',
    paragraphs: [
      'Como entidad firmante, apoyamos una evaluación responsable de la investigación. Junto con los datos cualitativos y cuantitativos que correspondan, tendremos en cuenta la calidad, la importancia, la apertura y la integridad de los trabajos académicos, así como su aportación en un sentido más amplio.',
      'Este compromiso orientará las directrices editoriales, la información de las revistas, los metadatos y la comunicación pública de todo el grupo. No es una certificación ni garantiza un resultado editorial o científico concreto: es la expresión pública de nuestra voluntad de mejorar de forma continua.',
    ],
    changesTitle: 'Nos comprometemos a',
    changes: [
      'reconocer la diversidad de las contribuciones de autores, editores, revisores y comunidades de investigación;',
      'usar los indicadores de forma responsable, transparente y contextualizada, sin que sustituyan al criterio de los expertos;',
      'revisar las políticas, las orientaciones, los procesos y las comunicaciones pertinentes a medida que se desarrolle nuestro programa editorial;',
      'mantener visible este compromiso y revisar su aplicación con el tiempo.',
    ],
    resourcesTitle: 'Recursos de interés',
    resources: [
      { label: 'Leer la declaración DORA', href: declarationUrl },
      { label: 'Ver las entidades firmantes de DORA', href: signersUrl },
      { label: 'Guía de uso del distintivo DORA', href: badgesUrl },
    ],
    closing: 'A continuación encontrará la declaración DORA y los recursos oficiales para las entidades firmantes. Queremos seguir participando en el debate sobre una evaluación de la investigación justa, transparente y responsable.',
  },
  ru: {
    title: 'Panorama Scholarly Group подписала декларацию DORA',
    description: 'Panorama Scholarly Group Limited подписала Сан-Францисскую декларацию об оценке научных исследований (DORA). Тем самым группа подтвердила, что выступает за ответственную оценку исследований и признание научного вклада во всём его многообразии.',
    intro: 'Panorama Scholarly Group Limited рада сообщить, что подписала Сан-Францисскую декларацию об оценке научных исследований (DORA).',
    paragraphs: [
      'Как организация, подписавшая декларацию, мы поддерживаем ответственную оценку исследований. Опираясь на подходящие качественные и количественные данные, мы будем учитывать качество, значимость, открытость и добросовестность научных работ, а также их вклад в более широком смысле.',
      'Мы будем руководствоваться этим обязательством, когда готовим редакционные рекомендации, сведения о журналах, метаданные и публичные сообщения группы. Подписание декларации не является сертификацией и не гарантирует определённого редакционного или исследовательского результата; это публичное обязательство постоянно совершенствоваться.',
    ],
    changesTitle: 'Мы обязуемся',
    changes: [
      'признавать разнообразный вклад авторов, редакторов, рецензентов и исследовательских сообществ;',
      'использовать показатели ответственно, прозрачно и с учётом контекста, не подменяя ими экспертную оценку;',
      'пересматривать соответствующие правила, рекомендации, рабочие процессы и сообщения по мере развития издательской программы;',
      'открыто говорить об этом обязательстве и со временем проверять, как оно выполняется.',
    ],
    resourcesTitle: 'Полезные материалы',
    resources: [
      { label: 'Прочитать декларацию DORA', href: declarationUrl },
      { label: 'Кто подписал DORA', href: signersUrl },
      { label: 'Как использовать знак DORA', href: badgesUrl },
    ],
    closing: 'Ниже приведены ссылки на текст декларации DORA и официальные материалы для подписавших её организаций. Мы готовы и дальше участвовать в разговоре о справедливой, прозрачной и ответственной оценке исследований.',
  },
  ar: {
    title: 'Panorama Scholarly Group توقّع إعلان DORA',
    description: 'وقّعت Panorama Scholarly Group Limited إعلان سان فرانسيسكو بشأن تقييم البحوث (DORA)، مؤكدةً التزامها بالتقييم المسؤول للبحوث وتقدير الإسهامات العلمية على اختلاف أشكالها.',
    intro: 'يسرّ Panorama Scholarly Group Limited أن تعلن توقيعها إعلان سان فرانسيسكو بشأن تقييم البحوث (DORA).',
    paragraphs: [
      'بصفتنا مؤسسة موقّعة، ندعم التقييم المسؤول للبحوث. وإلى جانب ما يناسب من أدلة نوعية وكمية، سنراعي جودة الأعمال العلمية وأهميتها وانفتاحها ونزاهتها، وإسهامها بمعناه الأوسع.',
      'سنسترشد بهذا الالتزام في إعداد الإرشادات التحريرية ومعلومات الدوريات والبيانات الوصفية وكل ما تنشره المجموعة للجمهور. ولا يُعدّ التوقيع شهادة اعتماد ولا ضمانًا لنتيجة تحريرية أو بحثية بعينها، بل هو تعهّد علني بالتحسين المستمر.',
    ],
    changesTitle: 'نلتزم بما يلي',
    changes: [
      'تقدير الإسهامات المتنوعة للمؤلفين والمحررين والمحكّمين والأوساط البحثية؛',
      'استخدام المؤشرات بمسؤولية وشفافية وفي سياقها، من دون أن تحلّ محل رأي أهل الاختصاص؛',
      'مراجعة السياسات والإرشادات وإجراءات العمل والمراسلات ذات الصلة كلما تطوّر برنامجنا للنشر؛',
      'إبقاء هذا الالتزام معلنًا، ومتابعة تطبيقه مع مرور الوقت.',
    ],
    resourcesTitle: 'روابط مفيدة',
    resources: [
      { label: 'اقرأ إعلان DORA', href: declarationUrl },
      { label: 'قائمة الموقّعين على DORA', href: signersUrl },
      { label: 'إرشادات استخدام شارة DORA', href: badgesUrl },
    ],
    closing: 'تجد أعلاه إعلان DORA والموارد الرسمية المخصصة للجهات الموقّعة. ويسعدنا أن نواصل الحوار حول تقييم للبحوث يكون عادلًا وشفافًا ومسؤولًا.',
  },
};

export function getDoraSignatoryCopy(locale = 'en'): DoraSignatoryCopy {
  return doraSignatoryCopy[locale as LocaleCode] ?? doraSignatoryCopy.en;
}

export function getGroupAnnouncementCopy(id: string, locale = 'en') {
  const copy = id === 'website-ui-update-2026' ? getWebsiteUiUpdateCopy(locale)
    : id === 'dora-signatory-2026' ? getDoraSignatoryCopy(locale)
    : undefined;
  return copy ? { title: copy.title, summary: copy.description } : undefined;
}
