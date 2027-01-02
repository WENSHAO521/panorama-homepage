import type { LocaleCode } from './config';
import { getDoiPolicyCopy } from './doi-policy';

interface StandardsItem {
  index: string;
  title: string;
  description: string;
  href: string;
  action: string;
}

interface StandardsCard {
  title: string;
  body: string;
}

export interface StandardsPageCopy {
  title: string;
  metaDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroLede: string;
  readEditorial: string;
  exploreFramework: string;
  asideAria: string;
  asideLabel: string;
  asideStatement: string;
  asideMeta: string;
  navLabel: string;
  navOverview: string;
  standards: StandardsItem[];
  frameworkTitle: string;
  frameworkBody: string;
  commitments: StandardsCard[];
  directoryTitle: string;
  directoryBody: string;
  workflowTitle: string;
  workflowBody: string;
  workflow: StandardsCard[];
  contactTitle: string;
  contactBody: string;
  contactAction: string;
}

const links = {
  editorial: '/standards/editorial/',
  ethics: '/standards/ethics/',
  openAccess: '/standards/open-access/',
  accessibility: '/accessibility/',
  researchAssessment: '/standards/research-assessment/',
};

const copy: Record<LocaleCode, StandardsPageCopy> = {
  en: {
    title: 'Standards',
    metaDescription: 'Panorama Scholarly Group’s standards for editorial practice, publication ethics, open access, accessibility, responsible assessment and DOI allocation.',
    heroEyebrow: 'Publishing standards',
    heroTitle: 'Trustworthy scholarship starts with clear standards',
    heroLede: 'Our standards set shared expectations for editorial judgement, research integrity, access and stewardship of the scholarly record across Panorama Scholarly Group.',
    readEditorial: 'Read editorial standards',
    exploreFramework: 'Explore the framework',
    asideAria: 'Standards framework summary',
    asideLabel: 'A shared framework',
    asideStatement: 'Independent judgement. Responsible practice. A reliable scholarly record.',
    asideMeta: 'For authors, editors, reviewers, and readers across journals, books, and scholarly works.',
    navLabel: 'Standards',
    navOverview: 'Overview',
    standards: [
      { index: '01', title: 'Editorial Standards', description: 'Editorial decisions, assessment pathways, authorship, disclosure and post-publication notices.', href: links.editorial, action: 'Read editorial standards' },
      { index: '02', title: 'Publication Ethics', description: 'A group-wide framework for research integrity, ethical review, fair editorial practice, and correction of the scholarly record.', href: links.ethics, action: 'Read publication ethics' },
      { index: '03', title: 'Open Access Policy', description: 'Access routes, copyright, licensing, publication charges and permitted reuse.', href: links.openAccess, action: 'Read the open access policy' },
      { index: '04', title: 'Accessibility', description: 'How we design public information and digital publishing experiences for people with different needs.', href: links.accessibility, action: 'Read the accessibility statement' },
      { index: '05', title: 'Responsible Research Assessment', description: 'Our commitment as an organisational signatory to DORA, including responsible use of research indicators and recognition of diverse contributions.', href: links.researchAssessment, action: 'Read the DORA statement' },
    ],
    frameworkTitle: 'Four commitments guide every publication',
    frameworkBody: 'These commitments provide the Group-wide framework for journals, books and other scholarly works, alongside publication-specific requirements and assessment pathways.',
    commitments: [
      { title: 'Editorial independence', body: 'Editorial decisions are based on scholarly merit, relevance, evidence, and the stated scope of the publication.' },
      { title: 'Research integrity', body: 'We expect accurate reporting, responsible authorship, appropriate disclosure, and honest engagement with concerns.' },
      { title: 'Transparency', body: 'Readers should be able to understand how work was assessed, supported, changed, and connected to its contributors.' },
      { title: 'Stewardship', body: 'We maintain the version of record and identify corrections, updates, expressions of concern and retractions through appropriate linked notices.' },
    ],
    directoryTitle: 'Find the standard you need',
    directoryBody: 'Each policy addresses a distinct part of responsible publishing. Together, they describe how we make decisions, respond to concerns, widen access, and keep published work useful.',
    workflowTitle: 'From submission to the scholarly record',
    workflowBody: 'Standards work as a connected process. Clear expectations help people make sound decisions, and visible stewardship helps readers understand the status of published work.',
    workflow: [
      { title: 'Assess', body: 'A publication defines its scope and criteria, then considers the fit, quality, and integrity of each submission.' },
      { title: 'Review', body: 'Editors apply the stated assessment pathway, appoint external reviewers where required and protect confidentiality and fair treatment.' },
      { title: 'Publish', body: 'Accepted work is prepared with relevant metadata, contributor details, rights information and applicable statements.' },
      { title: 'Maintain', body: 'The published record is maintained through transparent corrections, updates and other notices as appropriate.' },
    ],
    contactTitle: 'Need help finding the right policy?',
    contactBody: 'Start with the relevant standard above. If you are unsure which journal, imprint, or publishing team should receive a question, we can help route it.',
    contactAction: 'Contact the group',
  },
  'zh-hans': {
    title: '出版标准',
    metaDescription: 'Panorama Scholarly Group 的编辑、伦理、开放获取与无障碍标准，保障负责任的学术出版。',
    heroEyebrow: '出版标准',
    heroTitle: '可信的学术，始于清晰的标准',
    heroLede: '我们的标准指导全集团的编辑判断、科研诚信、成果获取与学术记录维护。',
    readEditorial: '阅读编辑标准',
    exploreFramework: '了解标准框架',
    asideAria: '标准框架摘要',
    asideLabel: '共同框架',
    asideStatement: '独立判断，负责实践，可靠的学术记录。',
    asideMeta: '适用于期刊、图书及其他学术成果的作者、编辑、审稿人和读者。',
    navLabel: '标准',
    navOverview: '概览',
    standards: [
      { index: '01', title: '编辑标准', description: '编辑决定、评审方式、作者署名、利益披露及出版后公告。', href: links.editorial, action: '阅读编辑标准' },
      { index: '02', title: '出版伦理', description: '适用于全集团的框架，涵盖科研诚信、伦理审查、公正的编辑工作以及学术记录的更正。', href: links.ethics, action: '阅读出版伦理' },
      { index: '03', title: '开放获取政策', description: '有关开放学术成果的获取、版权、许可、费用以及负责任再利用的条款。', href: links.openAccess, action: '阅读开放获取政策' },
      { index: '04', title: "无障碍", description: '介绍我们如何为有不同需求的人设计公开信息与数字出版体验。', href: links.accessibility, action: '阅读无障碍声明' },
      { index: '05', title: '负责任的研究评价', description: '全景學術集團有限公司 的 DORA 承诺：负责任地使用指标，认可多种形式的学术贡献。', href: links.researchAssessment, action: '阅读 DORA 声明' },
    ],
    frameworkTitle: '四项承诺，贯穿所有出版物',
    frameworkBody: '这些承诺为期刊、图书及其他学术成果提供集团层面的共同框架，并与各出版物的具体要求及评审方式配合实施。',
    commitments: [
      { title: '编辑独立', body: '编辑决定以学术价值、相关性、证据以及出版物公布的收稿范围为依据。' },
      { title: '科研诚信', body: '我们要求准确报告、负责任地署名、适当披露，并坦诚回应质疑。' },
      { title: '透明度', body: '读者应能了解成果经过怎样的评审、得到哪些支持、作过哪些改动，以及由谁参与完成。' },
      { title: '学术记录维护', body: '我们维护正式出版版本，并通过适当的关联公告公开更正、更新、关注声明和撤稿信息。' },
    ],
    directoryTitle: '查找您需要的标准',
    directoryBody: '每项政策针对负责任出版的一个方面，合在一起，说明我们如何作出决定、回应质疑、扩大获取，并让已出版的成果长久可用。',
    workflowTitle: '从投稿到学术记录',
    workflowBody: '各项标准环环相扣。要求清晰，有助于作出稳妥的判断；维护公开，有助于读者了解已出版成果的状态。',
    workflow: [
      { title: '初审', body: '出版物确定收稿范围与标准，再考察每份投稿是否契合，以及质量与诚信情况。' },
      { title: "评审", body: '编辑遵循规定的评审方式，在需要时邀请外部审稿人，并遵守保密义务及公正评审原则。' },
      { title: '出版', body: '录用的成果在出版时附有清晰的元数据、贡献者信息、许可说明以及相关声明的链接。' },
      { title: '维护', body: '如有新信息需要更新或发布正式声明，我们会更正已出版的记录。' },
    ],
    contactTitle: '不知道该看哪项政策？',
    contactBody: '请先查看上方的相关标准。如不确定应向哪种期刊、哪个出版品牌或出版团队提问，我们可以协助转接。',
    contactAction: '联系集团',
  },
  'zh-hant': {
    title: '出版標準',
    metaDescription: 'Panorama Scholarly Group 的編輯、倫理、開放取用與無障礙標準，保障負責任的學術出版。',
    heroEyebrow: '出版標準', heroTitle: '可信的學術，始於清晰的標準',
    heroLede: '我們的標準指導全集團的編輯判斷、研究誠信、成果取用與學術記錄維護。',
    readEditorial: '閱讀編輯標準', exploreFramework: '了解標準框架', asideAria: '標準框架摘要', asideLabel: '共同框架',
    asideStatement: '獨立判斷，負責實踐，可靠的學術記錄。', asideMeta: '適用於期刊、圖書及其他學術成果的作者、編輯、審稿人和讀者。', navLabel: '標準', navOverview: '概覽',
    standards: [
      { index: '01', title: '編輯標準', description: '編輯決定、評審方式、作者署名、利益披露及出版後公告。', href: links.editorial, action: '閱讀編輯標準' },
      { index: '02', title: '出版倫理', description: '適用於全集團的框架，涵蓋研究誠信、倫理審查、公正的編輯工作以及學術記錄的更正。', href: links.ethics, action: '閱讀出版倫理' },
      { index: '03', title: '開放取用政策', description: '有關開放學術成果的取用、版權、授權、費用以及負責任再利用的條款。', href: links.openAccess, action: '閱讀開放取用政策' },
      { index: '04', title: '無障礙聲明', description: '介紹我們如何為有不同需求的人設計公開資訊與數碼出版體驗。', href: links.accessibility, action: '閱讀無障礙聲明' },
      { index: '05', title: '負責任的研究評估', description: '全景學術集團有限公司 的 DORA 承諾：負責任地使用指標，認可多種形式的學術貢獻。', href: links.researchAssessment, action: '閱讀 DORA 聲明' },
    ],
    frameworkTitle: '四項承諾，貫穿所有出版物', frameworkBody: '這些承諾為期刊、圖書及其他學術成果提供集團層面的共同框架，並與各出版物的具體要求及評審方式配合實施。',
    commitments: [
      { title: '編輯獨立', body: '編輯決定以學術價值、相關性、證據以及出版物公布的收稿範圍為依據。' },
      { title: '研究誠信', body: '我們要求準確報告、負責任地署名、適當披露，並坦誠回應質疑。' },
      { title: '透明度', body: '讀者應能了解成果經過怎樣的評審、得到哪些支持、作過哪些改動，以及由誰參與完成。' },
      { title: '學術記錄維護', body: '我們維護正式出版版本，並透過適當的關聯公告公開更正、更新、關注聲明和撤稿資訊。' },
    ],
    directoryTitle: '查找您需要的標準', directoryBody: '每項政策針對負責任出版的一個方面，合在一起，說明我們如何作出決定、回應質疑、擴大取用，並讓已出版的成果長久可用。',
    workflowTitle: '從投稿到學術記錄', workflowBody: '各項標準環環相扣。要求清晰，有助於作出穩妥的判斷；維護公開，有助於讀者了解已出版成果的狀態。',
    workflow: [
      { title: '初審', body: '出版物確定收稿範圍與標準，再考察每份投稿是否契合，以及質素與誠信情況。' },
      { title: '評審', body: '編輯遵循規定的評審方式，在需要時邀請外部審稿人，並遵守保密義務及公正評審原則。' },
      { title: '出版', body: '錄用的成果在出版時附有清晰的元資料、貢獻者資訊、授權說明以及相關聲明的連結。' },
      { title: '維護', body: '如有新資訊需要更新或發布正式聲明，我們會更正已出版的記錄。' },
    ],
    contactTitle: '不知道該看哪項政策？', contactBody: '請先查看上方的相關標準。如不確定應向哪種期刊、哪個出版品牌或出版團隊提問，我們可以協助轉接。', contactAction: '聯絡集團',
  },
  ja: {
    title: '出版基準', metaDescription: '責任ある学術出版のための、Panorama Scholarly Groupの編集、倫理、オープンアクセス、アクセシビリティの基準です。',
    heroEyebrow: '出版基準', heroTitle: '信頼できる学術は、明確な基準から', heroLede: '私たちの基準は、Panorama Scholarly Group全体の編集判断、研究公正、アクセス、学術記録の管理の指針です。',
    readEditorial: '編集基準を読む', exploreFramework: '枠組みを見る', asideAria: '出版基準の概要', asideLabel: '共通の枠組み', asideStatement: '独立した判断。責任ある実践。信頼できる学術記録。', asideMeta: '学術誌、書籍、その他の学術成果に関わる著者、編集者、査読者、読者のための基準です。', navLabel: '基準', navOverview: '概要',
    standards: [
      { index: '01', title: '編集基準', description: '編集上の決定、審査手続き、オーサーシップ、開示および出版後の告知に関する基準です。', href: links.editorial, action: '編集基準を読む' },
      { index: '02', title: '出版倫理', description: '研究公正、倫理審査、公正な編集、学術記録の訂正に関する、グループ共通の枠組みです。', href: links.ethics, action: '出版倫理を読む' },
      { index: '03', title: 'オープンアクセス方針', description: 'オープンな学術成果のアクセス、著作権、ライセンス、料金、責任ある再利用に関する条件です。', href: links.openAccess, action: 'オープンアクセス方針を読む' },
      { index: '04', title: 'アクセシビリティ', description: 'さまざまなニーズを持つ方に向けて、公開情報とデジタル出版をどのように設計しているかをご説明します。', href: links.accessibility, action: 'アクセシビリティ声明を読む' },
      { index: '05', title: '責任ある研究評価', description: 'DORAに組織として署名したPanorama Scholarly Group Limitedによる、研究指標の責任ある利用と多様な学術的貢献の尊重に関する取り組みです。', href: links.researchAssessment, action: 'DORA声明を読む' },
    ],
    frameworkTitle: 'すべての出版物を導く、4つの約束', frameworkBody: 'これらの原則は、個々の出版物の要件や審査手続きとともに、学術誌、書籍およびその他の学術成果に適用されるグループ共通の枠組みを構成します。',
    commitments: [
      { title: '編集の独立性', body: '編集上の決定は、学術的価値、関連性、根拠、出版物が公表している対象範囲に基づいて行います。' },
      { title: '研究公正', body: '正確な報告、責任あるオーサーシップ、適切な開示、懸念への誠実な対応を求めます。' },
      { title: '透明性', body: '成果がどのように評価され、支援され、変更され、誰が貢献したのかを、読者が理解できるようにします。' },
      { title: '記録の管理', body: '正式な出版版を維持し、適切な関連告知を通じて訂正、更新、懸念表明および撤回を明示します。' },
    ],
    directoryTitle: '必要な基準を探す', directoryBody: 'それぞれの方針は、責任ある出版の異なる側面を扱います。あわせてお読みいただくと、私たちがどのように決定を下し、懸念に対応し、アクセスを広げ、出版した成果を役立つものに保っているかが分かります。',
    workflowTitle: '投稿から学術記録へ', workflowBody: '基準は、つながった1つの流れとして機能します。求めることが明確であれば適切な判断がしやすくなり、管理の様子が見えれば、読者は出版物の現在の状態を理解できます。',
    workflow: [
      { title: '評価', body: '出版物の対象範囲と基準を定め、投稿ごとに適合性、質、公正性を検討します。' },
      { title: '審査', body: '編集者は公表された審査手続きに従い、必要に応じて外部査読者を選任し、守秘義務と公正な取り扱いを確保します。' },
      { title: '出版', body: '採択された成果は、明確なメタデータ、貢献者の情報、ライセンス、関連する声明へのリンクを添えて出版します。' },
      { title: '維持', body: '新しい情報により更新や正式な告知が必要になった場合は、出版された記録を訂正します。' },
    ],
    contactTitle: '該当する方針が見つかりませんか？', contactBody: 'まず上の関連する基準をご覧ください。どの学術誌、出版ブランド、出版チームに問い合わせればよいか分からない場合は、おつなぎします。', contactAction: 'お問い合わせ',
  },
  ko: {
    title: '출판 기준', metaDescription: '책임 있는 학술 출판을 위한 Panorama Scholarly Group의 편집, 윤리, 오픈 액세스, 접근성 기준입니다.',
    heroEyebrow: '출판 기준', heroTitle: '신뢰할 수 있는 학문은 분명한 기준에서 시작됩니다', heroLede: 'Panorama Scholarly Group 전체의 편집 판단, 연구 진실성, 접근성, 학술 기록 관리는 이 기준을 따릅니다.',
    readEditorial: '편집 기준 읽기', exploreFramework: '전체 기준 살펴보기', asideAria: '출판 기준 요약', asideLabel: '공통의 기준', asideStatement: '독립적인 판단, 책임 있는 실천, 신뢰할 수 있는 학술 기록.', asideMeta: '학술지, 도서 및 기타 학술 저술의 저자·편집자·심사자·독자를 위한 기준입니다.', navLabel: '기준', navOverview: '개요',
    standards: [
      { index: '01', title: '편집 기준', description: '편집 결정, 심사 절차, 저자 자격, 공개 사항 및 출판 후 공지에 관한 기준입니다.', href: links.editorial, action: '편집 기준 읽기' },
      { index: '02', title: '출판 윤리', description: '연구 진실성, 윤리 심의, 공정한 편집, 학술 기록의 정정에 관한 그룹 공통 기준입니다.', href: links.ethics, action: '출판 윤리 읽기' },
      { index: '03', title: '오픈 액세스 정책', description: '오픈 액세스 학술 저작물에 적용되는 이용, 저작권, 라이선스, 비용, 책임 있는 재사용 조건입니다.', href: links.openAccess, action: '오픈 액세스 정책 읽기' },
      { index: '04', title: '접근성', description: '서로 다른 필요를 지닌 모든 분을 위해 공개 정보와 디지털 출판 환경을 어떻게 설계하는지 설명합니다.', href: links.accessibility, action: '접근성 성명 읽기' },
      { index: '05', title: '책임 있는 연구 평가', description: 'DORA에 기관 자격으로 서명한 Panorama Scholarly Group Limited의 책임 있는 연구 지표 활용과 다양한 학술적 기여 인정에 관한 약속입니다.', href: links.researchAssessment, action: 'DORA 성명 읽기' },
    ],
    frameworkTitle: '모든 출판물이 따르는 네 가지 약속', frameworkBody: '이 원칙은 개별 출판물의 요건 및 심사 절차와 함께 학술지, 도서 및 기타 학술 저작물에 적용되는 그룹 공통의 체계를 구성합니다.',
    commitments: [
      { title: '편집 독립성', body: '편집 결정은 학술적 가치, 관련성, 근거, 그리고 출판물이 밝힌 범위에 따라 내립니다.' },
      { title: '연구 진실성', body: '정확한 보고, 책임 있는 저자 자격, 적절한 공개, 문제 제기에 대한 정직한 대응을 요구합니다.' },
      { title: '투명성', body: '독자는 저작물이 어떻게 평가되고, 지원받고, 수정되었으며, 어떤 기여자가 참여했는지 알 수 있어야 합니다.' },
      { title: '기록 관리', body: '공식 출판본을 유지하고 적절한 연결 공지를 통해 정정, 갱신, 우려 표명 및 철회를 명시합니다.' },
    ],
    directoryTitle: '필요한 기준 찾기', directoryBody: '각 정책은 책임 있는 출판의 서로 다른 부분을 다룹니다. 함께 읽으면 저희가 어떻게 결정하고, 문제 제기에 대응하며, 접근을 넓히고, 출판된 저작물의 쓸모를 지켜 가는지 알 수 있습니다.',
    workflowTitle: '투고에서 학술 기록까지', workflowBody: '기준은 하나로 이어진 과정입니다. 기대하는 바가 분명하면 올바른 결정을 내릴 수 있고, 관리 과정이 드러나면 독자가 저작물의 상태를 알 수 있습니다.',
    workflow: [
      { title: '평가', body: '출판물은 범위와 기준을 정하고, 각 투고 원고의 적합성과 질, 진실성을 검토합니다.' },
      { title: '심사', body: '편집자는 명시된 심사 절차에 따라 필요한 경우 외부 동료심사자를 위촉하고 비밀 유지 및 공정한 대우를 보장합니다.' },
      { title: '출판', body: '게재가 승인된 저작물에는 명확한 메타데이터, 기여자 정보, 라이선스, 관련 고지 링크를 갖춥니다.' },
      { title: '유지', body: '새로운 정보가 나와 업데이트나 공식 공지가 필요하면 출판 기록을 정정합니다.' },
    ],
    contactTitle: '필요한 정책을 찾기 어려우신가요?', contactBody: '먼저 위의 관련 기준을 확인해 보세요. 어느 학술지, 출판 브랜드, 출판팀에 문의해야 할지 모르시겠다면 알맞은 곳으로 안내해 드리겠습니다.', contactAction: '그룹에 문의하기',
  },
  de: {
    title: 'Standards', metaDescription: 'Die Standards der Panorama Scholarly Group zu Redaktion, Ethik, Open Access und Barrierefreiheit für verantwortungsvolles wissenschaftliches Publizieren.',
    heroEyebrow: 'Publikationsstandards', heroTitle: 'Vertrauenswürdige Wissenschaft beginnt mit klaren Standards', heroLede: 'Unsere Standards geben in der gesamten Panorama Scholarly Group den Rahmen vor für redaktionelle Entscheidungen, Forschungsintegrität, Zugang und die Pflege des wissenschaftlichen Publikationsbestands.',
    readEditorial: 'Redaktionsstandards lesen', exploreFramework: 'Alle Standards ansehen', asideAria: 'Übersicht über die Standards', asideLabel: 'Ein gemeinsamer Rahmen', asideStatement: 'Unabhängiges Urteil. Verantwortungsvolles Handeln. Verlässliche wissenschaftliche Publikationen.', asideMeta: 'Für Autoren, Herausgeber, Gutachter und Leser von Zeitschriften, Büchern und wissenschaftlichen Werken.', navLabel: 'Standards', navOverview: 'Überblick',
    standards: [
      { index: '01', title: 'Redaktionsstandards', description: 'Wie wir mit redaktionellen Entscheidungen, Peer Review, Autorschaft, Offenlegung und Korrekturen umgehen.', href: links.editorial, action: 'Redaktionsstandards lesen' },
      { index: '02', title: 'Publikationsethik', description: 'Ein gruppenweiter Rahmen für Forschungsintegrität, ethische Prüfung, faire redaktionelle Praxis und die Korrektur von Veröffentlichungen.', href: links.ethics, action: 'Publikationsethik lesen' },
      { index: '03', title: 'Open-Access-Richtlinie', description: 'Was für offen zugängliche wissenschaftliche Werke gilt: Zugang, Urheberrecht, Lizenzen, Gebühren und verantwortungsvolle Nachnutzung.', href: links.openAccess, action: 'Open-Access-Richtlinie lesen' },
      { index: '04', title: 'Barrierefreiheit', description: 'Wie wir öffentliche Informationen und digitale Publikationsangebote für Menschen mit unterschiedlichen Bedürfnissen gestalten.', href: links.accessibility, action: "Erklärung zur Barrierefreiheit lesen" },
      { index: '05', title: 'Verantwortungsvolle Forschungsbewertung', description: 'Die Verpflichtung von Panorama Scholarly Group Limited als institutionelle Unterzeichnerin von DORA zum verantwortungsvollen Umgang mit Kennzahlen und zur Anerkennung vielfältiger wissenschaftlicher Beiträge.', href: links.researchAssessment, action: 'DORA-Erklärung lesen' },
    ],
    frameworkTitle: 'Vier Grundsätze für jede Veröffentlichung', frameworkBody: 'Diese Grundsätze gelten für alle Zeitschriften, Bücher und wissenschaftlichen Werke. Sie bestimmen, wie wir vor der Veröffentlichung entscheiden und wie wir uns danach um eine Arbeit kümmern.',
    commitments: [
      { title: 'Redaktionelle Unabhängigkeit', body: 'Redaktionelle Entscheidungen beruhen auf wissenschaftlicher Qualität, Relevanz, Evidenz und dem veröffentlichten Profil der Publikation.' },
      { title: 'Forschungsintegrität', body: 'Wir erwarten korrekte Darstellung, verantwortungsvolle Autorschaft, angemessene Offenlegung und einen ehrlichen Umgang mit Bedenken.' },
      { title: 'Transparenz', body: 'Lesende sollten nachvollziehen können, wie eine Arbeit beurteilt, gefördert und geändert wurde und wer daran mitgewirkt hat.' },
      { title: 'Verantwortung auf Dauer', body: 'Wir bewahren die Version of Record und machen Korrekturen, Aktualisierungen, Hinweise auf Bedenken (Expressions of Concern) und Retraktionen sichtbar.' },
    ],
    directoryTitle: 'Finden Sie den passenden Standard', directoryBody: 'Jede Richtlinie behandelt einen eigenen Aspekt des verantwortungsvollen Publizierens. Zusammen beschreiben sie, wie wir entscheiden, auf Bedenken reagieren, den Zugang erweitern und dafür sorgen, dass Veröffentlichungen nützlich bleiben.',
    workflowTitle: 'Von der Einreichung bis nach der Veröffentlichung', workflowBody: 'Standards greifen ineinander. Klare Erwartungen helfen, gute Entscheidungen zu treffen. Und wenn die Betreuung nach der Veröffentlichung sichtbar ist, wissen Lesende, welchen Status eine Arbeit hat.',
    workflow: [
      { title: 'Beurteilen', body: 'Eine Publikation legt ihr Profil und ihre Kriterien fest und prüft dann Passung, Qualität und Integrität jeder Einreichung.' },
      { title: 'Begutachten', body: 'Soweit eine externe Begutachtung vorgesehen ist, wählt die Redaktion geeignete Gutachtende aus und wägt die Evidenz ab. Dabei achtet sie auf Vertraulichkeit und faire Behandlung.' },
      { title: 'Veröffentlichen', body: 'Angenommene Arbeiten werden mit klaren Metadaten, Angaben zu den Mitwirkenden, Lizenzangaben und Links zu relevanten Erklärungen versehen.' },
      { title: 'Pflegen', body: 'Veröffentlichungen werden korrigiert, wenn neue Informationen eine Aktualisierung oder eine förmliche Mitteilung erfordern.' },
    ],
    contactTitle: 'Sie suchen die passende Richtlinie?', contactBody: 'Schauen Sie zuerst in den passenden Standard oben. Wenn Sie nicht wissen, welche Zeitschrift, welches Imprint oder welches Verlagsteam zuständig ist, leiten wir Ihre Frage gern weiter.', contactAction: 'Gruppe kontaktieren',
  },
  fr: {
    title: 'Normes', metaDescription: 'Les normes de Panorama Scholarly Group en matière éditoriale, d’éthique, d’accès ouvert et d’accessibilité pour une édition scientifique responsable.',
    heroEyebrow: 'Normes de publication', heroTitle: 'La confiance dans la recherche commence par des normes claires', heroLede: 'Nos normes guident le jugement éditorial, l’intégrité de la recherche, l’accès et la gestion du corpus scientifique dans tout Panorama Scholarly Group.',
    readEditorial: 'Lire les normes éditoriales', exploreFramework: 'Découvrir le cadre', asideAria: 'Résumé des normes', asideLabel: 'Un cadre commun', asideStatement: 'Un jugement indépendant. Des pratiques responsables. Un corpus scientifique fiable.', asideMeta: 'Pour les auteurs, rédacteurs, évaluateurs et lecteurs de revues, de livres et de travaux scientifiques.', navLabel: 'Normes', navOverview: 'Aperçu',
    standards: [
      { index: '01', title: 'Normes éditoriales', description: 'Comment sont traitées les décisions éditoriales, l’évaluation par les pairs, la qualité d’auteur, les déclarations et les corrections.', href: links.editorial, action: 'Lire les normes éditoriales' },
      { index: '02', title: 'Éthique de la publication', description: 'Un cadre commun pour l’intégrité de la recherche, l’examen éthique, l’équité des pratiques éditoriales et la correction des publications.', href: links.ethics, action: 'Lire la politique d’éthique' },
      { index: '03', title: 'Politique d’accès ouvert', description: 'Les règles d’accès, de droit d’auteur, de licence, de frais et de réutilisation responsable applicables aux travaux en accès ouvert.', href: links.openAccess, action: 'Lire la politique d’accès ouvert' },
      { index: '04', title: 'Accessibilité', description: 'Comment nous concevons l’information publique et l’édition numérique pour des personnes aux besoins différents.', href: links.accessibility, action: 'Lire la déclaration d’accessibilité' },
      { index: '05', title: 'Évaluation responsable de la recherche', description: 'L’engagement de Panorama Scholarly Group Limited en tant que signataire institutionnel de DORA : un usage responsable des indicateurs et la reconnaissance de toutes les formes de contribution scientifique.', href: links.researchAssessment, action: 'Lire la déclaration DORA' },
    ],
    frameworkTitle: 'Quatre engagements pour chaque publication', frameworkBody: 'Ces engagements valent pour nos revues, nos livres et tous nos travaux scientifiques. Ils guident les décisions prises avant la publication et le soin apporté aux travaux une fois publiés.',
    commitments: [
      { title: 'Indépendance éditoriale', body: 'Les décisions éditoriales reposent sur la valeur scientifique, la pertinence, les données et le périmètre annoncé de la publication.' },
      { title: 'Intégrité de la recherche', body: 'Nous attendons des comptes rendus exacts, une conception responsable de la qualité d’auteur, des déclarations appropriées et des réponses honnêtes aux questions soulevées.' },
      { title: 'Transparence', body: 'Les lecteurs doivent pouvoir comprendre comment un travail a été évalué, soutenu et modifié, et qui y a contribué.' },
      { title: 'Suivi des publications', body: 'Nous conservons la version de référence et rendons visibles les corrections, les mises à jour, les expressions de préoccupation et les rétractations.' },
    ],
    directoryTitle: 'Trouvez la norme qu’il vous faut', directoryBody: 'Chaque politique traite un aspect précis de l’édition responsable. Ensemble, elles décrivent comment nous prenons nos décisions, donnons suite aux signalements, élargissons l’accès et veillons à ce que les travaux publiés restent utiles.',
    workflowTitle: 'De la soumission au suivi après publication', workflowBody: 'Les normes forment un tout. Des attentes claires aident à prendre de bonnes décisions ; un suivi visible permet aux lecteurs de connaître le statut des travaux publiés.',
    workflow: [
      { title: 'Examiner', body: 'Chaque publication définit son périmètre et ses critères, puis examine l’adéquation, la qualité et l’intégrité de chaque soumission.' },
      { title: 'Évaluer', body: 'Lorsqu’une évaluation externe est prévue, les équipes éditoriales désignent des évaluateurs compétents et examinent les éléments probants, dans le respect de la confidentialité et de l’équité.' },
      { title: 'Publier', body: 'Les travaux acceptés sont accompagnés de métadonnées claires, d’informations sur les contributeurs, de la licence et de liens vers les déclarations utiles.' },
      { title: 'Suivre', body: 'Une publication est corrigée lorsque de nouvelles informations exigent une mise à jour ou un avis officiel.' },
    ],
    contactTitle: 'Besoin d’aide pour trouver la bonne politique ?', contactBody: 'Commencez par la norme correspondante ci-dessus. Si vous ne savez pas à quelle revue, marque éditoriale ou équipe d’édition adresser votre question, nous vous orienterons.', contactAction: 'Contacter le groupe',
  },
  es: {
    title: 'Normas', metaDescription: 'Normas de Panorama Scholarly Group sobre edición, ética de la publicación, acceso abierto, accesibilidad, evaluación responsable de la investigación y asignación de DOI.',
    heroEyebrow: 'Normas de publicación', heroTitle: 'La confianza en la investigación empieza por unas normas claras', heroLede: 'Nuestras normas orientan el criterio editorial, la integridad de la investigación, el acceso y la preservación del registro académico en todo Panorama Scholarly Group.',
    readEditorial: 'Leer las normas editoriales', exploreFramework: 'Conocer el marco', asideAria: 'Resumen del marco de normas', asideLabel: 'Un marco común', asideStatement: 'Criterio independiente. Prácticas responsables. Publicaciones fiables.', asideMeta: 'Para autores, editores, revisores y lectores de revistas, libros y trabajos académicos.', navLabel: 'Normas', navOverview: 'Resumen',
    standards: [
      { index: '01', title: 'Normas editoriales', description: 'Decisiones editoriales, vías de evaluación, autoría, declaraciones y avisos posteriores a la publicación.', href: links.editorial, action: 'Leer las normas editoriales' },
      { index: '02', title: 'Ética de la publicación', description: 'Un marco común para la integridad de la investigación, la revisión ética, las prácticas editoriales justas y la corrección de lo publicado.', href: links.ethics, action: 'Leer la política de ética' },
      { index: '03', title: 'Política de acceso abierto', description: 'Condiciones de acceso, derechos de autor, licencias, cargos y reutilización responsable de los trabajos de acceso abierto.', href: links.openAccess, action: 'Leer la política de acceso abierto' },
      { index: '04', title: 'Accesibilidad', description: 'Cómo diseñamos la información pública y las publicaciones digitales para personas con necesidades distintas.', href: links.accessibility, action: 'Leer la declaración de accesibilidad' },
      { index: '05', title: 'Evaluación responsable de la investigación', description: 'El compromiso de Panorama Scholarly Group Limited con DORA: uso responsable de los indicadores y reconocimiento de contribuciones académicas de todo tipo.', href: links.researchAssessment, action: 'Leer la declaración DORA' },
    ],
    frameworkTitle: 'Cuatro compromisos guían cada publicación', frameworkBody: 'Estos compromisos constituyen un marco común para las revistas, los libros y otros trabajos académicos, junto con los requisitos y las vías de evaluación específicos de cada publicación.',
    commitments: [
      { title: 'Independencia editorial', body: 'Las decisiones editoriales se basan en el mérito académico, la pertinencia, los datos y el ámbito declarado de la publicación.' },
      { title: 'Integridad de la investigación', body: 'Esperamos una exposición exacta, una autoría responsable, las declaraciones que correspondan y una respuesta honesta cuando se plantea un problema.' },
      { title: 'Transparencia', body: 'Los lectores deben poder saber cómo se evaluó, se apoyó y se modificó un trabajo, y quién contribuyó a él.' },
      { title: 'Cuidado de lo publicado', body: 'Conservamos la versión de registro e identificamos las correcciones, actualizaciones, expresiones de preocupación y retractaciones mediante avisos vinculados a la publicación.' },
    ],
    directoryTitle: 'Encuentre la norma que necesita', directoryBody: 'Cada política trata un aspecto concreto de la edición responsable. Juntas explican cómo tomamos decisiones, atendemos los avisos, ampliamos el acceso y mantenemos la utilidad de lo publicado.',
    workflowTitle: 'Del envío al seguimiento tras la publicación', workflowBody: 'Las normas funcionan como un todo. Unas expectativas claras ayudan a decidir bien, y un seguimiento visible permite a los lectores conocer el estado de los trabajos publicados.',
    workflow: [
      { title: 'Examinar', body: 'Cada publicación define su ámbito y sus criterios, y después examina la adecuación, la calidad y la integridad de cada envío.' },
      { title: 'Evaluar', body: 'Los editores designan revisores adecuados y sopesan los argumentos, protegiendo la confidencialidad y la imparcialidad.' },
      { title: 'Publicar', body: 'Los trabajos aceptados se publican con metadatos claros, datos de los colaboradores, licencia y enlaces a las declaraciones pertinentes.' },
      { title: 'Cuidar', body: 'Un trabajo publicado se corrige cuando nueva información exige una actualización o un aviso formal.' },
    ],
    contactTitle: '¿Necesita ayuda para encontrar la política adecuada?', contactBody: 'Empiece por la norma correspondiente de esta página. Si no sabe a qué revista, sello o equipo editorial dirigir su consulta, le orientaremos.', contactAction: 'Contactar con el grupo',
  },
  ru: {
    title: 'Стандарты', metaDescription: 'Стандарты Panorama Scholarly Group: редакционная практика, публикационная этика, открытый доступ, доступность, ответственная оценка исследований и присвоение DOI.',
    heroEyebrow: 'Издательские стандарты', heroTitle: 'Доверие к исследованиям начинается с ясных стандартов', heroLede: 'Наши стандарты помогают принимать редакционные решения, соблюдать научную добросовестность, обеспечивать доступ и сохранность научных публикаций во всей Panorama Scholarly Group.',
    readEditorial: 'Редакционные стандарты', exploreFramework: 'Как это устроено', asideAria: 'Коротко о стандартах', asideLabel: 'Общие правила', asideStatement: 'Независимые суждения. Ответственная практика. Достоверная научная литература.', asideMeta: 'Для авторов, редакторов, рецензентов и читателей журналов, книг и научных работ.', navLabel: 'Стандарты', navOverview: 'Обзор',
    standards: [
      { index: '01', title: 'Редакционные стандарты', description: 'Редакционные решения, способы оценки рукописей, авторство, раскрытие информации и уведомления после публикации.', href: links.editorial, action: 'Читать редакционные стандарты' },
      { index: '02', title: 'Публикационная этика', description: 'Общие правила о научной добросовестности, этической экспертизе, справедливой редакционной работе и исправлении опубликованного.', href: links.ethics, action: 'Читать о публикационной этике' },
      { index: '03', title: 'Политика открытого доступа', description: 'Правила доступа, авторского права, лицензирования, сборов и ответственного использования работ в открытом доступе.', href: links.openAccess, action: 'Читать политику открытого доступа' },
      { index: '04', title: 'Доступность', description: 'Как мы создаём публичную информацию и цифровые публикации для людей с разными потребностями.', href: links.accessibility, action: 'Читать заявление о доступности' },
      { index: '05', title: 'Ответственная оценка исследований', description: 'Обязательство Panorama Scholarly Group Limited перед DORA: ответственно использовать показатели и признавать научный вклад во всём его многообразии.', href: links.researchAssessment, action: 'Читать заявление о DORA' },
    ],
    frameworkTitle: 'Четыре обязательства для каждой публикации', frameworkBody: 'Эти обязательства образуют общую основу для журналов, книг и других научных работ наряду с требованиями и способами оценки, установленными для отдельных изданий.',
    commitments: [
      { title: 'Редакционная независимость', body: 'Редакционные решения принимаются исходя из научной ценности, актуальности, данных и объявленной тематики издания.' },
      { title: 'Научная добросовестность', body: 'Мы ждём точного изложения, ответственного авторства, необходимых сведений об интересах и честного ответа на возникшие вопросы.' },
      { title: 'Прозрачность', body: 'Читатели должны понимать, как работу оценивали, поддерживали и изменяли и кто внёс в неё вклад.' },
      { title: 'Забота об опубликованном', body: 'Мы сохраняем официальную опубликованную версию и обозначаем исправления, обновления, выражения обеспокоенности и ретракции с помощью соответствующих уведомлений, связанных с публикацией.' },
    ],
    directoryTitle: 'Найдите нужный стандарт', directoryBody: 'Каждый документ посвящён отдельной стороне ответственного издательства. Вместе они объясняют, как мы принимаем решения, отвечаем на обращения, расширяем доступ и сохраняем пользу опубликованных работ.',
    workflowTitle: 'От подачи рукописи до жизни после публикации', workflowBody: 'Стандарты работают как единое целое. Ясные требования помогают принимать верные решения, а открытость после публикации позволяет читателям знать статус работы.',
    workflow: [
      { title: 'Проверка', body: 'Издание определяет свою тематику и критерии, а затем проверяет соответствие, качество и добросовестность каждой рукописи.' },
      { title: 'Рецензирование', body: 'Редакторы назначают подходящих рецензентов и взвешивают доводы, соблюдая конфиденциальность и справедливость.' },
      { title: 'Публикация', body: 'Принятая работа выходит с ясными метаданными, сведениями об участниках, лицензией и ссылками на необходимые заявления.' },
      { title: 'Сопровождение', body: 'Опубликованную работу исправляют, когда новые сведения требуют обновления или официального уведомления.' },
    ],
    contactTitle: 'Не нашли нужный документ?', contactBody: 'Начните с подходящего стандарта на этой странице. Если вы не знаете, какому журналу, импринту или издательской команде адресовать вопрос, мы подскажем.', contactAction: 'Связаться с группой',
  },
  ar: {
    title: 'المعايير', metaDescription: 'معايير Panorama Scholarly Group للممارسات التحريرية وأخلاقيات النشر والوصول المفتوح وإمكانية الوصول والتقييم المسؤول للبحوث وتخصيص معرّفات DOI.',
    heroEyebrow: 'معايير النشر', heroTitle: 'الثقة في البحث تبدأ بمعايير واضحة', heroLede: 'تسترشد Panorama Scholarly Group كلها بمعاييرنا في القرار التحريري ونزاهة البحث والإتاحة ورعاية السجل العلمي.',
    readEditorial: 'اقرأ المعايير التحريرية', exploreFramework: 'تعرّف إلى الإطار', asideAria: 'ملخص المعايير', asideLabel: 'إطار مشترك', asideStatement: 'قرار مستقل. وممارسة مسؤولة. وسجل علمي موثوق.', asideMeta: 'للمؤلفين والمحررين والمحكّمين والقراء في الدوريات والكتب والأعمال العلمية.', navLabel: 'المعايير', navOverview: 'نظرة عامة',
    standards: [
      { index: '01', title: 'المعايير التحريرية', description: 'القرارات التحريرية ومسارات التقييم والتأليف والإفصاح وإشعارات ما بعد النشر.', href: links.editorial, action: 'اقرأ المعايير التحريرية' },
      { index: '02', title: 'أخلاقيات النشر', description: 'إطار مشترك لنزاهة البحث والمراجعة الأخلاقية وعدالة العمل التحريري وتصحيح ما نُشر.', href: links.ethics, action: 'اقرأ سياسة أخلاقيات النشر' },
      { index: '03', title: 'سياسة الوصول المفتوح', description: 'شروط الإتاحة وحقوق المؤلف والتراخيص والرسوم وإعادة الاستخدام المسؤول للأعمال المفتوحة.', href: links.openAccess, action: 'اقرأ سياسة الوصول المفتوح' },
      { index: '04', title: 'إمكانية الوصول', description: 'كيف نصمم المعلومات العامة والمنشورات الرقمية لأشخاص تختلف احتياجاتهم.', href: links.accessibility, action: 'اقرأ بيان إمكانية الوصول' },
      { index: '05', title: 'التقييم المسؤول للبحوث', description: 'التزام Panorama Scholarly Group Limited بإعلان DORA: استخدام مسؤول للمؤشرات وتقدير للإسهامات العلمية على اختلاف أشكالها.', href: links.researchAssessment, action: 'اقرأ بيان DORA' },
    ],
    frameworkTitle: 'أربعة التزامات في كل ما ننشر', frameworkBody: 'تشكّل هذه الالتزامات إطارًا مشتركًا للمجموعة يشمل الدوريات والكتب وسائر الأعمال العلمية، إلى جانب المتطلبات ومسارات التقييم الخاصة بكل إصدار.',
    commitments: [
      { title: 'الاستقلال التحريري', body: 'تُبنى القرارات التحريرية على القيمة العلمية والأهمية والأدلة والنطاق المعلن للإصدار.' },
      { title: 'نزاهة البحث', body: 'ننتظر عرضًا دقيقًا، وتأليفًا مسؤولًا، وإفصاحًا مناسبًا، وردًا صادقًا على ما يُثار من ملاحظات.' },
      { title: 'الشفافية', body: 'ينبغي أن يعرف القراء كيف قُيّم العمل ومن دعمه وما طرأ عليه من تغيير ومن أسهم فيه.' },
      { title: 'رعاية ما نُشر', body: 'نحفظ النسخة الرسمية من المنشور ونبيّن التصحيحات والتحديثات وإشعارات التعبير عن القلق والسحب من خلال إشعارات مناسبة مرتبطة بالمنشور.' },
    ],
    directoryTitle: 'اعثر على المعيار الذي تحتاج إليه', directoryBody: 'تتناول كل سياسة جانبًا محددًا من النشر المسؤول. وتوضّح السياسات مجتمعةً كيف نتخذ القرارات، ونتجاوب مع البلاغات، ونوسّع الإتاحة، ونُبقي الأعمال المنشورة نافعة.',
    workflowTitle: 'من التقديم إلى ما بعد النشر', workflowBody: 'تعمل المعايير معًا. فالمتطلبات الواضحة تعين على قرارات سليمة، والمتابعة الظاهرة تتيح للقراء معرفة حالة الأعمال المنشورة.',
    workflow: [
      { title: 'الفحص', body: 'يحدد كل إصدار نطاقه ومعاييره، ثم يفحص ملاءمة كل بحث مقدَّم وجودته ونزاهته.' },
      { title: 'التقييم', body: 'يطبّق المحررون مسار التقييم المعلن، ويعيّنون محكّمين خارجيين عند الاقتضاء، ويصونون السرية والمعاملة العادلة.' },
      { title: 'النشر', body: 'يُنشر العمل المقبول ببيانات وصفية واضحة، مع معلومات عن المساهمين والترخيص وروابط الإفصاحات اللازمة.' },
      { title: 'الرعاية', body: 'يُصان السجل المنشور من خلال تصحيحات وتحديثات وإشعارات أخرى تُنشر بشفافية عند الاقتضاء.' },
    ],
    contactTitle: 'لم تجد السياسة التي تبحث عنها؟', contactBody: 'ابدأ بالمعيار المناسب أعلاه. وإذا لم تعرف أي دورية أو علامة نشر أو فريق نشر ينبغي أن يتلقى سؤالك، فسنرشدك.', contactAction: 'تواصل مع المجموعة',
  },
};

export function getStandardsCopy(locale = 'en'): StandardsPageCopy {
  const page = copy[locale as LocaleCode] ?? copy.en;
  const doi = getDoiPolicyCopy(locale);
  return {
    ...page,
    standards: [...page.standards, {
      index: '06', title: doi.title, description: doi.summary,
      href: '/standards/doi-policy/', action: doi.title,
    }],
  };
}
