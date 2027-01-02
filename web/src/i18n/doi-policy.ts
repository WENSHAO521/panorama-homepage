import type { LocaleCode } from './config';

interface DoiPolicyCopy {
  title: string;
  summary: string;
  resolution: string;
  updated: string;
  labels: [string, string, string, string, string, string];
  paragraphs: [string, string, string, string, string, string];
}

const copies: Record<LocaleCode, DoiPolicyCopy> = {
  en: {
    title: 'DOI Allocation Policy',
    summary: 'Core scholarly articles normally receive Crossref DOIs under the PSG prefix 10.63802. Selected complimentary, editorially reviewed content may receive Zenodo DOIs registered through DataCite.',
    resolution: 'Crossref DOIs resolve to journal article records. Zenodo DOIs resolve to repository records linked to the official journal publication.',
    updated: '4 October 2026',
    labels: ['Scope and implementation', 'Core scholarly content', 'Complimentary sections', 'Conditional categories and notices', 'Existing identifiers', 'Publication records and transparency'],
    paragraphs: [
      'This group-wide framework governs DOI allocation for journal content. Journals implement it prospectively through their published article-type, review and fee policies. Each journal identifies the sections it has adopted; eligibility is confirmed before publication. A DOI identifies a publication and does not certify peer review or guarantee indexing.',
      'Research articles, review articles, systematic reviews, meta-analyses, theoretical and methodological papers, data papers, case studies, policy analyses and other substantive externally peer-reviewed contributions normally receive a PSG publisher DOI through Crossref. An article processing charge (APC) waiver, discount or invitation does not change this route. DOI allocation is based on scholarly function and the approved review pathway, rather than payment alone.',
      'Approved complimentary sections charge no APC and may use Zenodo DOIs registered through DataCite. Eligible editorially reviewed content includes book, media and performance reviews; interviews and dialogues; conference reports; editorials and letters; translations and source texts; and creative works such as poetry, music and scores. Availability depends on the journal’s scope and published section policy. These works remain formal journal content and must meet its editorial, ethical, licensing and quality requirements.',
      'Commentaries, perspectives, forums, review essays, critical reviews, translations and practice reflections require individual classification. Substantive externally peer-reviewed contributions normally use Crossref; approved complimentary content assessed through editorial review may use Zenodo. Routine news, calls for papers and administrative notices normally receive no DOI. Formal corrections, expressions of concern and retractions are published as linked notices under the relevant post-publication policy. A separate DOI is not automatically required; the appropriate approach is determined on a case-by-case basis.',
      'Existing DOIs are retained. When depositing the same published object in Zenodo, supply its existing DOI instead of generating a second one. Independently citable datasets, software or supplementary objects may have separate DOIs linked to the article. Exceptions require approval by the Editor-in-Chief or authorised Editorial Office and must preserve a clear scholarly record.',
      'Zenodo deposits include the final published file, title, authors, ORCIDs where available, publication date, journal title, volume and issue, pages or article number, content type, licence and official journal article URL. The record and OJS publication page must link to each other; the assigned DOI is included on the article page and in the final file. Reserve a Zenodo DOI before finalising the file, and publish the deposit before describing the DOI as active. Clearly identify whether content underwent editorial review or external peer review; neither the DOI registration route nor the APC status establishes that distinction.',
    ],
  },
  'zh-hans': {
    title: 'DOI 分配政策',
    summary: '核心学术论文通常使用以 10.63802 为 PSG 前缀的 Crossref DOI。部分经编辑评审的免费栏目内容可使用通过 DataCite 注册的 Zenodo DOI。',
    resolution: 'Crossref DOI 解析至期刊文章页面；Zenodo DOI 解析至存储库记录，记录中附有期刊正式发表页面的链接。',
    updated: '2026年10月4日',
    labels: ['适用范围与实施方式', '核心学术内容', '免费栏目', '需个别判定的类别与各类公告', '已有 DOI 的处理', "出版记录与透明度"],
    paragraphs: [
      '本框架适用于全集团期刊内容的 DOI 分配。各刊通过公布的文章类型、评审和收费政策加以实施，仅适用于此后发表的内容，不溯及既往。各刊须说明已采用的栏目，并在发表前确认内容是否符合条件。DOI 用于标识出版物，既不证明内容经过同行评议，也不保证被索引收录。',
      '研究论文、综述、系统综述、元分析、理论与方法论文、数据论文、案例研究、政策分析，以及其他经外部同行评议的实质性学术成果，通常通过 Crossref 获得 PSG 出版商 DOI。APC 减免、折扣或约稿均不改变这一做法。DOI 的分配取决于内容的学术功能和经批准的评审流程，而不仅仅取决于是否付费。',
      '经批准的免费栏目不收取 APC，可使用通过 DataCite 注册的 Zenodo DOI。符合条件的编辑评审内容包括：书评、媒体评论与演出评论；访谈与对话；会议报告；社论与来信；译文与原始文献；以及诗歌、音乐、乐谱等创作作品。是否开设相关栏目，取决于各刊的收稿范围和已公布的栏目政策。这些作品仍属正式的期刊内容，须符合该刊的编辑、伦理、许可与质量要求。',
      '评论、观点、论坛、评论性综述、批判性评述、译文和实践反思须逐篇判定。经外部同行评议的实质性成果通常使用 Crossref；经编辑评审、获准列入免费栏目的内容可使用 Zenodo。日常新闻、征稿启事和行政公告通常不分配 DOI。正式更正、关注声明和撤稿声明依据相关出版后政策，以与原出版物关联的公告形式发布，通常不另行分配 DOI；具体情况按个案评估。',
      '已有的 DOI 予以保留。将同一已发表成果存入 Zenodo 时，应填写其原有 DOI，不得另行生成。可独立引用的数据集、软件或补充材料可拥有各自的 DOI，并与论文相关联。例外情形须经主编或获授权的编辑部批准，并须确保学术记录清晰。',
      '存入 Zenodo 的内容包括最终发表文件、标题、作者、ORCID（如有）、发表日期、刊名、卷期、页码或文章编号、内容类型、许可协议及期刊文章的正式网址。存储库记录与 OJS 发表页面须相互链接，文章页面和最终文件中均须标注所分配的 DOI。请在定稿前预留 Zenodo DOI，并在存储记录正式发布后才说明该 DOI 已生效。须清楚说明内容经过的是编辑评审还是外部同行评议；DOI 注册机构和 APC 收费情况均不能说明这一点。',
    ],
  },
  'zh-hant': {
    title: 'DOI 分配政策',
    summary: '核心學術論文通常使用以 10.63802 為 PSG 前綴的 Crossref DOI。部分經編輯評審的免費欄目內容可使用透過 DataCite 註冊的 Zenodo DOI。',
    resolution: 'Crossref DOI 解析至期刊文章頁面；Zenodo DOI 解析至典藏庫記錄，記錄中附有期刊正式發表頁面的連結。',
    updated: '2026年10月4日',
    labels: ['適用範圍與實施方式', '核心學術內容', '免費欄目', '需個別判定的類別與各類公告', '已有 DOI 的處理', '出版記錄與透明度'],
    paragraphs: [
      '本框架適用於全集團期刊內容的 DOI 分配。各刊透過公布的文章類型、評審和收費政策加以實施，僅適用於此後發表的內容，不具追溯力。各刊須說明已採用的欄目，並在發表前確認內容是否符合條件。DOI 用於標識出版物，既不證明內容經過同行評審，也不保證被索引收錄。',
      '研究論文、綜述、系統綜述、統合分析、理論與方法論文、數據論文、案例研究、政策分析，以及其他經外部同行評審的實質性學術成果，通常透過 Crossref 獲得 PSG 出版商 DOI。APC 減免、折扣或約稿均不改變這一做法。DOI 的分配取決於內容的學術功能和經批准的評審流程，而不僅僅取決於是否付費。',
      '經批准的免費欄目不收取 APC，可使用透過 DataCite 註冊的 Zenodo DOI。符合條件的編輯評審內容包括：書評、媒體評論與演出評論；訪談與對話；會議報告；社論與來信；譯文與原始文獻；以及詩歌、音樂、樂譜等創作作品。是否開設相關欄目，取決於各刊的收稿範圍和已公布的欄目政策。這些作品仍屬正式的期刊內容，須符合該刊的編輯、倫理、授權與質素要求。',
      '評論、觀點、論壇、評論性綜述、批判性評述、譯文和實踐反思須逐篇判定。經外部同行評審的實質性成果通常使用 Crossref；經編輯評審、獲准列入免費欄目的內容可使用 Zenodo。日常新聞、徵稿啟事和行政公告通常不分配 DOI。正式更正、關注聲明和撤稿聲明依據相關出版後政策，以與原出版物關聯的公告形式發布，通常不另行分配 DOI；具體情況按個案評估。',
      '已有的 DOI 予以保留。將同一已發表成果存入 Zenodo 時，應填寫其原有 DOI，不得另行生成。可獨立引用的數據集、軟件或補充材料可擁有各自的 DOI，並與論文相關聯。例外情形須經主編或獲授權的編輯部批准，並須確保學術記錄清晰。',
      '存入 Zenodo 的內容包括最終發表檔案、標題、作者、ORCID（如有）、發表日期、刊名、卷期、頁碼或文章編號、內容類型、授權條款及期刊文章的正式網址。典藏庫記錄與 OJS 發表頁面須相互連結，文章頁面和最終檔案中均須標註所分配的 DOI。請在定稿前預留 Zenodo DOI，並在典藏記錄正式發布後才說明該 DOI 已生效。須清楚說明內容經過的是編輯評審還是外部同行評審；DOI 註冊機構和 APC 收費情況均不能說明這一點。',
    ],
  },
  ja: {
    title: 'DOI付与方針',
    summary: '主要な学術論文には、通常、PSGのプレフィックス10.63802によるCrossref DOIを付与します。編集部による審査を経た一部の無料掲載コンテンツには、DataCiteを通じて登録されるZenodo DOIを付与することがあります。',
    resolution: 'Crossref DOIからは学術誌の論文ページに、Zenodo DOIからは学術誌の正式な掲載ページにリンクしたリポジトリの記録に移動します。',
    updated: '2026年10月4日',
    labels: ['適用範囲と運用', '主要な学術コンテンツ', '無料掲載セクション', '個別に判断する記事種別と告知', '既存の識別子', "掲載記録と透明性"],
    paragraphs: [
      '本方針は、学術誌コンテンツへのDOI付与に関するグループ共通の枠組みです。各誌は、公開している記事種別、審査、料金の方針に沿って、今後の掲載分から適用します。適用するセクションは各誌が明示し、対象となるかどうかは掲載前に確認します。DOIは出版物を識別するものであり、査読済みであることを証明したり、索引への収録を保証したりするものではありません。',
      '研究論文、総説、システマティックレビュー、メタアナリシス、理論・方法論の論文、データ論文、事例研究、政策分析など、外部査読を経た実質的な学術成果には、通常、CrossrefによるPSGの出版者DOIを付与します。APCの免除、割引、寄稿依頼の有無によって、この扱いが変わることはありません。DOIの付与は、支払いの有無だけではなく、学術上の役割と承認された審査の過程に基づいて判断します。',
      '承認を受けた無料掲載セクションではAPCを徴収せず、DataCiteを通じて登録されるZenodo DOIを使用することがあります。編集部による審査を経たコンテンツのうち、対象となりうるのは、書評・メディア評・公演評、インタビュー・対談、会議報告、論説・投書、翻訳・原典資料、および詩・音楽・楽譜などの創作作品です。利用の可否は、各誌の対象範囲と公開されているセクションの方針によります。これらも学術誌の正式なコンテンツであり、編集、倫理、ライセンス、品質に関する各誌の要件を満たす必要があります。',
      '論評、展望、フォーラム、レビューエッセイ、批評、翻訳、実践報告は、個別に分類を判断します。外部査読を経た実質的な成果には通常Crossrefを、編集部による審査を経て承認された無料掲載コンテンツにはZenodoを使用することがあります。通常のニュース、原稿募集、事務的なお知らせには、原則としてDOIを付与しません。正式な訂正、懸念表明および撤回は、該当する出版後の方針に従い、対象の出版物にリンクした告知として公開します。別個のDOIを一律に付与する必要はなく、個別の事案に応じて適切な方法を決定します。',
      '既存のDOIはそのまま維持します。すでに掲載されたものをZenodoに登録する場合は、新たにDOIを発行せず、既存のDOIを入力してください。単独で引用できるデータセット、ソフトウェア、補足資料には、論文と関連付けた別のDOIを付与できます。例外を認めるには、編集長または権限を持つ編集部の承認が必要で、学術記録の明確さを損なわないことが条件です。',
      'Zenodoへの登録には、最終版のファイル、タイトル、著者、ORCID（ある場合）、掲載日、誌名、巻号、ページまたは論文番号、コンテンツの種別、ライセンス、学術誌の正式な論文URLを含めます。Zenodoの記録とOJSの掲載ページは相互にリンクし、付与されたDOIは論文ページと最終版のファイルに記載します。Zenodo DOIはファイルの確定前に予約し、登録内容を公開してから、DOIが有効である旨を記載してください。編集部による審査か外部査読かを明示してください。DOIの登録機関やAPCの有無は、この区別を示すものではありません。',
    ],
  },
  ko: {
    title: 'DOI 부여 정책',
    summary: '핵심 학술 논문에는 원칙적으로 PSG 접두사 10.63802를 사용하는 Crossref DOI를 부여합니다. 편집 심사를 거친 일부 무료 게재 콘텐츠에는 DataCite를 통해 등록되는 Zenodo DOI를 부여할 수 있습니다.',
    resolution: 'Crossref DOI는 학술지의 논문 페이지로 연결되고, Zenodo DOI는 공식 학술지 게재 페이지와 연결된 저장소 기록으로 연결됩니다.',
    updated: '2026년 10월 4일',
    labels: ['적용 범위와 시행', '핵심 학술 콘텐츠', '무료 게재 섹션', '개별 분류 대상과 공지', '기존 식별자', '출판 기록과 투명성'],
    paragraphs: [
      '이 정책은 그룹 전체에 공통으로 적용되며 학술지 콘텐츠의 DOI 부여 기준을 정합니다. 각 학술지는 공개된 논문 유형, 심사, 비용 정책을 통해 시행일 이후의 게재물부터 이 기준을 적용합니다. 각 학술지는 이 기준을 적용하는 섹션을 명시하고, 개별 게재물의 적용 대상 여부는 출판 전에 확인합니다. DOI는 출판물을 식별하는 번호일 뿐, 동료심사를 거쳤음을 인증하거나 색인 등재를 보장하지 않습니다.',
      '연구 논문, 종설, 체계적 문헌고찰, 메타분석, 이론·방법론 논문, 데이터 논문, 사례 연구, 정책 분석 등 외부 동료심사를 거친 실질적인 학술 성과에는 원칙적으로 Crossref를 통해 PSG 출판사 DOI를 부여합니다. APC가 면제 또는 할인되었거나 초청 원고인 경우에도 이 원칙은 달라지지 않습니다. DOI 부여은 비용 납부 여부만이 아니라 학술적 기능과 승인된 심사 절차를 기준으로 합니다.',
      '승인된 무료 게재 섹션은 APC를 받지 않으며, DataCite를 통해 등록되는 Zenodo DOI를 사용할 수 있습니다. 편집 심사를 거친 서평과 매체·공연 비평, 인터뷰와 대담, 학술대회 보고, 사설과 독자 서신, 번역과 원전 자료, 시·음악·악보 등의 창작물이 대상입니다. 실제 적용 여부는 각 학술지의 범위와 공개된 섹션 정책에 따라 다릅니다. 이러한 글도 정식 학술지 콘텐츠이므로 해당 학술지의 편집, 윤리, 라이선스, 품질 요건을 충족해야 합니다.',
      '논평, 관점, 포럼, 서평 논문, 비평적 리뷰, 번역, 실천 성찰은 건별로 분류합니다. 외부 동료심사를 거친 실질적인 학술 성과에는 원칙적으로 Crossref를, 편집 심사를 거친 승인된 무료 콘텐츠에는 Zenodo를 사용할 수 있습니다. 일상적인 소식, 논문 모집, 행정 공지에는 원칙적으로 DOI를 부여하지 않습니다. 공식 정정, 우려 표명 및 철회는 관련 출판 후 정책에 따라 해당 출판물과 연결된 공지로 게시합니다. 별도의 DOI를 일률적으로 부여하지 않으며, 개별 사안에 따라 적절한 방식을 결정합니다.',
      '기존 DOI는 그대로 유지합니다. 동일한 출판물을 Zenodo에 기탁할 때는 새 DOI를 만들지 않고 기존 DOI를 입력합니다. 독립적으로 인용할 수 있는 데이터세트, 소프트웨어, 보충 자료에는 별도의 DOI를 부여해 논문과 연결할 수 있습니다. 예외를 두려면 편집장 또는 권한을 위임받은 편집국의 승인이 필요하며, 학술 기록의 명확성을 해치지 않아야 합니다.',
      'Zenodo 기탁 기록에는 최종 출판 파일, 제목, 저자, ORCID(있는 경우), 출판일, 학술지명, 권·호, 쪽수 또는 논문 번호, 콘텐츠 유형, 라이선스, 학술지 공식 논문 URL을 포함합니다. 저장소 기록과 OJS 논문 페이지는 서로 링크하고, 부여된 DOI는 논문 페이지와 최종 파일에 표기합니다. Zenodo DOI는 파일을 확정하기 전에 예약하며, 기탁 기록을 공개한 뒤에만 DOI가 활성화되었다고 안내합니다. 편집 심사인지 외부 동료심사인지는 명확히 밝힙니다. DOI 발급 기관이나 APC 납부 여부로는 이를 구별할 수 없습니다.',
    ],
  },
  de: {
    title: 'Richtlinie zur DOI-Vergabe',
    summary: 'Zentrale wissenschaftliche Artikel erhalten in der Regel Crossref-DOIs mit dem PSG-Präfix 10.63802. Ausgewählte gebührenfreie, redaktionell geprüfte Inhalte können Zenodo-DOIs erhalten, die über DataCite registriert werden.',
    resolution: 'Crossref-DOIs führen zum Artikel auf der Seite der Zeitschrift. Zenodo-DOIs führen zu einem Repositoriumseintrag, der mit der offiziellen Veröffentlichung in der Zeitschrift verknüpft ist.',
    updated: '4. Oktober 2026',
    labels: ['Geltungsbereich und Umsetzung', 'Zentrale wissenschaftliche Inhalte', 'Gebührenfreie Rubriken', 'Einzeln einzuordnende Beitragsarten und Mitteilungen', 'Bestehende Identifikatoren', 'Publikationsdaten und Transparenz'],
    paragraphs: [
      'Diese gruppenweite Richtlinie regelt die DOI-Vergabe für Zeitschrifteninhalte. Die Zeitschriften setzen sie für künftige Veröffentlichungen in ihren veröffentlichten Richtlinien zu Beitragsarten, Begutachtung und Gebühren um. Jede Zeitschrift gibt an, für welche Rubriken sie gilt; ob ein Beitrag darunterfällt, wird vor der Veröffentlichung bestätigt. Eine DOI identifiziert eine Publikation. Sie bescheinigt keine externe Begutachtung (Peer Review) und garantiert keine Indexierung.',
      'Forschungsartikel, Übersichtsarbeiten, systematische Reviews, Metaanalysen, theoretische und methodische Beiträge, Data Papers, Fallstudien, Politikanalysen und andere substanzielle, extern begutachtete Beiträge erhalten in der Regel über Crossref eine Verlags-DOI der PSG. Ein Erlass oder eine Ermäßigung der APC oder eine Einladung ändert daran nichts. Maßgeblich für die DOI-Vergabe sind die wissenschaftliche Funktion und das genehmigte Begutachtungsverfahren, nicht allein die Zahlung.',
      'Für genehmigte gebührenfreie Rubriken fallen keine APC an; sie können Zenodo-DOIs verwenden, die über DataCite registriert werden. Infrage kommen redaktionell geprüfte Inhalte wie Buch-, Medien- und Aufführungsrezensionen, Interviews und Gespräche, Tagungsberichte, Editorials und Leserbriefe, Übersetzungen und Quellentexte sowie künstlerische Werke wie Gedichte, Musik und Partituren. Welche Rubriken es gibt, hängt vom Profil der Zeitschrift und ihrer veröffentlichten Rubrikenrichtlinie ab. Diese Beiträge sind reguläre Zeitschrifteninhalte und müssen die redaktionellen, ethischen, lizenzrechtlichen und qualitativen Anforderungen der Zeitschrift erfüllen.',
      'Kommentare, Perspektiven, Foren, Rezensionsessays, kritische Rezensionen, Übersetzungen und Praxisreflexionen werden einzeln eingeordnet. Substanzielle, extern begutachtete Beiträge erhalten in der Regel eine Crossref-DOI; genehmigte gebührenfreie Inhalte mit redaktioneller Prüfung können Zenodo nutzen. Laufende Nachrichten, Calls for Papers und administrative Hinweise erhalten in der Regel keine DOI. Förmliche Korrekturen, Hinweise auf Bedenken (Expressions of Concern) und Retraktionen werden gemäß der jeweiligen Richtlinie für Maßnahmen nach der Veröffentlichung als verknüpfte Mitteilungen publiziert. Eine gesonderte DOI ist nicht automatisch erforderlich; über das geeignete Vorgehen wird im Einzelfall entschieden.',
      'Bestehende DOIs bleiben erhalten. Wird dasselbe veröffentlichte Objekt in Zenodo hinterlegt, ist die vorhandene DOI anzugeben, statt eine zweite zu erzeugen. Eigenständig zitierbare Datensätze, Software oder ergänzende Objekte können eigene DOIs erhalten, die mit dem Artikel verknüpft sind. Ausnahmen bedürfen der Zustimmung der Chefredaktion oder der bevollmächtigten Redaktion; die Publikationsdaten müssen dabei eindeutig bleiben.',
      'Zenodo-Einträge enthalten die endgültige veröffentlichte Datei, Titel, Autorinnen und Autoren, ORCID-iDs (sofern vorhanden), Veröffentlichungsdatum, Zeitschriftentitel, Band und Heft, Seiten oder Artikelnummer, Beitragsart, Lizenz und die offizielle URL des Zeitschriftenartikels. Eintrag und OJS-Artikelseite müssen aufeinander verlinken; die vergebene DOI steht auf der Artikelseite und in der endgültigen Datei. Die Zenodo-DOI ist vor der Fertigstellung der Datei zu reservieren; der Eintrag ist zu veröffentlichen, bevor die DOI als aktiv bezeichnet wird. Es ist klar anzugeben, ob ein Beitrag redaktionell geprüft oder extern begutachtet wurde. Aus dem DOI-Anbieter oder dem APC-Status lässt sich das nicht ableiten.',
    ],
  },
  fr: {
    title: 'Politique d’attribution des DOI',
    summary: 'Les principaux articles scientifiques reçoivent en principe un DOI Crossref portant le préfixe PSG 10.63802. Certains contenus publiés sans frais et évalués par la rédaction peuvent recevoir un DOI Zenodo enregistré auprès de DataCite.',
    resolution: 'Les DOI Crossref renvoient à la page de l’article dans la revue. Les DOI Zenodo renvoient à une notice de dépôt liée à la publication officielle dans la revue.',
    updated: '4 octobre 2026',
    labels: ['Champ d’application et mise en œuvre', 'Contenus scientifiques principaux', 'Rubriques sans frais', 'Catégories au cas par cas et avis', 'Identifiants existants', 'Notices de publication et transparence'],
    paragraphs: [
      'Ce cadre commun au groupe régit l’attribution des DOI aux contenus des revues. Les revues l’appliquent à leurs publications à venir, au moyen de leurs politiques publiées en matière de types d’articles, d’évaluation et de frais. Chaque revue indique les rubriques concernées ; l’admissibilité est confirmée avant la publication. Un DOI identifie une publication : il ne certifie pas l’évaluation par les pairs et ne garantit pas l’indexation.',
      'Les articles de recherche, articles de synthèse, revues systématiques, méta-analyses, articles théoriques et méthodologiques, articles de données (data papers), études de cas, analyses de politiques publiques et autres contributions substantielles évaluées par des pairs externes reçoivent en principe un DOI d’éditeur PSG enregistré auprès de Crossref. Une exonération ou une réduction des APC, ou le fait que l’article ait été sollicité, n’y change rien. L’attribution du DOI dépend de la fonction scientifique du texte et du circuit d’évaluation approuvé, et non du seul paiement.',
      'Les rubriques sans frais approuvées ne donnent lieu à aucun APC et peuvent utiliser des DOI Zenodo enregistrés auprès de DataCite. Sont admissibles les contenus évalués par la rédaction : recensions de livres, critiques de médias et de spectacles ; entretiens et dialogues ; comptes rendus de colloques ; éditoriaux et lettres ; traductions et textes sources ; œuvres de création telles que poèmes, musiques et partitions. L’offre dépend du périmètre de la revue et de sa politique de rubriques publiée. Ces textes restent des contenus à part entière de la revue et doivent satisfaire à ses exigences éditoriales, éthiques, de licence et de qualité.',
      'Les commentaires, perspectives, forums, essais critiques, recensions critiques, traductions et réflexions sur la pratique sont classés au cas par cas. Les contributions substantielles évaluées par des pairs externes utilisent en principe Crossref ; les contenus sans frais approuvés et évalués par la rédaction peuvent utiliser Zenodo. Les actualités courantes, les appels à contributions et les avis administratifs ne reçoivent en principe pas de DOI. Les corrections officielles, les expressions de préoccupation et les rétractations sont publiées sous forme d’avis liés à la publication concernée, conformément à la politique de suivi après publication. Un DOI distinct n’est pas systématiquement requis ; la démarche appropriée est déterminée au cas par cas.',
      'Les DOI existants sont conservés. Lors du dépôt dans Zenodo d’un objet déjà publié, il faut indiquer son DOI existant au lieu d’en créer un second. Les jeux de données, logiciels ou compléments pouvant être cités séparément peuvent recevoir leur propre DOI, relié à l’article. Toute exception requiert l’accord du rédacteur en chef ou du secrétariat de rédaction habilité et ne doit introduire aucune ambiguïté dans le corpus scientifique.',
      'Le dépôt Zenodo comprend le fichier final publié, le titre, les auteurs, leurs identifiants ORCID s’ils en ont, la date de publication, le titre de la revue, le volume et le numéro, les pages ou le numéro d’article, le type de contenu, la licence et l’URL officielle de l’article dans la revue. La notice et la page de publication OJS doivent renvoyer l’une à l’autre ; le DOI attribué figure sur la page de l’article et dans le fichier final. Le DOI Zenodo doit être réservé avant la finalisation du fichier, et le dépôt publié avant que le DOI soit présenté comme actif. Il faut indiquer clairement s’il s’agit d’une évaluation par la rédaction ou par des pairs externes ; ni le fournisseur du DOI ni le statut des APC ne permettent de le savoir.',
    ],
  },
  es: {
    title: 'Política de asignación de DOI',
    summary: 'Los principales artículos científicos reciben normalmente un DOI de Crossref con el prefijo de PSG, 10.63802. Determinados contenidos sin cargo y con revisión editorial pueden recibir un DOI de Zenodo registrado a través de DataCite.',
    resolution: 'Los DOI de Crossref llevan a la página del artículo en la revista. Los de Zenodo llevan a una ficha del repositorio, enlazada a su vez con la publicación oficial en la revista.',
    updated: '4 de octubre de 2026',
    labels: ['Ámbito y aplicación', 'Contenido científico principal', 'Secciones sin cargo', 'Categorías sujetas a condiciones y avisos', 'Identificadores existentes', 'Registro y transparencia'],
    paragraphs: [
      'Este marco común a todo el grupo regula la asignación de DOI a los contenidos de las revistas. Las revistas lo aplican a sus publicaciones futuras a través de sus políticas publicadas sobre tipos de artículos, revisión y cargos. Cada revista indica qué secciones lo han adoptado, y la admisibilidad se confirma antes de la publicación. Un DOI identifica una publicación; no certifica la revisión por pares ni garantiza la indexación.',
      'Los artículos de investigación, artículos de revisión, revisiones sistemáticas, metaanálisis, artículos teóricos y metodológicos, artículos de datos, estudios de caso, análisis de políticas públicas y demás contribuciones sustantivas con revisión externa por pares reciben normalmente un DOI editorial de PSG a través de Crossref. Que el artículo esté exento de APC, tenga un descuento o se haya encargado no cambia esta vía. La asignación depende de la función científica del texto y del proceso de revisión aprobado, no solo del pago.',
      'Las secciones sin cargo aprobadas no cobran APC y pueden utilizar DOI de Zenodo registrados a través de DataCite. Entre los contenidos admisibles con revisión editorial figuran las reseñas de libros, de medios y de espectáculos; las entrevistas y los diálogos; las crónicas de congresos; los editoriales y las cartas; las traducciones y los textos fuente; y obras de creación como poesía, música y partituras. La disponibilidad depende del ámbito de la revista y de su política de secciones publicada. Estos contenidos siguen siendo contenidos formales de la revista y deben cumplir sus requisitos editoriales, éticos, de licencia y de calidad.',
      'Los comentarios, perspectivas, foros, ensayos de reseña, reseñas críticas, traducciones y reflexiones sobre la práctica se clasifican caso por caso. Las contribuciones sustantivas con revisión externa por pares utilizan normalmente Crossref; los contenidos sin cargo aprobados y con revisión editorial pueden utilizar Zenodo. Las noticias habituales, las convocatorias de artículos y los avisos administrativos no reciben normalmente DOI. Las correcciones formales, las expresiones de preocupación y las retractaciones se publican como avisos vinculados al trabajo afectado, de conformidad con la política aplicable después de la publicación. No se exige automáticamente un DOI separado; la vía adecuada se determina caso por caso.',
      'Los DOI existentes se conservan. Al depositar en Zenodo un objeto ya publicado, debe indicarse su DOI existente en lugar de generar otro. Los conjuntos de datos, el software y los materiales complementarios que puedan citarse por separado pueden tener su propio DOI, vinculado al artículo. Toda excepción requiere la aprobación del editor jefe o de la oficina editorial autorizada y no debe crear ambigüedad en el registro académico.',
      'Los depósitos en Zenodo deben incluir el archivo final publicado, el título, los autores, los identificadores ORCID cuando estén disponibles, la fecha de publicación, el título de la revista, el volumen y el número, las páginas o el número de artículo, el tipo de contenido, la licencia y la URL oficial del artículo en la revista. El registro y la página de publicación en OJS deben enlazarse entre sí; el DOI asignado debe figurar en la página del artículo y en el archivo final. Reserve el DOI de Zenodo antes de finalizar el archivo y publique el depósito antes de indicar que el DOI está activo. Indique claramente si el contenido pasó por revisión editorial o por revisión externa por pares; el proveedor del DOI y el hecho de que se cobre o no un APC no permiten distinguirlo.',
    ],
  },
  ru: {
    title: 'Политика присвоения DOI',
    summary: 'Основные научные статьи, как правило, получают DOI Crossref с префиксом PSG 10.63802. Некоторые бесплатные для авторов материалы, прошедшие редакционную проверку, могут получать DOI Zenodo, зарегистрированные через DataCite.',
    resolution: 'DOI Crossref ведёт на страницу статьи в журнале. DOI Zenodo ведёт на запись в репозитории, связанную с официальной публикацией в журнале.',
    updated: '4 октября 2026 года',
    labels: ['Область действия и применение', 'Основные научные материалы', 'Рубрики без оплаты', 'Особые случаи и объявления', 'Уже присвоенные идентификаторы', 'Записи и прозрачность'],
    paragraphs: [
      'Эти общие для группы правила определяют, как присваиваются DOI материалам журналов. Журналы применяют их к будущим публикациям через свои опубликованные правила о типах статей, рецензировании и оплате. Каждый журнал указывает, в каких рубриках действуют эти правила; возможность присвоения подтверждается до публикации. DOI идентифицирует публикацию; он не удостоверяет, что она прошла рецензирование, и не гарантирует индексацию.',
      'Исследовательские и обзорные статьи, систематические обзоры, метаанализы, теоретические и методологические статьи, статьи с описанием данных (data papers), описания случаев (case studies), анализ государственной политики и другие содержательные работы, прошедшие внешнее рецензирование, как правило, получают издательский DOI PSG через Crossref. Освобождение от APC, скидка или то, что статья написана по приглашению, этого порядка не меняют. Решение зависит от научной роли материала и утверждённой процедуры рецензирования, а не только от оплаты.',
      'В утверждённых рубриках без оплаты APC не взимается, и для них могут использоваться DOI Zenodo, зарегистрированные через DataCite. К таким материалам, прошедшим редакционную проверку, могут относиться рецензии на книги, медиапроекты и спектакли; интервью и диалоги; отчёты о конференциях; редакционные статьи и письма; переводы и тексты источников; творческие работы, например стихи, музыка и партитуры. Возможность публикации зависит от тематики журнала и опубликованных правил его рубрик. Такие работы остаются полноправными материалами журнала и должны отвечать его редакционным, этическим и лицензионным требованиям, а также требованиям к качеству.',
      'Комментарии, авторские мнения, дискуссии, обзорные эссе, критические рецензии, переводы и заметки о практике рассматриваются в каждом случае отдельно. Содержательные работы, прошедшие внешнее рецензирование, как правило, получают DOI Crossref; утверждённые материалы без оплаты, прошедшие редакционную проверку, могут получать DOI Zenodo. Обычным новостям, приглашениям к публикации и административным объявлениям DOI, как правило, не присваивается. Официальные исправления, выражения обеспокоенности и ретракции публикуются в виде уведомлений, связанных с соответствующей работой, согласно применимой политике сопровождения публикаций. Отдельный DOI не требуется автоматически; соответствующий порядок определяется в каждом конкретном случае.',
      'Уже присвоенные DOI сохраняются. Если в Zenodo размещают тот же, уже опубликованный объект, нужно указать его существующий DOI, а не создавать второй. Наборы данных, программы и дополнительные материалы, на которые можно ссылаться отдельно, могут иметь собственные DOI, связанные со статьёй. Исключения одобряет главный редактор или уполномоченная редакция; они не должны вносить путаницу в научную литературу.',
      'Запись в Zenodo включает окончательный опубликованный файл, название, авторов, их идентификаторы ORCID (при наличии), дату публикации, название журнала, том и выпуск, страницы или номер статьи, тип материала, лицензию и официальный URL статьи в журнале. Запись и страница публикации в OJS должны ссылаться друг на друга; присвоенный DOI указывается на странице статьи и в окончательном файле. DOI Zenodo резервируют до завершения работы над файлом, а запись публикуют до того, как DOI будет назван действующим. Нужно ясно указать, прошла ли работа редакционную проверку или внешнее рецензирование: ни регистратор DOI, ни условия APC этого не показывают.',
    ],
  },
  ar: {
    title: 'سياسة منح معرّفات DOI',
    summary: 'تحصل المقالات العلمية الرئيسية عادةً على معرّف DOI من Crossref بالبادئة الخاصة بـ PSG ‏10.63802. ويمكن أن تحصل بعض المواد المنشورة من دون رسوم، والتي راجعها فريق التحرير، على معرّف DOI من Zenodo مسجّل عبر DataCite.',
    resolution: 'تقود معرّفات Crossref إلى صفحة المقالة في الدورية، وتقود معرّفات Zenodo إلى صفحة في المستودع مرتبطة بالمادة المنشورة رسميًا في الدورية.',
    updated: '4 أكتوبر 2026',
    labels: ['النطاق والتطبيق', 'المحتوى العلمي الأساسي', 'الأقسام المجانية', 'الفئات المشروطة والإشعارات', 'المعرّفات الممنوحة سابقًا', 'السجلات والشفافية'],
    paragraphs: [
      'ينظّم هذا الإطار المشترك في المجموعة منح معرّفات DOI لمحتوى الدوريات. وتطبّقه الدوريات على ما ستنشره لاحقًا من خلال سياساتها المعلنة بشأن أنواع المقالات والمراجعة والرسوم. وتبيّن كل دورية الأقسام التي يشملها، ويُؤكَّد استيفاء الشروط قبل النشر. ويعرّف DOI بالمادة المنشورة، ولا يشهد بأنها خضعت لتحكيم الأقران ولا يضمن فهرستها.',
      'تحصل عادةً على معرّف DOI للناشر PSG عبر Crossref كل من المقالات البحثية ومقالات المراجعة والمراجعات المنهجية والتحليلات التلوية والمقالات النظرية والمنهجية ومقالات البيانات ودراسات الحالة وتحليلات السياسات وغيرها من الإسهامات الجوهرية التي حكّمها أقران من خارج الدورية. ولا يغيّر هذا المسار إعفاءٌ من رسوم معالجة المقالات (APC) ولا خصمٌ ولا كون المقالة بدعوة من الدورية. ويتوقف منح المعرّف على الوظيفة العلمية للمادة ومسار المراجعة المعتمد، لا على الدفع وحده.',
      'لا تتقاضى الأقسام المجانية المعتمدة أي رسوم APC، ويمكنها استخدام معرّفات DOI من Zenodo مسجّلة عبر DataCite. وقد يشمل المحتوى المقبول الذي راجعه فريق التحرير: مراجعات الكتب والمواد الإعلامية والعروض؛ والمقابلات والحوارات؛ وتقارير المؤتمرات؛ والافتتاحيات والرسائل؛ والترجمات والنصوص المصدرية؛ والأعمال الإبداعية كالشعر والموسيقى والنوتات. ويتوقف ذلك على نطاق الدورية وسياستها المعلنة للأقسام. وتبقى هذه المواد محتوى رسميًا في الدورية، وعليها أن تستوفي متطلباتها التحريرية والأخلاقية ومتطلبات الترخيص والجودة.',
      'تُصنَّف التعليقات ووجهات النظر والندوات والمقالات المراجِعة والمراجعات النقدية والترجمات والتأملات المهنية كل حالة على حدة. وتستخدم الإسهامات الجوهرية التي حكّمها أقران من الخارج Crossref عادةً، ويمكن للمواد المعتمدة ضمن الأقسام المجانية التي راجعها فريق التحرير أن تستخدم Zenodo. ولا تُمنح الأخبار المعتادة ودعوات تقديم البحوث والإشعارات الإدارية معرّف DOI عادةً. أما التصحيحات الرسمية وإشعارات التعبير عن القلق والسحب، فتُنشر في صورة إشعارات مرتبطة بالمادة المعنيّة وفقًا لسياسة ما بعد النشر المعمول بها. ولا يُشترط تخصيص معرّف DOI مستقل لها تلقائيًا، بل يُحدَّد الإجراء المناسب على أساس كل حالة.',
      'تبقى معرّفات DOI الممنوحة سابقًا كما هي. وعند إيداع مادة سبق نشرها في Zenodo، يجب إدخال معرّف DOI الموجود بدلًا من إنشاء معرّف ثانٍ. ويمكن أن تحصل مجموعات البيانات والبرمجيات والمواد التكميلية التي يمكن الاستشهاد بها على حدة على معرّفات DOI مستقلة مرتبطة بالمقالة. ويتطلب أي استثناء موافقة رئيس التحرير أو مكتب التحرير المخوّل، ويجب ألا يُحدث لبسًا في السجل العلمي.',
      'يشمل الإيداع في Zenodo الملف النهائي المنشور والعنوان والمؤلفين ومعرّفات ORCID إن وُجدت وتاريخ النشر واسم الدورية والمجلد والعدد والصفحات أو رقم المقالة ونوع المحتوى والترخيص والرابط الرسمي للمقالة في الدورية. ويجب أن يحيل كل من السجل وصفحة النشر في OJS إلى الآخر، وأن يظهر معرّف DOI الممنوح في صفحة المقالة وفي الملف النهائي. ويُحجز معرّف DOI من Zenodo قبل اعتماد الملف النهائي، ويُنشر الإيداع قبل وصف المعرّف بأنه فعّال. ويجب بيان ما إذا كان العمل قد خضع لمراجعة تحريرية أو لتحكيم أقران من الخارج؛ فلا الجهة المانحة لمعرّف DOI ولا وضع رسوم APC يدلّ على ذلك.',
    ],
  },
};

export const doiSectionIds = ['scope', 'core', 'complimentary', 'conditional', 'existing', 'records'] as const;

export function getDoiPolicyCopy(locale = 'en'): DoiPolicyCopy {
  return copies[locale as LocaleCode] ?? copies.en;
}
