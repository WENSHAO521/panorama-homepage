import type { LocaleCode } from './config';

export interface ResearchPageCopy {
  title: string;
  metaDescription: string;
  heroTitle: string;
  lede: string;
  visit: string;
  infrastructure: string;
  independentOverline: string;
  statement: string;
  facts: [string, string, string, string, string, string];
  areasOverline: string;
  areasTitle: string;
  areasIntro: string;
  areas: { title: string; description: string }[];
  principlesOverline: string;
  principlesTitle: string;
  principlesIntro: string;
  principles: [string, string, string][];
  closingOverline: string;
  closingTitle: string;
  closingBody: string;
  exploreInfrastructure: string;
}

const research: Record<LocaleCode, ResearchPageCopy> = {
  en: {
    title: 'Panorama Research Institute',
    metaDescription: 'Explore Panorama Research Institute (PRI), its charter, academic governance and seven designated research areas.',
    heroTitle: 'Research for a more informed world',
    lede: 'Panorama Research Institute (PRI) was established by Panorama Scholarly Group Limited. Under its charter, the Institute maintains its own academic governance and institutional identity within the Group’s legal and administrative framework, without separate legal personality.',
    visit: 'Visit the Research Institute', infrastructure: 'View scholarly infrastructure',
    independentOverline: 'The Institute and its charter',
    statement: 'Evidence, critical inquiry and responsible research.',
    facts: ['Parent organisation', 'Panorama Scholarly Group Limited', 'Academic governance', 'Under the Institute’s own charter', 'Legal status', 'Not a separate legal entity'],
    areasOverline: 'Research areas', areasTitle: 'Seven designated research areas',
    areasIntro: 'The Institute advances interdisciplinary scholarship, supports scholarly communication infrastructure and promotes openness, transparency and integrity in research and publishing. The seven fields below are designated in Article 6 of its charter; they are not a list of operational research centres.',
    areas: [
      { title: 'Scholarly Publishing Studies', description: 'Open access, peer review, publication ethics, editorial standards and research integrity.' },
      { title: 'Scholarly Indexing and Evaluation', description: 'Journal indexing, citation metrics, journal quality frameworks, database governance and open infrastructure for research evaluation.' },
      { title: 'Policy and Social Research', description: 'Higher education policy, science and innovation governance, social and digital governance, and scholarly communication policy.' },
      { title: 'AI and Future Society', description: 'AI governance and ethics, human–AI interaction, knowledge production and digital futures.' },
      { title: 'Education and Learning Research', description: 'Education systems, teaching practice, learning science, education policy and learning technologies.' },
      { title: 'Arts, Culture and Embodiment', description: 'Artistic practice, cultural studies, embodied cognition, creative inquiry and the intersections of arts, humanities and society.' },
      { title: 'Health and Medical Research', description: 'Research on mental health, psychiatry, public health and clinical medicine.' },
    ],
    principlesOverline: 'Research principles', principlesTitle: 'Independent inquiry. Responsible research.',
    principlesIntro: 'The Group retains institutional governance authority and manages the Institute’s legal, financial and administrative affairs. Under its own charter, the Institute exercises independent academic judgement over research, its publications, editorial decisions and other scholarly matters. Its research ethics and conflict-of-interest policies support this framework.',
    principles: [
      ['01', 'Make the question clear', 'Define research questions clearly and in terms that allow critical examination.'],
      ['02', 'Show the reasoning', 'Describe methods, evidence, reasoning and limitations sufficiently for others to assess the work.'],
      ['03', 'Consider the wider relevance', 'Consider how research relates to relevant scholarly debates, institutions and public questions.'],
    ],
    closingOverline: 'Further information', closingTitle: 'Explore the Institute’s research',
    closingBody: 'Visit the Institute’s website for current research centres, projects, publications, events, scholarly affiliations and collaboration enquiries. Formal agreements relating to the Institute are executed by authorised representatives of the Group.',
    exploreInfrastructure: 'Explore scholarly infrastructure',
  },
  'zh-hans': {
    title: '研究院',
    metaDescription: "了解 Panorama Research Institute（PRI）的章程、学术治理及七大指定研究领域。",
    heroTitle: '以研究增进世界的认知',
    lede: "Panorama Research Institute（PRI）由全景學術集團有限公司（Panorama Scholarly Group Limited）设立。研究院依据自身章程，在集团法律与行政框架内维持独立的学术治理和机构身份，但不具有独立法人资格。",
    visit: '访问研究院', infrastructure: '查看学术基础设施',
    independentOverline: "研究院及其章程", statement: "以证据为基础，开展批判性探究与负责任的研究。",
    facts: ["隶属机构","全景學術集團有限公司","学术治理","依据研究院自身章程","法律地位","不具有独立法人资格"],
    areasOverline: '研究方向', areasTitle: "七大指定研究领域",
    areasIntro: "研究院推动跨学科学术研究，支持学术传播基础设施，倡导研究与出版中的开放、透明及诚信。以下七个领域为章程第六条指定的研究领域，并非已运营研究中心的名单。",
    areas: [
      { title: "学术出版研究", description: "开放获取、同行评议、出版伦理、编辑标准与科研诚信。" },
      { title: "学术索引与评价", description: "期刊索引、引文指标、期刊质量评价框架、数据库治理及科研评价开放基础设施。" },
      { title: "政策与社会研究", description: "高等教育政策、科技与创新治理、社会与数字治理，以及学术传播政策。" },
      { title: "人工智能与未来社会", description: "人工智能治理与伦理、人机互动、知识生产及数字未来。" },
      { title: "教育与学习研究", description: "教育体系、教学实践、学习科学、教育政策与学习技术。" },
      { title: "艺术、文化与具身研究", description: "艺术实践、文化研究、具身认知、创造性探究，以及艺术、人文与社会的交叉研究。" },
      { title: "健康与医学研究", description: "心理健康、精神医学、公共卫生及临床医学研究。" },
    ],
    principlesOverline: '我们的做法', principlesTitle: "独立探究，负责任的研究",
    principlesIntro: "集团保留机构治理权，并负责研究院的法律、财务及行政事务。研究院依据自身章程，在研究、出版物、编辑决策及其他学术事务中独立行使学术判断；研究伦理与利益冲突政策为此提供支持。",
    principles: [
      ['01', '把问题说清楚', '好的研究，始于可以检验、可以质疑、可以理解的问题。'],
      ['02', '把论证摆出来', '方法、证据与局限应足够透明，便于他人评估并在此基础上继续研究。'],
      ['03', '让研究有用', '研究应始终联系它所服务的人群、机构与公共问题。'],
    ],
    closingOverline: '进一步了解集团', closingTitle: "了解研究院的学术工作",
    closingBody: "访问研究院网站，了解现有研究中心、项目、出版物、活动、学术联系及合作事宜。涉及研究院的正式协议由集团授权代表签署。",
    exploreInfrastructure: '了解学术基础设施',
  },
  'zh-hant': {
    title: '研究院',
    metaDescription: "了解 Panorama Research Institute（PRI）的章程、學術治理及七大指定研究領域。",
    heroTitle: '以研究增進世界的認知',
    lede: "Panorama Research Institute（PRI）由全景學術集團有限公司（Panorama Scholarly Group Limited）設立。研究院依據自身章程，在集團法律及行政框架內維持獨立的學術治理和機構身份，但不具有獨立法人資格。",
    visit: "前往研究院", infrastructure: '查看學術基礎設施',
    independentOverline: "研究院及其章程", statement: "以證據為基礎，開展批判性探究與負責任的研究。",
    facts: ["隸屬機構","全景學術集團有限公司","學術治理","依據研究院自身章程","法律地位","不具有獨立法人資格"],
    areasOverline: '研究方向', areasTitle: "七大指定研究領域",
    areasIntro: "研究院推動跨學科學術研究，支持學術傳播基礎設施，倡導研究與出版中的開放、透明及誠信。以下七個領域為章程第六條指定的研究領域，並非已營運研究中心的名單。",
    areas: [
      { title: "學術出版研究", description: "開放取用、同行評審、出版倫理、編輯標準與科研誠信。" },
      { title: "學術索引與評估", description: "期刊索引、引文指標、期刊質素評估框架、資料庫治理及科研評估開放基礎設施。" },
      { title: "政策與社會研究", description: "高等教育政策、科技與創新治理、社會與數碼治理，以及學術傳播政策。" },
      { title: "人工智能與未來社會", description: "人工智能治理與倫理、人機互動、知識生產及數碼未來。" },
      { title: "教育與學習研究", description: "教育體系、教學實踐、學習科學、教育政策與學習技術。" },
      { title: "藝術、文化與具身研究", description: "藝術實踐、文化研究、具身認知、創造性探究，以及藝術、人文與社會的交叉研究。" },
      { title: "健康與醫學研究", description: "心理健康、精神醫學、公共衞生及臨床醫學研究。" },
    ],
    principlesOverline: '我們的做法', principlesTitle: "獨立探究，負責任的研究",
    principlesIntro: "集團保留機構治理權，並負責研究院的法律、財務及行政事務。研究院依據自身章程，在研究、出版物、編輯決策及其他學術事務中獨立行使學術判斷；研究倫理與利益衝突政策為此提供支持。",
    principles: [
      ['01', '把問題說清楚', '好的研究，始於可以檢驗、可以質疑、可以理解的問題。'],
      ['02', '把論證擺出來', '方法、證據與局限應足夠透明，便於他人評估並在此基礎上繼續研究。'],
      ['03', '讓研究有用', '研究應始終緊扣它所服務的人群、機構與公共問題。'],
    ],
    closingOverline: '進一步了解集團', closingTitle: "了解研究院的學術工作",
    closingBody: "瀏覽研究院網站，了解現有研究中心、項目、出版物、活動、學術聯繫及合作事宜。涉及研究院的正式協議由集團授權代表簽署。",
    exploreInfrastructure: '了解學術基礎設施',
  },
  ja: {
    title: 'Panorama Research Institute',
    metaDescription: 'Panorama Research Institute（PRI）の憲章、学術ガバナンス、および憲章に定める7つの研究分野をご紹介します。',
    heroTitle: 'より深い理解のための研究',
    lede: 'Panorama Research Institute（PRI）は、Panorama Scholarly Group Limitedにより設立されました。研究所は独自の憲章に基づき、グループの法的・管理上の枠組みの下で独自の学術ガバナンスと組織としての独自性を維持しており、独立した法人格は有していません。',
    visit: '研究所のウェブサイトを見る', infrastructure: '学術基盤を見る',
    independentOverline: '研究所とその憲章', statement: '根拠に基づく研究、批判的探究、責任ある研究活動。',
    facts: ['設立母体', 'Panorama Scholarly Group Limited', '学術ガバナンス', '研究所独自の憲章に基づく', '法人格', '独立した法人格を有しない'],
    areasOverline: '研究分野', areasTitle: '憲章に定める7つの研究分野',
    areasIntro: '研究所は学際的な学術研究を推進し、学術コミュニケーションの基盤を支えるとともに、研究と出版の開放性、透明性および公正性を促進します。以下の7分野は憲章第6条に定められた研究分野であり、現在活動中の研究センターの一覧ではありません。',
    areas: [
      { title: '学術出版研究', description: 'オープンアクセス、査読、出版倫理、編集基準および研究公正。' },
      { title: '学術索引・評価研究', description: '学術誌の索引収録、引用指標、学術誌の質の評価枠組み、データベースのガバナンスおよび研究評価のためのオープンな学術基盤。' },
      { title: '政策・社会研究', description: '高等教育政策、科学・イノベーションのガバナンス、社会・デジタルガバナンスおよび学術コミュニケーション政策。' },
      { title: 'AIと未来社会', description: 'AIガバナンスと倫理、人間とAIの相互作用、知識生産およびデジタル社会の未来。' },
      { title: '教育・学習研究', description: '教育制度、教育実践、学習科学、教育政策および学習技術。' },
      { title: '芸術・文化・身体性', description: '芸術実践、文化研究、身体化された認知、創造的探究、および芸術・人文学・社会の交差領域。' },
      { title: '健康・医学研究', description: 'メンタルヘルス、精神医学、公衆衛生および臨床医学に関する研究。' },
    ],
    principlesOverline: '研究の原則', principlesTitle: '独立した探究と責任ある研究',
    principlesIntro: 'グループは組織運営に関する最終的な権限を有し、研究所の法務、財務および管理業務を担当します。研究所は独自の憲章に従い、研究、刊行物、編集上の決定その他の学術事項について独立した学術的判断を行います。研究倫理および利益相反に関する研究所の方針は、この枠組みを支えています。',
    principles: [
      ['01', '研究課題を明確にする', '批判的な検討が可能となるよう、研究課題を明確かつ具体的に設定します。'],
      ['02', '論証の過程を示す', '他の研究者が評価できるよう、研究方法、根拠、論証および限界を十分に記述します。'],
      ['03', '研究の広い意義を考える', '学術的議論、制度および公共的課題との関わりを検討します。'],
    ],
    closingOverline: '詳細情報', closingTitle: '研究所の研究活動を見る',
    closingBody: '現在の研究センター、研究プロジェクト、刊行物、活動、学術的所属および共同研究に関するお問い合わせについては、研究所のウェブサイトをご覧ください。研究所に関する正式な契約は、グループの権限を有する代表者が締結します。',
    exploreInfrastructure: '学術基盤を見る',
  },
  ko: {
    title: 'Panorama Research Institute',
    metaDescription: 'Panorama Research Institute(PRI)의 헌장, 학술 거버넌스 및 헌장에 명시된 7개 연구 분야를 소개합니다.',
    heroTitle: '더 깊은 이해를 위한 연구',
    lede: 'Panorama Research Institute(PRI)는 Panorama Scholarly Group Limited가 설립한 연구소입니다. 연구소는 자체 헌장에 따라 그룹의 법적·행정적 체계 내에서 독자적인 학술 거버넌스와 기관으로서의 정체성을 유지하며, 별도의 법인격을 가지지 않습니다.',
    visit: '연구소 웹사이트 보기', infrastructure: '학술 인프라 보기',
    independentOverline: '연구소와 헌장', statement: '근거에 기반한 연구, 비판적 탐구, 책임 있는 연구 활동.',
    facts: ['모기관', 'Panorama Scholarly Group Limited', '학술 거버넌스', '연구소 자체 헌장에 따름', '법적 지위', '별도의 법인격 없음'],
    areasOverline: '연구 분야', areasTitle: '헌장에 명시된 7개 연구 분야',
    areasIntro: '연구소는 학제 간 학술 연구와 학술 커뮤니케이션 인프라를 지원하고 연구 및 출판의 개방성, 투명성, 연구 진실성을 증진합니다. 아래의 7개 분야는 헌장 제6조에 명시된 연구 분야이며, 현재 운영 중인 연구센터의 목록이 아닙니다.',
    areas: [
      { title: '학술 출판 연구', description: '오픈 액세스, 동료심사, 출판 윤리, 편집 기준 및 연구 진실성.' },
      { title: '학술 색인 및 평가 연구', description: '학술지 색인, 인용 지표, 학술지 품질 평가 체계, 데이터베이스 거버넌스 및 연구 평가를 위한 개방형 인프라.' },
      { title: '정책 및 사회 연구', description: '고등교육 정책, 과학·혁신 거버넌스, 사회·디지털 거버넌스 및 학술 커뮤니케이션 정책.' },
      { title: 'AI와 미래 사회', description: 'AI 거버넌스와 윤리, 인간과 AI의 상호작용, 지식 생산 및 디지털 사회의 미래.' },
      { title: '교육 및 학습 연구', description: '교육 체계, 교수 실천, 학습과학, 교육 정책 및 학습 기술.' },
      { title: '예술·문화·체화 연구', description: '예술 실천, 문화 연구, 체화된 인지, 창의적 탐구 및 예술·인문학·사회의 교차 영역.' },
      { title: '건강 및 의학 연구', description: '정신건강, 정신의학, 공중보건 및 임상의학에 관한 연구.' },
    ],
    principlesOverline: '연구 원칙', principlesTitle: '독립적인 탐구와 책임 있는 연구',
    principlesIntro: '그룹은 기관 운영에 관한 최종 권한을 보유하며 연구소의 법무, 재정 및 행정 업무를 담당합니다. 연구소는 자체 헌장에 따라 연구, 출판물, 편집 결정 및 기타 학술 사안에 대해 독립적인 학술적 판단을 내립니다. 연구소의 연구 윤리 및 이해상충 정책은 이러한 체계를 뒷받침합니다.',
    principles: [
      ['01', '연구 질문의 명확화', '비판적인 검토가 가능하도록 연구 질문을 명확하고 구체적으로 설정합니다.'],
      ['02', '논증 과정의 명시', '다른 연구자가 평가할 수 있도록 연구 방법, 근거, 논증 및 한계를 충분히 기술합니다.'],
      ['03', '연구의 폭넓은 의의 검토', '관련 학술 논의, 제도 및 공공의 문제와 연구의 연관성을 검토합니다.'],
    ],
    closingOverline: '추가 정보', closingTitle: '연구소의 연구 활동 살펴보기',
    closingBody: '현재 연구센터, 연구 과제, 출판물, 행사, 학술적 소속 및 연구 협력 문의에 관한 정보는 연구소 웹사이트에서 확인하시기 바랍니다. 연구소와 관련된 공식 계약은 그룹의 권한 있는 대표자가 체결합니다.',
    exploreInfrastructure: '학술 인프라 보기',
  },
  de: {
    title: 'Forschungsinstitut', metaDescription: 'Das Panorama Research Institute fördert interdisziplinäre Forschung, Studien zum wissenschaftlichen Publizieren, Politikanalysen und die Infrastruktur der Wissenschaftskommunikation.',
    heroTitle: 'Forschung für eine besser informierte Welt',
    lede: 'Das Panorama Research Institute fördert interdisziplinäre Forschung, Studien zum wissenschaftlichen Publizieren, Politikanalysen und die globale Infrastruktur der Wissenschaftskommunikation.',
    visit: 'Zum Forschungsinstitut', infrastructure: 'Wissenschaftliche Infrastruktur ansehen', independentOverline: 'Das Institut und seine Satzung', statement: 'Evidenz, kritische Auseinandersetzung und verantwortungsvolle Forschung.',
    facts: ['Trägerorganisation', 'Panorama Scholarly Group Limited', 'Wissenschaftliche Governance', 'Gemäß der eigenen Satzung des Instituts', 'Rechtsstatus', 'Keine eigene Rechtspersönlichkeit'],
    areasOverline: 'Woran das Institut arbeitet', areasTitle: 'Forschung mit klarem gesellschaftlichem Auftrag', areasIntro: 'Das Institut verbindet Fragen zu Wissen, Institutionen und öffentlichem Leben mit den Systemen, die Forschung erst möglich machen.',
    areas: [
      { title: 'Interdisziplinäre Forschung', description: 'Fragen, die über Fachgrenzen hinausgehen und mehr als eine Sichtweise brauchen.' },
      { title: 'Studien zum wissenschaftlichen Publizieren', description: 'Forschung zu den Zeitschriften, redaktionellen Systemen und Arbeitsweisen, die glaubwürdige Wissenschaft ermöglichen.' },
      { title: 'Politikanalyse', description: 'Evidenz und Einordnung für Institutionen und Entscheidungen, die das öffentliche Leben prägen.' },
      { title: 'Infrastruktur der Wissenschaftskommunikation', description: 'Arbeit an Indexierung, Bewertung, Recherche und den Systemen, die Forschung verbreiten.' },
    ],
    principlesOverline: 'So arbeiten wir', principlesTitle: 'Unabhängige Forschung. Gemeinsame Standards.', principlesIntro: 'Das Institut übt gemäß seiner Satzung sein wissenschaftliches Urteil in Forschung, Publikation und redaktionellen Angelegenheiten unabhängig aus. Die Gruppe bleibt für die institutionelle Leitung sowie rechtliche, finanzielle und administrative Angelegenheiten verantwortlich.',
    principles: [['01', 'Die Frage klar stellen', 'Gute Forschung beginnt mit einer Frage, die sich prüfen, hinterfragen und verstehen lässt.'], ['02', 'Die Argumentation offenlegen', 'Methoden, Evidenz und Grenzen sollten so offenliegen, dass andere die Arbeit beurteilen und weiterführen können.'], ['03', 'Den Nutzen im Blick behalten', 'Forschung sollte mit den Menschen, Institutionen und gesellschaftlichen Fragen verbunden bleiben, für die sie gedacht ist.']],
    closingOverline: 'Mehr aus der Gruppe', closingTitle: 'Der Forschung weiter folgen', closingBody: 'Auf der eigenständigen Forschungsplattform finden Sie laufende Programme und Publikationen. Oder sehen Sie sich die Infrastruktur an, auf der wissenschaftliche Veröffentlichungen aufbauen.', exploreInfrastructure: 'Wissenschaftliche Infrastruktur entdecken',
  },
  fr: {
    title: 'Institut de recherche', metaDescription: 'Le Panorama Research Institute soutient la recherche interdisciplinaire, les études sur l’édition scientifique, l’analyse des politiques publiques et les infrastructures de la communication scientifique.',
    heroTitle: 'La recherche pour un monde mieux informé',
    lede: 'Le Panorama Research Institute soutient la recherche interdisciplinaire, les études sur l’édition scientifique, l’analyse des politiques publiques et les infrastructures mondiales de la communication scientifique.',
    visit: 'Découvrir l’institut de recherche', infrastructure: 'Voir les infrastructures scientifiques', independentOverline: 'L’institut et sa charte', statement: 'Des données probantes, une démarche critique et une recherche responsable.',
    facts: ['Organisme de rattachement', 'Panorama Scholarly Group Limited', 'Gouvernance scientifique', 'Conformément à la charte de l’institut', 'Statut juridique', 'Sans personnalité juridique distincte'],
    areasOverline: 'Les domaines de travail de l’institut', areasTitle: 'Une recherche résolument au service du public', areasIntro: 'L’institut relie les questions sur les savoirs, les institutions et la vie publique aux systèmes qui rendent la recherche possible.',
    areas: [{ title: 'Recherche interdisciplinaire', description: 'Des questions qui franchissent les disciplines et demandent plus d’un regard.' }, { title: 'Études sur l’édition scientifique', description: 'Recherches sur les revues, les systèmes éditoriaux et les pratiques sur lesquels repose une science crédible.' }, { title: 'Analyse des politiques publiques', description: 'Des données et des interprétations au service des institutions et des décisions qui façonnent la vie publique.' }, { title: 'Infrastructures de la communication scientifique', description: 'Travaux sur l’indexation, l’évaluation, la recherche documentaire et les systèmes qui font circuler la recherche.' }],
    principlesOverline: 'Notre façon de travailler', principlesTitle: 'Une recherche indépendante. Des exigences communes.', principlesIntro: 'Conformément à sa charte, l’institut exerce son jugement scientifique en toute indépendance en matière de recherche, de publication et de décisions éditoriales. Le groupe demeure responsable de sa gouvernance institutionnelle et de ses affaires juridiques, financières et administratives.',
    principles: [['01', 'Poser clairement la question', 'Une bonne recherche part d’une question que l’on peut examiner, contester et comprendre.'], ['02', 'Rendre le raisonnement visible', 'Les méthodes, les données et les limites doivent être assez visibles pour que d’autres puissent évaluer le travail et le prolonger.'], ['03', 'Rester utile', 'La recherche doit rester en lien avec les personnes, les institutions et les questions publiques qu’elle entend servir.']],
    closingOverline: 'Poursuivre la visite', closingTitle: 'Suivre la recherche là où elle mène', closingBody: 'Rendez-vous sur la plateforme de recherche indépendante pour découvrir les programmes et les publications en cours, ou explorez les infrastructures sur lesquelles reposent les publications scientifiques.', exploreInfrastructure: 'Découvrir les infrastructures scientifiques',
  },
  es: {
    title: 'Panorama Research Institute',
    metaDescription: 'Conozca Panorama Research Institute (PRI), su estatuto, su gobernanza académica y sus siete áreas de investigación.',
    heroTitle: 'Investigación para un mundo mejor informado',
    lede: 'Panorama Research Institute (PRI) fue creado por Panorama Scholarly Group Limited. Conforme a su estatuto, el Instituto mantiene su propia gobernanza académica e identidad institucional dentro del marco jurídico y administrativo del grupo, sin personalidad jurídica propia.',
    visit: 'Visitar el Instituto de Investigación', infrastructure: 'Ver la infraestructura académica',
    independentOverline: 'El Instituto y su estatuto',
    statement: 'Evidencia, indagación crítica e investigación responsable.',
    facts: ['Entidad matriz', 'Panorama Scholarly Group Limited', 'Gobernanza académica', 'Conforme al estatuto del Instituto', 'Situación jurídica', 'Sin personalidad jurídica propia'],
    areasOverline: 'Áreas de investigación', areasTitle: 'Siete áreas de investigación establecidas',
    areasIntro: 'El Instituto promueve la investigación interdisciplinaria, apoya la infraestructura de comunicación académica y fomenta la apertura, la transparencia y la integridad en la investigación y la publicación. Las siete áreas que figuran a continuación están establecidas en el artículo 6 de su estatuto; no constituyen una lista de centros de investigación en funcionamiento.',
    areas: [
      { title: 'Estudios sobre edición académica', description: 'Acceso abierto, revisión por pares, ética de la publicación, normas editoriales e integridad de la investigación.' },
      { title: 'Indexación y evaluación académicas', description: 'Indexación de revistas, indicadores bibliométricos de citación, marcos de calidad de revistas, gobernanza de bases de datos e infraestructura abierta para evaluar la investigación.' },
      { title: 'Investigación sobre políticas públicas y sociedad', description: 'Políticas de educación superior, gobernanza de la ciencia y la innovación, gobernanza social y digital y políticas de comunicación académica.' },
      { title: 'Inteligencia artificial y sociedad del futuro', description: 'Gobernanza y ética de la IA, interacción entre las personas y la IA, producción de conocimiento y futuros digitales.' },
      { title: 'Investigación sobre educación y aprendizaje', description: 'Sistemas educativos, práctica docente, ciencias del aprendizaje, políticas educativas y tecnologías del aprendizaje.' },
      { title: 'Artes, cultura y corporeidad', description: 'Práctica artística, estudios culturales, cognición corporeizada, investigación creativa e intersecciones entre las artes, las humanidades y la sociedad.' },
      { title: 'Investigación en salud y medicina', description: 'Investigación sobre salud mental, psiquiatría, salud pública y medicina clínica.' },
    ],
    principlesOverline: 'Principios de investigación', principlesTitle: 'Indagación independiente. Investigación responsable.',
    principlesIntro: 'El grupo conserva la autoridad sobre la gobernanza institucional y gestiona los asuntos jurídicos, financieros y administrativos del Instituto. Conforme a su propio estatuto, el Instituto ejerce un criterio académico independiente sobre la investigación, sus publicaciones, las decisiones editoriales y otros asuntos académicos. Sus políticas de ética de la investigación y de conflictos de intereses respaldan este marco.',
    principles: [
      ['01', 'Formular la pregunta con claridad', 'Definir las preguntas de investigación con claridad y en términos que permitan su examen crítico.'],
      ['02', 'Exponer el razonamiento', 'Describir los métodos, las pruebas, el razonamiento y las limitaciones con suficiente detalle para que otras personas puedan evaluar el trabajo.'],
      ['03', 'Considerar la relevancia más amplia', 'Considerar cómo se relaciona la investigación con los debates académicos pertinentes, las instituciones y las cuestiones de interés público.'],
    ],
    closingOverline: 'Más información', closingTitle: 'Explore la investigación del Instituto',
    closingBody: 'Visite el sitio web del Instituto para consultar los centros de investigación, proyectos, publicaciones, actividades, afiliaciones académicas y vías de consulta sobre colaboraciones actuales. Los acuerdos formales relativos al Instituto son suscritos por representantes autorizados del grupo.',
    exploreInfrastructure: 'Conocer la infraestructura académica',
  },
  ru: {
    title: 'Panorama Research Institute',
    metaDescription: 'Panorama Research Institute (PRI): устав, академическое управление и семь установленных направлений исследований.',
    heroTitle: 'Исследования для более информированного мира',
    lede: 'Panorama Research Institute (PRI) учреждён компанией Panorama Scholarly Group Limited. Согласно своему уставу, Институт сохраняет собственное академическое управление и институциональную идентичность в правовой и административной структуре группы, не являясь отдельным юридическим лицом.',
    visit: 'Сайт исследовательского института', infrastructure: 'Научная инфраструктура',
    independentOverline: 'Институт и его устав',
    statement: 'Доказательства, критическое осмысление и ответственные исследования.',
    facts: ['Учредитель', 'Panorama Scholarly Group Limited', 'Академическое управление', 'В соответствии с уставом Института', 'Правовой статус', 'Не является отдельным юридическим лицом'],
    areasOverline: 'Направления исследований', areasTitle: 'Семь установленных направлений исследований',
    areasIntro: 'Институт развивает междисциплинарные исследования, поддерживает инфраструктуру научной коммуникации и способствует открытости, прозрачности и добросовестности в исследованиях и научном издательском деле. Семь указанных ниже направлений предусмотрены статьёй 6 его устава; они не являются перечнем действующих исследовательских центров.',
    areas: [
      { title: 'Исследования научного издательского дела', description: 'Открытый доступ, рецензирование, публикационная этика, редакционные стандарты и научная добросовестность.' },
      { title: 'Научное индексирование и оценка исследований', description: 'Индексирование журналов, показатели цитирования, критерии качества журналов, управление базами данных и открытая инфраструктура оценки исследований.' },
      { title: 'Исследования государственной политики и общества', description: 'Политика высшего образования, управление наукой и инновациями, социальное и цифровое управление, политика в сфере научной коммуникации.' },
      { title: 'Искусственный интеллект и общество будущего', description: 'Управление ИИ и его этика, взаимодействие человека и ИИ, производство знаний и цифровое будущее.' },
      { title: 'Исследования образования и обучения', description: 'Образовательные системы, педагогическая практика, науки об обучении, образовательная политика и технологии обучения.' },
      { title: 'Искусство, культура и телесность', description: 'Художественная практика, культурологические исследования, воплощённое познание, творческие исследования и взаимодействие искусства, гуманитарных наук и общества.' },
      { title: 'Исследования здоровья и медицины', description: 'Исследования психического здоровья, психиатрии, общественного здравоохранения и клинической медицины.' },
    ],
    principlesOverline: 'Принципы исследований', principlesTitle: 'Независимость научного поиска. Ответственные исследования.',
    principlesIntro: 'Группа сохраняет полномочия по институциональному управлению и ведёт правовые, финансовые и административные дела Института. В соответствии со своим уставом Институт самостоятельно выносит академические суждения по вопросам исследований, собственных публикаций, редакционных решений и другим научным вопросам. Этот порядок поддерживается политиками исследовательской этики и урегулирования конфликтов интересов.',
    principles: [
      ['01', 'Ясно сформулировать вопрос', 'Формулировать исследовательские вопросы ясно и таким образом, чтобы они допускали критическое рассмотрение.'],
      ['02', 'Раскрыть ход рассуждений', 'Описывать методы, доказательства, ход рассуждений и ограничения достаточно подробно, чтобы другие могли оценить работу.'],
      ['03', 'Учитывать более широкую значимость', 'Рассматривать связь исследования с соответствующими научными дискуссиями, институтами и общественными вопросами.'],
    ],
    closingOverline: 'Дополнительная информация', closingTitle: 'Познакомьтесь с исследованиями Института',
    closingBody: 'На сайте Института представлены актуальные сведения об исследовательских центрах, проектах, публикациях, мероприятиях, научных связях и порядке обращения по вопросам сотрудничества. Официальные соглашения, касающиеся Института, подписывают уполномоченные представители группы.',
    exploreInfrastructure: 'Подробнее об инфраструктуре',
  },
  ar: {
    title: 'معهد البحوث', metaDescription: 'يدعم معهد Panorama Research Institute البحوث المتعددة التخصصات ودراسات النشر العلمي وتحليل السياسات العامة والبنية التحتية للتواصل العلمي.',
    heroTitle: 'بحوث من أجل عالم أوسع معرفة',
    lede: 'يدعم معهد Panorama Research Institute البحوث المتعددة التخصصات، ودراسات النشر العلمي، وتحليل السياسات العامة، والبنية التحتية العالمية للتواصل العلمي.',
    visit: 'موقع معهد البحوث', infrastructure: 'البنية التحتية العلمية', independentOverline: 'برنامج بحثي مستقل', statement: 'أدلة وتفسير وبنية تحتية لعلم يصل إلى الناس.',
    facts: ['الصفة', 'قسم البحوث في Panorama Scholarly Group', 'المجالات', 'النشر والسياسات العامة والبنية التحتية العلمية', 'المنصة', 'موقع بحثي مستقل'],
    areasOverline: 'مجالات عمل المعهد', areasTitle: 'بحوث لها غاية عامة واضحة', areasIntro: 'يصل المعهد أسئلة المعرفة والمؤسسات والحياة العامة بالأنظمة التي تجعل البحث ممكنًا.',
    areas: [{ title: 'البحوث المتعددة التخصصات', description: 'أسئلة تتجاوز حدود التخصصات وتحتاج إلى أكثر من زاوية نظر.' }, { title: 'دراسات النشر العلمي', description: 'بحوث في الدوريات وأنظمة التحرير والممارسات التي تقوم عليها الثقة في العلم.' }, { title: 'تحليل السياسات العامة', description: 'أدلة وتفسيرات للمؤسسات والقرارات التي تؤثر في الحياة العامة.' }, { title: 'البنية التحتية للتواصل العلمي', description: 'عمل على الفهرسة والتقييم والبحث عن المراجع والأنظمة التي تساعد البحوث على الانتشار.' }],
    principlesOverline: 'كيف نعمل', principlesTitle: 'بحث مستقل. ومعايير مشتركة.', principlesIntro: 'يعمل المعهد باستقلال، ويشارك المجموعة التزاماتها: منهج واضح، وممارسة مسؤولة، وعناية بالسجل العلمي.',
    principles: [['01', 'صياغة السؤال بوضوح', 'يبدأ البحث الجيد بسؤال يمكن فحصه ومناقشته وفهمه.'], ['02', 'إظهار الاستدلال', 'ينبغي أن تكون المناهج والأدلة والحدود ظاهرة بما يكفي ليقيّم الآخرون العمل ويبنوا عليه.'], ['03', 'المحافظة على النفع', 'ينبغي أن يبقى البحث متصلًا بالناس والمؤسسات والقضايا العامة التي أُجري من أجلها.']],
    closingOverline: 'المزيد عن المجموعة', closingTitle: 'تابع البحوث إلى حيث تقودك', closingBody: 'زر منصة البحوث المستقلة للاطلاع على البرامج والمنشورات الحالية، أو تعرّف إلى البنية التحتية التي تقوم عليها المنشورات العلمية.', exploreInfrastructure: 'تعرّف إلى البنية التحتية العلمية',
  },
};

export function getResearchCopy(locale = 'en'): ResearchPageCopy {
  return research[locale as LocaleCode] ?? research.en;
}
