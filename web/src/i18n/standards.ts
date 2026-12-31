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
    metaDescription: 'Panorama Scholarly Group’s standards on editorial practice, ethics, open access, and accessibility in responsible scholarly publishing.',
    heroEyebrow: 'Publishing standards',
    heroTitle: 'Trustworthy scholarship starts with clear standards',
    heroLede: 'Our standards cover editorial judgement, research integrity, access, and stewardship of the scholarly record. They apply across Panorama Scholarly Group.',
    readEditorial: 'Read the editorial standards',
    exploreFramework: 'See the framework',
    asideAria: 'Standards framework summary',
    asideLabel: 'A shared framework',
    asideStatement: 'Independent judgement. Responsible practice. A reliable scholarly record.',
    asideMeta: 'For authors, editors, reviewers, and readers across journals, books, and scholarly works.',
    navLabel: 'Standards',
    navOverview: 'Overview',
    standards: [
      { index: '01', title: 'Editorial Standards', description: 'How we handle editorial decisions, peer review, authorship, disclosure, and corrections.', href: links.editorial, action: 'Read the editorial standards' },
      { index: '02', title: 'Publication Ethics', description: 'A framework for the whole group, covering research integrity, ethical review, fair editorial practice, and correction of the scholarly record.', href: links.ethics, action: 'Read the ethics policy' },
      { index: '03', title: 'Open Access Policy', description: 'The terms on access, copyright, licensing, fees, and responsible reuse that govern open scholarly works.', href: links.openAccess, action: 'Read the open-access policy' },
      { index: '04', title: 'Accessibility', description: 'How we design public information and digital publishing for people with different needs.', href: links.accessibility, action: 'Read the accessibility statement' },
      { index: '05', title: 'Responsible Research Assessment', description: 'Panorama Scholarly Group Ltd’s commitment, as a DORA signatory, to responsible metrics and to recognising scholarly contributions of every kind.', href: links.researchAssessment, action: 'Read the DORA statement' },
    ],
    frameworkTitle: 'Four commitments behind every publication',
    frameworkBody: 'These commitments apply across our journals, books, and scholarly works. They shape decisions before publication and the care a work receives once it is on the public record.',
    commitments: [
      { title: 'Editorial independence', body: 'Editorial decisions are based on scholarly merit, relevance, evidence, and the stated scope of the publication.' },
      { title: 'Research integrity', body: 'We expect accurate reporting, responsible authorship, appropriate disclosure, and honest engagement with concerns.' },
      { title: 'Transparency', body: 'Readers should be able to see how a work was assessed and supported, who contributed to it, and what has changed since.' },
      { title: 'Stewardship', body: 'We preserve the version of record and make corrections, updates, expressions of concern, and retractions visible.' },
    ],
    directoryTitle: 'Find the standard you need',
    directoryBody: 'Each policy covers one part of responsible publishing. Together they set out how we make decisions, respond to concerns, widen access, and keep published work useful.',
    workflowTitle: 'From submission to the scholarly record',
    workflowBody: 'Our standards apply from submission onwards. Clear expectations help people to make sound decisions, and open record-keeping shows readers where a published work stands.',
    workflow: [
      { title: 'Assess', body: 'A publication sets its scope and criteria, then considers each submission for fit, quality, and integrity.' },
      { title: 'Review', body: 'Editors appoint suitable reviewers and weigh the evidence, while protecting confidentiality and fair treatment.' },
      { title: 'Publish', body: 'Accepted work is prepared with clear metadata, contributor details, licensing, and links to relevant statements.' },
      { title: 'Maintain', body: 'The published record is corrected when new information calls for an update or a formal notice.' },
    ],
    contactTitle: 'Not sure which policy you need?',
    contactBody: 'Start with the relevant standard above. If you do not know which journal, imprint, or publishing team to contact, write to us and we can point you to the right one.',
    contactAction: 'Contact the group',
  },
  'zh-hans': {
    title: '出版标准',
    metaDescription: 'Panorama Scholarly Group 在编辑工作、伦理、开放获取与无障碍方面的标准，适用于负责任的学术出版。',
    heroEyebrow: '出版标准',
    heroTitle: '可信的学术，始于清晰的标准',
    heroLede: '我们的标准涵盖编辑判断、科研诚信、成果获取与学术记录维护，适用于 Panorama Scholarly Group 全集团。',
    readEditorial: '阅读编辑标准',
    exploreFramework: '查看标准框架',
    asideAria: '标准框架摘要',
    asideLabel: '共同框架',
    asideStatement: '独立判断，负责实践，可靠的学术记录。',
    asideMeta: '适用于期刊、图书及其他学术成果的作者、编辑、审稿人和读者。',
    navLabel: '标准',
    navOverview: '概览',
    standards: [
      { index: '01', title: '编辑标准', description: '我们如何处理编辑决定、同行评议、作者署名、利益披露与更正。', href: links.editorial, action: '阅读编辑标准' },
      { index: '02', title: '出版伦理', description: '适用于全集团的框架，涵盖科研诚信、伦理审查、公正的编辑工作以及学术记录的更正。', href: links.ethics, action: '阅读伦理政策' },
      { index: '03', title: '开放获取政策', description: '有关开放学术成果的获取、版权、许可、费用以及负责任再利用的条款。', href: links.openAccess, action: '阅读开放获取政策' },
      { index: '04', title: "无障碍", description: '介绍我们如何为有不同需求的人设计公开信息与数字出版体验。', href: links.accessibility, action: '阅读无障碍声明' },
      { index: '05', title: '负责任的研究评价', description: 'Panorama Scholarly Group Ltd 作为 DORA 签署方的承诺：负责任地使用指标，认可各种形式的学术贡献。', href: links.researchAssessment, action: '阅读 DORA 声明' },
    ],
    frameworkTitle: '每一份出版物背后的四项承诺',
    frameworkBody: '这些承诺适用于我们的期刊、图书及其他学术成果，既影响出版前的决定，也指导成果公开后的维护。',
    commitments: [
      { title: '编辑独立', body: '编辑决定以学术价值、相关性、证据以及出版物公布的收稿范围为依据。' },
      { title: '科研诚信', body: '我们要求准确报告、负责任地署名、适当披露，并坦诚回应质疑。' },
      { title: '透明度', body: '读者应能了解一项成果经过怎样的评审、得到哪些支持、由谁参与完成，以及此后作过哪些改动。' },
      { title: '妥善维护', body: '我们保存正式出版版本，并公开更正、更新、关注声明和撤稿信息。' },
    ],
    directoryTitle: '查找您需要的标准',
    directoryBody: '每项政策针对负责任出版的一个方面，合在一起，说明我们如何作出决定、回应质疑、扩大获取，并让已出版的成果长久可用。',
    workflowTitle: '从投稿到学术记录',
    workflowBody: '我们的标准自投稿起即适用。要求清晰，有助于作出稳妥的判断；记录公开，读者便能看到已出版成果的现状。',
    workflow: [
      { title: '初审', body: '出版物确定收稿范围与标准，再考察每份投稿是否契合，以及质量与诚信情况。' },
      { title: "评审", body: '编辑邀请合适的审稿人，权衡各方依据，同时保守秘密、公平对待。' },
      { title: '出版', body: '录用的成果在出版时附有清晰的元数据、贡献者信息、许可说明以及相关声明的链接。' },
      { title: '维护', body: '如有新信息需要更新或发布正式声明，我们会更正已出版的记录。' },
    ],
    contactTitle: '不确定需要哪项政策？',
    contactBody: '请先查看上方的相关标准。如不知道应联系哪种期刊、哪个出版品牌或出版团队，请写信给我们，我们可以为您指明。',
    contactAction: '联系集团',
  },
  'zh-hant': {
    title: '出版標準',
    metaDescription: 'Panorama Scholarly Group 在編輯工作、倫理、開放取用與無障礙方面的標準，適用於負責任的學術出版。',
    heroEyebrow: '出版標準', heroTitle: '可信的學術，始於清晰的標準',
    heroLede: '我們的標準涵蓋編輯判斷、研究誠信、成果取用與學術記錄維護，適用於 Panorama Scholarly Group 全集團。',
    readEditorial: '閱讀編輯標準', exploreFramework: '查看標準框架', asideAria: '標準框架摘要', asideLabel: '共同框架',
    asideStatement: '獨立判斷，負責實踐，可靠的學術記錄。', asideMeta: '適用於期刊、圖書及其他學術成果的作者、編輯、審稿人和讀者。', navLabel: '標準', navOverview: '概覽',
    standards: [
      { index: '01', title: '編輯標準', description: '我們如何處理編輯決定、同行評審、作者署名、利益披露與更正。', href: links.editorial, action: '閱讀編輯標準' },
      { index: '02', title: '出版倫理', description: '適用於全集團的框架，涵蓋研究誠信、倫理審查、公正的編輯工作以及學術記錄的更正。', href: links.ethics, action: '閱讀倫理政策' },
      { index: '03', title: '開放取用政策', description: '有關開放學術成果的取用、版權、授權、費用以及負責任再利用的條款。', href: links.openAccess, action: '閱讀開放取用政策' },
      { index: '04', title: '無障礙聲明', description: '介紹我們如何為有不同需求的人設計公開資訊與數碼出版體驗。', href: links.accessibility, action: '閱讀無障礙聲明' },
      { index: '05', title: '負責任的研究評估', description: 'Panorama Scholarly Group Ltd 作為 DORA 簽署方的承諾：負責任地使用指標，認可各種形式的學術貢獻。', href: links.researchAssessment, action: '閱讀 DORA 聲明' },
    ],
    frameworkTitle: '每一份出版物背後的四項承諾', frameworkBody: '這些承諾適用於我們的期刊、圖書及其他學術成果，既影響出版前的決定，也指導成果公開後的維護。',
    commitments: [
      { title: '編輯獨立', body: '編輯決定以學術價值、相關性、證據以及出版物公布的收稿範圍為依據。' },
      { title: '研究誠信', body: '我們要求準確報告、負責任地署名、適當披露，並坦誠回應質疑。' },
      { title: '透明度', body: '讀者應能了解一項成果經過怎樣的評審、得到哪些支持、由誰參與完成，以及此後作過哪些改動。' },
      { title: '妥善維護', body: '我們保存正式出版版本，並公開更正、更新、關注聲明和撤稿資訊。' },
    ],
    directoryTitle: '查找您需要的標準', directoryBody: '每項政策針對負責任出版的一個方面，合在一起，說明我們如何作出決定、回應質疑、擴大取用，並讓已出版的成果長久可用。',
    workflowTitle: '從投稿到學術記錄', workflowBody: '我們的標準自投稿起即適用。要求清晰，有助於作出穩妥的判斷；記錄公開，讀者便能看到已出版成果的現狀。',
    workflow: [
      { title: '初審', body: '出版物確定收稿範圍與標準，再考察每份投稿是否契合，以及質素與誠信情況。' },
      { title: '評審', body: '編輯邀請合適的審稿人，權衡各方依據，同時保守秘密、公平對待。' },
      { title: '出版', body: '錄用的成果在出版時附有清晰的元資料、貢獻者資訊、授權說明以及相關聲明的連結。' },
      { title: '維護', body: '如有新資訊需要更新或發布正式聲明，我們會更正已出版的記錄。' },
    ],
    contactTitle: '不確定需要哪項政策？', contactBody: '請先查看上方的相關標準。如不知道應聯絡哪種期刊、哪個出版品牌或出版團隊，請寫信給我們，我們可以為您指明。', contactAction: '聯絡集團',
  },
  ja: {
    title: '出版基準', metaDescription: '責任ある学術出版のための、Panorama Scholarly Groupの編集、倫理、オープンアクセス、アクセシビリティの基準です。',
    heroEyebrow: '出版基準', heroTitle: '信頼できる学術は、明確な基準から', heroLede: '私たちの基準は、編集判断、研究公正、アクセス、学術記録の管理を対象とし、Panorama Scholarly Group全体に適用されます。',
    readEditorial: '編集基準を読む', exploreFramework: '枠組みを見る', asideAria: '出版基準の概要', asideLabel: '共通の枠組み', asideStatement: '独立した判断。責任ある実践。信頼できる学術記録。', asideMeta: '学術誌、書籍、その他の学術成果に関わる著者、編集者、査読者、読者のための基準です。', navLabel: '基準', navOverview: '概要',
    standards: [
      { index: '01', title: '編集基準', description: '編集上の決定、査読、オーサーシップ、開示、訂正を、私たちがどのように取り扱うかを定めています。', href: links.editorial, action: '編集基準を読む' },
      { index: '02', title: '出版倫理', description: '研究公正、倫理審査、公正な編集、学術記録の訂正に関する、グループ共通の枠組みです。', href: links.ethics, action: '倫理方針を読む' },
      { index: '03', title: 'オープンアクセス方針', description: 'オープンな学術成果のアクセス、著作権、ライセンス、料金、責任ある再利用に関する条件です。', href: links.openAccess, action: 'オープンアクセス方針を読む' },
      { index: '04', title: 'アクセシビリティ', description: 'さまざまなニーズを持つ方に向けて、公開情報とデジタル出版をどのように設計しているかをご説明します。', href: links.accessibility, action: 'アクセシビリティ声明を読む' },
      { index: '05', title: '責任ある研究評価', description: 'DORAの署名機関であるPanorama Scholarly Group Ltdが、責任ある指標の利用と、あらゆる形の学術的貢献の尊重を約束するものです。', href: links.researchAssessment, action: 'DORA声明を読む' },
    ],
    frameworkTitle: 'すべての出版物を支える、4つの約束', frameworkBody: 'これらの約束は、学術誌、書籍、その他の学術成果のすべてに適用します。出版前の決定だけでなく、成果が公開された後の管理にも反映されます。',
    commitments: [
      { title: '編集の独立性', body: '編集上の決定は、学術的価値、関連性、根拠、出版物が公表している対象範囲に基づいて行います。' },
      { title: '研究公正', body: '正確な報告、責任あるオーサーシップ、適切な開示、懸念への誠実な対応を求めます。' },
      { title: '透明性', body: '成果がどのように評価され、支援されたか、誰が貢献したか、その後何が変わったかを、読者が確かめられるようにするべきです。' },
      { title: '記録の管理', body: '最終出版版を保存し、訂正、更新、懸念表明、撤回を見える形で示します。' },
    ],
    directoryTitle: '必要な基準を探す', directoryBody: 'それぞれの方針は、責任ある出版の異なる側面を扱います。あわせてお読みいただくと、私たちがどのように決定を下し、懸念に対応し、アクセスを広げ、出版した成果を役立つものに保っているかが分かります。',
    workflowTitle: '投稿から学術記録へ', workflowBody: '基準は投稿の時点から適用されます。求めることが明確であれば適切な判断がしやすくなり、記録が公開されていれば、読者は出版物の現在の状態を理解できます。',
    workflow: [
      { title: '評価', body: '出版物の対象範囲と基準を定め、投稿ごとに適合性、質、公正性を検討します。' },
      { title: '査読', body: '編集者が適切な査読者を選び、守秘と公正な取り扱いに配慮しながら根拠を検討します。' },
      { title: '出版', body: '採択された成果は、明確なメタデータ、貢献者の情報、ライセンス、関連する声明へのリンクを添えて出版します。' },
      { title: '維持', body: '新しい情報により更新や正式な告知が必要になった場合は、出版された記録を訂正します。' },
    ],
    contactTitle: 'どの方針を見ればよいか分からないときは', contactBody: 'まず上の関連する基準をご覧ください。どの学術誌、出版ブランド、出版チームに問い合わせればよいか分からない場合は、私たちにご連絡ください。適切な窓口をご案内できます。', contactAction: 'お問い合わせ',
  },
  ko: {
    title: '출판 기준', metaDescription: '책임 있는 학술 출판을 위한 Panorama Scholarly Group의 편집, 윤리, 오픈 액세스, 접근성 기준입니다.',
    heroEyebrow: '출판 기준', heroTitle: '신뢰할 수 있는 학문은 분명한 기준에서 시작됩니다', heroLede: '저희 기준은 편집 판단, 연구 진실성, 접근성, 학술 기록 관리를 다루며, Panorama Scholarly Group 전체에 적용됩니다.',
    readEditorial: '편집 기준 읽기', exploreFramework: '전체 기준 보기', asideAria: '출판 기준 요약', asideLabel: '공통의 기준', asideStatement: '독립적인 판단, 책임 있는 실천, 신뢰할 수 있는 학술 기록.', asideMeta: '학술지, 도서 및 기타 학술 저술의 저자·편집자·심사자·독자를 위한 기준입니다.', navLabel: '기준', navOverview: '개요',
    standards: [
      { index: '01', title: '편집 기준', description: '편집 결정, 동료 심사, 저자 자격, 공개, 정정을 어떻게 처리하는지 설명합니다.', href: links.editorial, action: '편집 기준 읽기' },
      { index: '02', title: '출판 윤리', description: '연구 진실성, 윤리 심의, 공정한 편집, 학술 기록의 정정에 관한 그룹 공통 기준입니다.', href: links.ethics, action: '윤리 정책 읽기' },
      { index: '03', title: '오픈 액세스 정책', description: '오픈 액세스 학술 저작물에 적용되는 이용, 저작권, 라이선스, 비용, 책임 있는 재사용 조건입니다.', href: links.openAccess, action: '오픈 액세스 정책 읽기' },
      { index: '04', title: '접근성', description: '서로 다른 필요를 지닌 모든 분을 위해 공개 정보와 디지털 출판 환경을 어떻게 설계하는지 설명합니다.', href: links.accessibility, action: '접근성 성명 읽기' },
      { index: '05', title: '책임 있는 연구 평가', description: 'DORA 서명 기관인 Panorama Scholarly Group Ltd가 지표를 책임 있게 사용하고 모든 형태의 학술적 기여를 인정하겠다고 한 약속입니다.', href: links.researchAssessment, action: 'DORA 성명 읽기' },
    ],
    frameworkTitle: '모든 출판물의 바탕이 되는 네 가지 약속', frameworkBody: '이 약속은 학술지, 도서, 학술 저작물 전체에 적용됩니다. 출판 전의 판단은 물론, 저작물이 공개된 뒤의 관리에도 그대로 적용됩니다.',
    commitments: [
      { title: '편집 독립성', body: '편집 결정은 학술적 가치, 관련성, 근거, 그리고 출판물이 밝힌 범위에 따라 내립니다.' },
      { title: '연구 진실성', body: '정확한 보고, 책임 있는 저자 자격, 적절한 공개, 문제 제기에 대한 정직한 대응을 요구합니다.' },
      { title: '투명성', body: '독자는 저작물이 어떻게 평가되고 지원받았는지, 누가 기여했는지, 그 뒤 무엇이 바뀌었는지 알 수 있어야 합니다.' },
      { title: '기록 관리', body: '최종 출판본을 보존하고 정정, 업데이트, 우려 표명, 철회를 누구나 볼 수 있게 표시합니다.' },
    ],
    directoryTitle: '필요한 기준 찾기', directoryBody: '각 정책은 책임 있는 출판의 서로 다른 부분을 다룹니다. 함께 읽으면 저희가 어떻게 결정하고, 문제 제기에 대응하며, 접근을 넓히고, 출판된 저작물의 쓸모를 지켜 가는지 알 수 있습니다.',
    workflowTitle: '투고에서 학술 기록까지', workflowBody: '저희 기준은 투고 단계부터 적용됩니다. 기대하는 바가 분명하면 올바른 결정을 내릴 수 있고, 기록이 공개되면 독자가 저작물의 상태를 알 수 있습니다.',
    workflow: [
      { title: '평가', body: '출판물은 범위와 기준을 정하고, 각 투고 원고의 적합성과 질, 진실성을 검토합니다.' },
      { title: '심사', body: '편집자는 적절한 심사자를 위촉하고, 비밀 유지와 공정한 대우를 지키면서 근거를 검토합니다.' },
      { title: '출판', body: '게재가 승인된 저작물에는 명확한 메타데이터, 기여자 정보, 라이선스, 관련 고지 링크를 갖춥니다.' },
      { title: '유지', body: '새로운 정보가 나와 업데이트나 공식 공지가 필요하면 출판 기록을 정정합니다.' },
    ],
    contactTitle: '어떤 정책을 봐야 할지 모르시겠나요?', contactBody: '먼저 위의 관련 기준을 확인해 보세요. 어느 학술지, 출판 브랜드, 출판팀에 문의해야 할지 모르시겠다면 저희에게 메일을 보내 주세요. 알맞은 곳을 알려 드릴 수 있습니다.', contactAction: '그룹에 문의하기',
  },
  de: {
    title: 'Standards', metaDescription: 'Die Standards der Panorama Scholarly Group zu Redaktion, Ethik, Open Access und Barrierefreiheit für verantwortungsvolles wissenschaftliches Publizieren.',
    heroEyebrow: 'Publikationsstandards', heroTitle: 'Vertrauenswürdige Wissenschaft beginnt mit klaren Standards', heroLede: 'Unsere Standards betreffen redaktionelle Entscheidungen, Forschungsintegrität, Zugang und die Pflege des wissenschaftlichen Publikationsbestands. Sie gelten in der gesamten Panorama Scholarly Group.',
    readEditorial: 'Redaktionsstandards lesen', exploreFramework: 'Alle Standards ansehen', asideAria: 'Übersicht über die Standards', asideLabel: 'Ein gemeinsamer Rahmen', asideStatement: 'Unabhängiges Urteil. Verantwortungsvolles Handeln. Verlässliche wissenschaftliche Publikationen.', asideMeta: 'Für Autoren, Herausgeber, Gutachter und Leser von Zeitschriften, Büchern und wissenschaftlichen Werken.', navLabel: 'Standards', navOverview: 'Überblick',
    standards: [
      { index: '01', title: 'Redaktionsstandards', description: 'Wie wir mit redaktionellen Entscheidungen, Peer Review, Autorschaft, Offenlegung und Korrekturen umgehen.', href: links.editorial, action: 'Redaktionsstandards lesen' },
      { index: '02', title: 'Publikationsethik', description: 'Ein gruppenweiter Rahmen für Forschungsintegrität, ethische Prüfung, faire redaktionelle Praxis und die Korrektur von Veröffentlichungen.', href: links.ethics, action: 'Ethikrichtlinie lesen' },
      { index: '03', title: 'Open-Access-Richtlinie', description: 'Was für offen zugängliche wissenschaftliche Werke gilt: Zugang, Urheberrecht, Lizenzen, Gebühren und verantwortungsvolle Nachnutzung.', href: links.openAccess, action: 'Open-Access-Richtlinie lesen' },
      { index: '04', title: 'Barrierefreiheit', description: 'Wie wir öffentliche Informationen und digitale Publikationsangebote für Menschen mit unterschiedlichen Bedürfnissen gestalten.', href: links.accessibility, action: "Erklärung zur Barrierefreiheit lesen" },
      { index: '05', title: 'Verantwortungsvolle Forschungsbewertung', description: 'Als Unterzeichnerin von DORA bekennt sich die Panorama Scholarly Group Ltd zum verantwortungsvollen Umgang mit Kennzahlen und zur Anerkennung wissenschaftlicher Beiträge jeder Art.', href: links.researchAssessment, action: 'DORA-Erklärung lesen' },
    ],
    frameworkTitle: 'Vier Grundsätze hinter jeder Veröffentlichung', frameworkBody: 'Diese Grundsätze gelten für alle Zeitschriften, Bücher und wissenschaftlichen Werke. Sie bestimmen, wie wir vor der Veröffentlichung entscheiden und wie wir uns danach um eine Arbeit kümmern.',
    commitments: [
      { title: 'Redaktionelle Unabhängigkeit', body: 'Redaktionelle Entscheidungen beruhen auf wissenschaftlicher Qualität, Relevanz, Evidenz und dem veröffentlichten Profil der Publikation.' },
      { title: 'Forschungsintegrität', body: 'Wir erwarten korrekte Darstellung, verantwortungsvolle Autorschaft, angemessene Offenlegung und einen ehrlichen Umgang mit Bedenken.' },
      { title: 'Transparenz', body: 'Lesende sollten nachvollziehen können, wie eine Arbeit beurteilt und gefördert wurde, wer daran mitgewirkt hat und was sich seither geändert hat.' },
      { title: 'Verantwortung auf Dauer', body: 'Wir bewahren die Version of Record und machen Korrekturen, Aktualisierungen, Expressions of Concern und Retraktionn sichtbar.' },
    ],
    directoryTitle: 'Finden Sie den passenden Standard', directoryBody: 'Jede Richtlinie behandelt einen eigenen Aspekt des verantwortungsvollen Publizierens. Zusammen beschreiben sie, wie wir entscheiden, auf Bedenken reagieren, den Zugang erweitern und dafür sorgen, dass Veröffentlichungen nützlich bleiben.',
    workflowTitle: 'Von der Einreichung bis nach der Veröffentlichung', workflowBody: 'Unsere Standards gelten ab der Einreichung. Klare Erwartungen helfen, gute Entscheidungen zu treffen. Und eine offene Dokumentation zeigt Lesenden, welchen Status eine Arbeit hat.',
    workflow: [
      { title: 'Beurteilen', body: 'Eine Publikation legt ihr Profil und ihre Kriterien fest und prüft dann Passung, Qualität und Integrität jeder Einreichung.' },
      { title: 'Begutachten', body: 'Die Redaktion wählt geeignete Gutachtende aus und wägt die Evidenz ab. Dabei achtet sie auf Vertraulichkeit und faire Behandlung.' },
      { title: 'Veröffentlichen', body: 'Angenommene Arbeiten werden mit klaren Metadaten, Angaben zu den Mitwirkenden, Lizenzangaben und Links zu relevanten Erklärungen versehen.' },
      { title: 'Pflegen', body: 'Veröffentlichungen werden korrigiert, wenn neue Informationen eine Aktualisierung oder eine förmliche Mitteilung erfordern.' },
    ],
    contactTitle: 'Sie wissen nicht, welche Richtlinie Sie brauchen?', contactBody: 'Schauen Sie zuerst in den passenden Standard oben. Wenn Sie nicht wissen, welche Zeitschrift, welches Imprint oder welches Verlagsteam zuständig ist, schreiben Sie uns. Wir können Ihnen die richtige Stelle nennen.', contactAction: 'Gruppe kontaktieren',
  },
  fr: {
    title: 'Normes', metaDescription: 'Les normes de Panorama Scholarly Group en matière éditoriale, d’éthique, d’accès ouvert et d’accessibilité pour une édition scientifique responsable.',
    heroEyebrow: 'Normes de publication', heroTitle: 'La confiance dans la recherche commence par des normes claires', heroLede: 'Nos normes portent sur le jugement éditorial, l’intégrité de la recherche, l’accès et la gestion du corpus scientifique. Elles s’appliquent dans tout Panorama Scholarly Group.',
    readEditorial: 'Lire les normes éditoriales', exploreFramework: 'Voir le cadre', asideAria: 'Résumé des normes', asideLabel: 'Un cadre commun', asideStatement: 'Un jugement indépendant. Des pratiques responsables. Un corpus scientifique fiable.', asideMeta: 'Pour les auteurs, rédacteurs, évaluateurs et lecteurs de revues, de livres et de travaux scientifiques.', navLabel: 'Normes', navOverview: 'Aperçu',
    standards: [
      { index: '01', title: 'Normes éditoriales', description: 'Comment nous traitons les décisions éditoriales, l’évaluation par les pairs, la qualité d’auteur, les déclarations et les corrections.', href: links.editorial, action: 'Lire les normes éditoriales' },
      { index: '02', title: 'Éthique de la publication', description: 'Un cadre commun pour l’intégrité de la recherche, l’examen éthique, l’équité des pratiques éditoriales et la correction des publications.', href: links.ethics, action: 'Lire la politique d’éthique' },
      { index: '03', title: 'Politique d’accès ouvert', description: 'Les règles d’accès, de droit d’auteur, de licence, de frais et de réutilisation responsable applicables aux travaux en accès ouvert.', href: links.openAccess, action: 'Lire la politique d’accès ouvert' },
      { index: '04', title: 'Accessibilité', description: 'Comment nous concevons l’information publique et l’édition numérique pour des personnes aux besoins différents.', href: links.accessibility, action: 'Lire la déclaration d’accessibilité' },
      { index: '05', title: 'Évaluation responsable de la recherche', description: 'L’engagement de Panorama Scholarly Group Ltd, signataire de DORA : un usage responsable des indicateurs et la reconnaissance de toutes les formes de contribution scientifique.', href: links.researchAssessment, action: 'Lire la déclaration DORA' },
    ],
    frameworkTitle: 'Quatre engagements derrière chaque publication', frameworkBody: 'Ces engagements valent pour nos revues, nos livres et tous nos travaux scientifiques. Ils guident les décisions prises avant la publication et le soin apporté aux travaux une fois publiés.',
    commitments: [
      { title: 'Indépendance éditoriale', body: 'Les décisions éditoriales reposent sur la valeur scientifique, la pertinence, les données et le périmètre annoncé de la publication.' },
      { title: 'Intégrité de la recherche', body: 'Nous attendons des comptes rendus exacts, une conception responsable de la qualité d’auteur, des déclarations appropriées et des réponses honnêtes aux questions soulevées.' },
      { title: 'Transparence', body: 'Les lecteurs devraient pouvoir savoir comment un travail a été évalué et soutenu, qui y a contribué et ce qui a changé depuis.' },
      { title: 'Suivi des publications', body: 'Nous conservons la version de référence et rendons visibles les corrections, les mises à jour, les expressions de préoccupation et les rétractations.' },
    ],
    directoryTitle: 'Trouvez la norme qu’il vous faut', directoryBody: 'Chaque politique traite un aspect précis de l’édition responsable. Ensemble, elles décrivent comment nous prenons nos décisions, donnons suite aux signalements, élargissons l’accès et veillons à ce que les travaux publiés restent utiles.',
    workflowTitle: 'De la soumission au suivi après publication', workflowBody: 'Nos normes s’appliquent dès la soumission. Des attentes claires aident à prendre de bonnes décisions ; un suivi transparent permet aux lecteurs de connaître le statut des travaux publiés.',
    workflow: [
      { title: 'Examiner', body: 'Chaque publication définit son périmètre et ses critères, puis examine l’adéquation, la qualité et l’intégrité de chaque soumission.' },
      { title: 'Évaluer', body: 'Les rédacteurs désignent des évaluateurs compétents et pèsent les arguments, dans le respect de la confidentialité et de l’équité.' },
      { title: 'Publier', body: 'Les travaux acceptés sont accompagnés de métadonnées claires, d’informations sur les contributeurs, de la licence et de liens vers les déclarations utiles.' },
      { title: 'Suivre', body: 'Une publication est corrigée lorsque de nouvelles informations exigent une mise à jour ou un avis officiel.' },
    ],
    contactTitle: 'Vous ne savez pas quelle politique consulter ?', contactBody: 'Commencez par la norme correspondante ci-dessus. Si vous ne savez pas à quelle revue, marque éditoriale ou équipe d’édition vous adresser, écrivez-nous : nous pouvons vous indiquer la bonne.', contactAction: 'Contacter le groupe',
  },
  es: {
    title: 'Normas', metaDescription: 'Normas editoriales, éticas, de acceso abierto y de accesibilidad de Panorama Scholarly Group para una edición académica responsable.',
    heroEyebrow: 'Normas de publicación', heroTitle: 'La confianza en la investigación empieza por unas normas claras', heroLede: 'Nuestras normas abarcan el criterio editorial, la integridad de la investigación, el acceso y el cuidado del registro académico. Se aplican en todo Panorama Scholarly Group.',
    readEditorial: 'Leer las normas editoriales', exploreFramework: 'Ver el marco', asideAria: 'Resumen del marco de normas', asideLabel: 'Un marco común', asideStatement: 'Criterio independiente. Prácticas responsables. Publicaciones fiables.', asideMeta: 'Para autores, editores, revisores y lectores de revistas, libros y trabajos académicos.', navLabel: 'Normas', navOverview: 'Resumen',
    standards: [
      { index: '01', title: 'Normas editoriales', description: 'Cómo gestionamos las decisiones editoriales, la revisión por pares, la autoría, las declaraciones y las correcciones.', href: links.editorial, action: 'Leer las normas editoriales' },
      { index: '02', title: 'Ética de la publicación', description: 'Un marco común para la integridad de la investigación, la revisión ética, las prácticas editoriales justas y la corrección de lo publicado.', href: links.ethics, action: 'Leer la política de ética' },
      { index: '03', title: 'Política de acceso abierto', description: 'Condiciones de acceso, derechos de autor, licencias, cargos y reutilización responsable de los trabajos de acceso abierto.', href: links.openAccess, action: 'Leer la política de acceso abierto' },
      { index: '04', title: 'Accesibilidad', description: 'Cómo diseñamos la información pública y las publicaciones digitales para personas con necesidades distintas.', href: links.accessibility, action: 'Leer la declaración de accesibilidad' },
      { index: '05', title: 'Evaluación responsable de la investigación', description: 'El compromiso de Panorama Scholarly Group Ltd como firmante de DORA: uso responsable de los indicadores y reconocimiento de contribuciones académicas de todo tipo.', href: links.researchAssessment, action: 'Leer la declaración DORA' },
    ],
    frameworkTitle: 'Cuatro compromisos detrás de cada publicación', frameworkBody: 'Estos compromisos valen para nuestras revistas, libros y demás trabajos académicos. Orientan las decisiones previas a la publicación y el cuidado de los trabajos una vez publicados.',
    commitments: [
      { title: 'Independencia editorial', body: 'Las decisiones editoriales se basan en el mérito académico, la pertinencia, los datos y el ámbito declarado de la publicación.' },
      { title: 'Integridad de la investigación', body: 'Esperamos una exposición exacta, una autoría responsable, las declaraciones que correspondan y una respuesta honesta cuando se plantea un problema.' },
      { title: 'Transparencia', body: 'Los lectores deberían poder ver cómo se evaluó y se apoyó un trabajo, quién contribuyó a él y qué ha cambiado desde entonces.' },
      { title: 'Cuidado de lo publicado', body: 'Conservamos la versión de registro y hacemos visibles las correcciones, actualizaciones, expresiones de preocupación y retractaciones.' },
    ],
    directoryTitle: 'Encuentre la norma que necesita', directoryBody: 'Cada política trata un aspecto concreto de la edición responsable. Juntas explican cómo tomamos decisiones, atendemos los avisos, ampliamos el acceso y mantenemos la utilidad de lo publicado.',
    workflowTitle: 'Del envío al seguimiento tras la publicación', workflowBody: 'Nuestras normas se aplican desde el envío. Unas expectativas claras ayudan a decidir bien, y un registro abierto permite a los lectores conocer el estado de los trabajos publicados.',
    workflow: [
      { title: 'Examinar', body: 'Cada publicación define su ámbito y sus criterios, y después examina la adecuación, la calidad y la integridad de cada envío.' },
      { title: 'Evaluar', body: 'Los editores designan revisores adecuados y sopesan los argumentos, protegiendo la confidencialidad y la imparcialidad.' },
      { title: 'Publicar', body: 'Los trabajos aceptados se publican con metadatos claros, datos de los colaboradores, licencia y enlaces a las declaraciones pertinentes.' },
      { title: 'Cuidar', body: 'Un trabajo publicado se corrige cuando nueva información exige una actualización o un aviso formal.' },
    ],
    contactTitle: '¿No sabe qué política necesita?', contactBody: 'Empiece por la norma correspondiente de esta página. Si no sabe a qué revista, sello o equipo editorial dirigirse, escríbanos y podremos indicárselo.', contactAction: 'Contactar con el grupo',
  },
  ru: {
    title: 'Стандарты', metaDescription: 'Редакционные и этические стандарты Panorama Scholarly Group, правила открытого доступа и доступности для ответственного научного издательства.',
    heroEyebrow: 'Издательские стандарты', heroTitle: 'Доверие к исследованиям начинается с ясных стандартов', heroLede: 'Наши стандарты охватывают редакционные решения, научную добросовестность, доступ и сохранность научной литературы. Они действуют во всей Panorama Scholarly Group.',
    readEditorial: 'Редакционные стандарты', exploreFramework: 'Как это устроено', asideAria: 'Коротко о стандартах', asideLabel: 'Общие правила', asideStatement: 'Независимые суждения. Ответственная практика. Достоверная научная литература.', asideMeta: 'Для авторов, редакторов, рецензентов и читателей журналов, книг и научных работ.', navLabel: 'Стандарты', navOverview: 'Обзор',
    standards: [
      { index: '01', title: 'Редакционные стандарты', description: 'Как мы принимаем редакционные решения, проводим рецензирование, определяем авторство, раскрываем сведения и вносим исправления.', href: links.editorial, action: 'Читать редакционные стандарты' },
      { index: '02', title: 'Публикационная этика', description: 'Общие правила о научной добросовестности, этической экспертизе, справедливой редакционной работе и исправлении опубликованного.', href: links.ethics, action: 'Читать правила этики' },
      { index: '03', title: 'Политика открытого доступа', description: 'Правила доступа, авторского права, лицензирования, сборов и ответственного использования работ в открытом доступе.', href: links.openAccess, action: 'Читать политику открытого доступа' },
      { index: '04', title: 'Доступность', description: 'Как мы создаём публичную информацию и цифровые публикации для людей с разными потребностями.', href: links.accessibility, action: 'Читать заявление о доступности' },
      { index: '05', title: 'Ответственная оценка исследований', description: 'Обязательство Panorama Scholarly Group Ltd как участника DORA, подписавшего декларацию: ответственно использовать показатели и признавать научный вклад в любой форме.', href: links.researchAssessment, action: 'Читать заявление о DORA' },
    ],
    frameworkTitle: 'Четыре обязательства, которые стоят за каждой публикацией', frameworkBody: 'Они относятся к нашим журналам, книгам и другим научным работам и помогают нам и принимать решения до публикации, и заботиться о работах после неё.',
    commitments: [
      { title: 'Редакционная независимость', body: 'Редакционные решения принимаются исходя из научной ценности, актуальности, данных и объявленной тематики издания.' },
      { title: 'Научная добросовестность', body: 'Мы ждём точного изложения, ответственного авторства, необходимых сведений об интересах и честного ответа на возникшие вопросы.' },
      { title: 'Прозрачность', body: 'Читатели должны видеть, как работу оценивали и поддерживали, кто внёс в неё вклад и что с тех пор изменилось.' },
      { title: 'Забота об опубликованном', body: 'Мы храним официальную версию и открыто показываем исправления, обновления, выражения обеспокоенности и ретракции.' },
    ],
    directoryTitle: 'Найдите нужный стандарт', directoryBody: 'Каждый документ посвящён отдельной стороне ответственного издательства. Вместе они объясняют, как мы принимаем решения, отвечаем на обращения, расширяем доступ и сохраняем пользу опубликованных работ.',
    workflowTitle: 'От подачи рукописи до жизни после публикации', workflowBody: 'Наши стандарты действуют с момента подачи рукописи. Ясные требования помогают принимать верные решения, а открытый учёт изменений позволяет читателям знать статус работы.',
    workflow: [
      { title: 'Проверка', body: 'Издание определяет свою тематику и критерии, а затем проверяет соответствие, качество и добросовестность каждой рукописи.' },
      { title: 'Рецензирование', body: 'Редакторы назначают подходящих рецензентов и взвешивают доводы, соблюдая конфиденциальность и справедливость.' },
      { title: 'Публикация', body: 'Принятая работа выходит с ясными метаданными, сведениями об участниках, лицензией и ссылками на необходимые заявления.' },
      { title: 'Сопровождение', body: 'Опубликованную работу исправляют, когда новые сведения требуют обновления или официального уведомления.' },
    ],
    contactTitle: 'Не знаете, какой документ вам нужен?', contactBody: 'Начните с подходящего стандарта на этой странице. Если вы не знаете, к какому журналу, импринту или издательской команде обратиться, напишите нам: мы подскажем.', contactAction: 'Связаться с группой',
  },
  ar: {
    title: 'المعايير', metaDescription: 'معايير Panorama Scholarly Group للتحرير والأخلاقيات والوصول المفتوح وإمكانية الوصول من أجل نشر علمي مسؤول.',
    heroEyebrow: 'معايير النشر', heroTitle: 'الثقة في البحث تبدأ بمعايير واضحة', heroLede: 'تشمل معاييرنا القرار التحريري ونزاهة البحث والإتاحة ورعاية السجل العلمي، وتسري على Panorama Scholarly Group كلها.',
    readEditorial: 'اقرأ المعايير التحريرية', exploreFramework: 'اطّلع على الإطار', asideAria: 'ملخص المعايير', asideLabel: 'إطار مشترك', asideStatement: 'قرار مستقل. وممارسة مسؤولة. وسجل علمي موثوق.', asideMeta: 'للمؤلفين والمحررين والمحكّمين والقراء في الدوريات والكتب والأعمال العلمية.', navLabel: 'المعايير', navOverview: 'نظرة عامة',
    standards: [
      { index: '01', title: 'المعايير التحريرية', description: 'كيف نتعامل مع القرارات التحريرية والتحكيم والتأليف والإفصاح والتصحيح.', href: links.editorial, action: 'اقرأ المعايير التحريرية' },
      { index: '02', title: 'أخلاقيات النشر', description: 'إطار مشترك لنزاهة البحث والمراجعة الأخلاقية وعدالة العمل التحريري وتصحيح ما نُشر.', href: links.ethics, action: 'اقرأ سياسة أخلاقيات النشر' },
      { index: '03', title: 'سياسة الوصول المفتوح', description: 'شروط الإتاحة وحقوق المؤلف والتراخيص والرسوم وإعادة الاستخدام المسؤول للأعمال المفتوحة.', href: links.openAccess, action: 'اقرأ سياسة الوصول المفتوح' },
      { index: '04', title: 'إمكانية الوصول', description: 'كيف نصمم المعلومات العامة والمنشورات الرقمية لأشخاص تختلف احتياجاتهم.', href: links.accessibility, action: 'اقرأ بيان إمكانية الوصول' },
      { index: '05', title: 'التقييم المسؤول للبحوث', description: 'التزام Panorama Scholarly Group Ltd بصفتها من الموقّعين على إعلان DORA: استخدام مسؤول للمؤشرات وتقدير للإسهامات العلمية على اختلاف أشكالها.', href: links.researchAssessment, action: 'اقرأ بيان DORA' },
    ],
    frameworkTitle: 'أربعة التزامات وراء كل ما ننشر', frameworkBody: 'تسري هذه الالتزامات على دورياتنا وكتبنا وسائر أعمالنا العلمية، ونسترشد بها في قراراتنا قبل النشر وفي رعاية الأعمال بعده.',
    commitments: [
      { title: 'الاستقلال التحريري', body: 'تُبنى القرارات التحريرية على القيمة العلمية والأهمية والأدلة والنطاق المعلن للإصدار.' },
      { title: 'نزاهة البحث', body: 'ننتظر عرضًا دقيقًا، وتأليفًا مسؤولًا، وإفصاحًا مناسبًا، وردًا صادقًا على ما يُثار من ملاحظات.' },
      { title: 'الشفافية', body: 'ينبغي أن يعرف القراء كيف قُيّم العمل ودُعم، ومن أسهم فيه، وما تغيّر فيه منذ ذلك الحين.' },
      { title: 'رعاية ما نُشر', body: 'نحفظ النسخة الرسمية ونُظهر التصحيحات والتحديثات والتعبير عن القلق والسحب.' },
    ],
    directoryTitle: 'اعثر على المعيار الذي تحتاج إليه', directoryBody: 'تتناول كل سياسة جانبًا محددًا من النشر المسؤول. وتوضّح السياسات مجتمعةً كيف نتخذ القرارات، ونتجاوب مع البلاغات، ونوسّع الإتاحة، ونُبقي الأعمال المنشورة نافعة.',
    workflowTitle: 'من التقديم إلى ما بعد النشر', workflowBody: 'تنطبق معاييرنا منذ تقديم البحث. فالمتطلبات الواضحة تعين على قرارات سليمة، والتوثيق العلني يتيح للقراء معرفة حالة الأعمال المنشورة.',
    workflow: [
      { title: 'الفحص', body: 'يحدد كل إصدار نطاقه ومعاييره، ثم يفحص ملاءمة كل بحث مقدَّم وجودته ونزاهته.' },
      { title: 'التحكيم', body: 'يختار المحررون محكّمين مناسبين ويوازنون الحجج، مع صون السرية والإنصاف.' },
      { title: 'النشر', body: 'يُنشر العمل المقبول ببيانات وصفية واضحة، مع معلومات عن المساهمين والترخيص وروابط الإفصاحات اللازمة.' },
      { title: 'الرعاية', body: 'يُصحَّح العمل المنشور حين تستدعي معلومات جديدة تحديثًا أو إشعارًا رسميًا.' },
    ],
    contactTitle: 'لا تعرف أي سياسة تحتاج إليها؟', contactBody: 'ابدأ بالمعيار المناسب أعلاه. وإذا لم تعرف أي دورية أو علامة نشر أو فريق نشر ينبغي أن تتواصل معه، فاكتب إلينا ويمكننا أن ندلّك عليه.', contactAction: 'تواصل مع المجموعة',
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
