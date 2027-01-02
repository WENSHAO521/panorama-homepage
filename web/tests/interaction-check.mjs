// Real-browser interaction QA per project brief §51. Complements
// browser-check.mjs (which sweeps viewports for overflow/console
// errors) with actual pointer/keyboard interaction against the global
// shell: header mega menu, mobile nav, language selector, footer links.
//
// Usage: node tests/interaction-check.mjs (run after `npm run build`).

import { setup, teardown, BASE } from './_helpers.mjs';

const checks = [];
function record(name, pass, detail = '') {
  checks.push({ name, pass, detail });
}

async function main() {
  const { server, browser, usedFallback } = await setup();
  if (usedFallback) {
    console.log(`Note: falling back to cached Chromium build: ${usedFallback}`);
  }

  // ---- Japanese/Korean policy parity: preserve distinctions and limitations ----
  {
    const page = await browser.newPage();
    const cases = [
      ['ja', 'standards/editorial', ['編集審査と外部査読', '独自のDOIを付与することが必須とは限りません']],
      ['ko', 'standards/editorial', ['편집 심사와 외부 동료 심사', '별도의 DOI를 부여해야 하는 것은 아닙니다']],
      ['ja', 'standards/ethics', ['COPEへの加盟、認証の取得', '書誌記録を公開したまま']],
      ['ko', 'standards/ethics', ['COPE 회원 자격, 인증', '서지 기록을 계속 공개']],
      ['ja', 'standards/open-access', ['必ずしもオープンアクセスとはいえません', '有効なライセンスにより既に付与された許諾']],
      ['ko', 'standards/open-access', ['반드시 오픈 액세스에 해당하는 것은 아닙니다', '유효한 라이선스에 따라 이미 부여된 이용 허락']],
      ['ja', 'terms', ['グループの各プラットフォームには独自の規約', '第三者のウェブサイト']],
      ['ko', 'terms', ['그룹 플랫폼에는 자체 약관', '제3자 웹사이트']],
      ['ja', 'accessibility', ['完全な適合や独立した第三者による認証']],
      ['ko', 'accessibility', ['완전한 준수나 독립적인 제3자 인증']],
    ];
    for (const [locale, path, expected] of cases) {
      const response = await page.goto(BASE + '/' + locale + '/' + path + '/', { waitUntil: 'domcontentloaded' });
      const body = await page.locator('body').innerText();
      record(locale + '/' + path + ' preserves policy qualifications',
        Boolean(response?.ok()) && expected.every((phrase) => body.includes(phrase)));
    }
    await page.close();
  }

  // ---- Desktop: mega menu (pointer, click-outside, Escape, keyboard) ----
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });

    const publishingSummary = page.locator('.desktop-nav summary', { hasText: 'Publishing' });
    const publishingDetails = page.locator('.desktop-nav details', { has: page.locator('summary', { hasText: 'Publishing' }) });

    await publishingSummary.click();
    record('desktop mega menu opens on click', await publishingDetails.evaluate((el) => el.open));

    await page.locator('body').click({ position: { x: 5, y: 5 } });
    record('desktop mega menu closes on click-outside', !(await publishingDetails.evaluate((el) => el.open)));

    await publishingSummary.click();
    await page.keyboard.press('Escape');
    const closedAfterEscape = !(await publishingDetails.evaluate((el) => el.open));
    const focusReturnedToSummary = await page.evaluate(
      () => document.activeElement?.textContent?.trim() === 'Publishing'
    );
    record('desktop mega menu closes on Escape', closedAfterEscape);
    record('focus returns to trigger after Escape', focusReturnedToSummary);

    await publishingSummary.focus();
    await page.keyboard.press('Enter');
    record('desktop mega menu opens via keyboard (Enter on summary)', await publishingDetails.evaluate((el) => el.open));

    const infraSummary = page.locator('.desktop-nav summary', { hasText: 'Infrastructure' });
    await infraSummary.click();
    const publishingStillOpen = await publishingDetails.evaluate((el) => el.open);
    record('opening a second mega menu closes the first (exclusive)', !publishingStillOpen);

    await page.close();
  }

  // ---- JA/KO homepage metadata, research identity and logo permissions ----
  {
    const page = await browser.newPage();
    for (const locale of ['ja', 'ko']) {
      const jp = locale === 'ja';
      const root = BASE + '/' + locale;
      let response = await page.goto(root + '/', { waitUntil: 'domcontentloaded' });
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      record(locale + ' homepage metadata does not claim a fixed active-journal total',
        Boolean(response?.ok() && description && !description.includes('24') && description.includes('Panorama Scholarly Group')));
      const home = await page.locator('main').innerText();
      record(locale + ' homepage identifies the Institute charter and non-separate legal status',
        home.includes(jp ? '独自の憲章' : '자체 헌장') && home.includes(jp ? '独立した法人格は有していません' : '별도의 법인격을 가지지 않습니다'));
      response = await page.goto(root + '/journals/', { waitUntil: 'domcontentloaded' });
      const journalMeta = await page.locator('meta[name="description"]').getAttribute('content');
      record(locale + ' journal metadata distinguishes titles in preparation',
        Boolean(response?.ok() && journalMeta?.includes(jp ? '創刊準備中' : '창간 준비 중')));
      response = await page.goto(root + '/about/logo/', { waitUntil: 'domcontentloaded' });
      const logo = await page.locator('main').innerText();
      record(locale + ' logo rules state size, ordinary-text translation and official Chinese legal-name exception',
        Boolean(response?.ok() && logo.includes('96 px') && logo.includes('25 mm') &&
        logo.includes(jp ? '正式な中国語の法人名' : '공식 중국어 법인명')));
    }
    await page.close();
  }

  // ---- Desktop: language selector ----
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });

    const langSummary = page.locator('.site-header__lang summary');
    await langSummary.click();
    const langDetails = page.locator('.site-header__lang details');
    record('language selector opens', await langDetails.evaluate((el) => el.open));

    const jaHref = await page.locator('.site-header__lang a', { hasText: '日本語' }).getAttribute('href');
    const enHref = await page.locator('.site-header__lang a', { hasText: 'English' }).getAttribute('href');
    record(
      'non-English locale link resolves to a real (canonical) URL, not a 404 stub',
      jaHref === '/ja/',
      `href="${jaHref}"`
    );
    record('English locale link points at current page', enHref === '/', `href="${enHref}"`);

    await page.close();
  }

  // ---- JA/KO imprint copy: separate active journals from titles in preparation ----
  {
    const page = await browser.newPage();
    const locales = [
      ['ja', '刊行中の学術誌と創刊準備中の学術誌', '刊行中の各学術誌', '刊行中の学術誌を選び'],
      ['ko', '발간 중인 학술지와 창간 준비 중인 학술지', '발간 중인 각 학술지', '발간 중인 학술지를 선택하고'],
    ];
    for (const [locale, programme, guidance, choose] of locales) {
      for (const imprint of ['ridgeline', 'health-nexus', 'charter', 'threnody']) {
        const route = '/' + locale + '/imprints/' + imprint;
        let response = await page.goto(BASE + route + '/journals/', { waitUntil: 'domcontentloaded' });
        record(route + ' journal programme distinguishes active and preparation',
          Boolean(response?.ok()) && (await page.locator('main').innerText()).includes(programme));
        response = await page.goto(BASE + route + '/for-authors/', { waitUntil: 'domcontentloaded' });
        const body = await page.locator('main').innerText();
        record(route + ' author guidance directs submissions to active journals',
          Boolean(response?.ok()) && body.includes(guidance) && body.includes(choose));
      }
    }
    await page.close();
  }

  // ---- Mobile: nav open, nested accordion, close ----
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });

    await page.locator('[data-open-mobile-nav]').click();
    const dialog = page.locator('#mobile-nav');
    record('mobile nav opens', await dialog.evaluate((el) => el.open));

    const publishingAccordion = page.locator('#mobile-nav details', { has: page.locator('summary', { hasText: 'Publishing' }) });
    await publishingAccordion.locator('summary').click();
    record('mobile nested accordion opens', await publishingAccordion.evaluate((el) => el.open));
    record(
      'mobile nested accordion reveals real sublinks',
      await page.locator('#mobile-nav a', { hasText: 'Journals' }).first().isVisible()
    );

    await page.locator('[data-close-mobile-nav]').click();
    record('mobile nav closes via close button', !(await dialog.evaluate((el) => el.open)));

    await page.close();
  }

  // ---- Homepage: no console/page errors, no >=400, no overflow (interaction pass) ----
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const consoleErrors = [];
    page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
    page.on('pageerror', (err) => consoleErrors.push(String(err)));
    const response = await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    record('homepage HTTP status < 400', (response?.status() ?? 0) < 400, `status=${response?.status()}`);
    record('homepage no horizontal overflow', overflow <= 0, `overflow=${overflow}px`);
    record('homepage no console/page errors', consoleErrors.length === 0, JSON.stringify(consoleErrors));
    await page.close();
  }

  // ---- JA/KO books, search and announcements: check localised content parity ----
  {
    const page = await browser.newPage();
    const cases = [
      ['ja', '博士論文を基にした書籍', '最終承認が必要です', 'タイトル、主題、著者名、DOIで検索', '論文募集', '上記のリンク', 'より安定した利用を目指す'],
      ['ko', '박사학위논문 기반 도서', '최종 승인을 전제로 합니다', '제목, 주제, 저자명 또는 DOI로 검색', '논문 모집', '위 링크에서', '더욱 안정적인 이용을 목표로'],
    ];
    for (const [locale, thesis, approval, placeholder, cfp, above, aim] of cases) {
      const root = BASE + '/' + locale;
      let response = await page.goto(root + '/books/', { waitUntil: 'domcontentloaded' });
      const books = await page.locator('main').innerText();
      record(locale + ' books: all seven formats and qualified publication terms',
        Boolean(response?.ok()) && (await page.locator('.bk-stack > li').count()) === 7 &&
        books.includes('Panorama Scholarly Group Limited') && books.includes(thesis) && books.includes(approval));
      response = await page.goto(root + '/search/', { waitUntil: 'domcontentloaded' });
      record(locale + ' search: author and identifier input guidance',
        Boolean(response?.ok()) && (await page.locator('#site-search-input').getAttribute('placeholder')) === placeholder);
      response = await page.goto(root + '/news/', { waitUntil: 'domcontentloaded' });
      record(locale + ' news: explicitly identifies calls for papers',
        Boolean(response?.ok()) && (await page.locator('.np-mast__lede').innerText()).includes(cfp));
      response = await page.goto(root + '/news/dora-signatory-2026/', { waitUntil: 'domcontentloaded' });
      record(locale + ' DORA notice: refers to resources above',
        Boolean(response?.ok()) && (await page.locator('main').innerText()).includes(above));
      response = await page.goto(root + '/news/website-ui-update/', { waitUntil: 'domcontentloaded' });
      record(locale + ' website-update notice: responsive design goal, not a guarantee',
        Boolean(response?.ok()) && (await page.locator('main').innerText()).includes(aim));
    }
    await page.close();
  }

  // ES/RU: charter and DOI policy must match the group-level source policy.
  {
    const page = await browser.newPage();
    const cases = [
      ['es', 'artículo 6', 'No se exige automáticamente un DOI separado', 'Su inclusión no acredita'],
      ['ru', 'статьёй 6', 'Отдельный DOI не требуется автоматически', 'Само по себе их упоминание не подтверждает'],
    ];
    for (const [locale, charterRef, separateDoi, coverageCaveat] of cases) {
      const root = BASE + '/' + locale;
      let response = await page.goto(root + '/research/', { waitUntil: 'domcontentloaded' });
      const institute = await page.locator('main').textContent();
      record(locale + ' research: seven charter-designated fields and parent organisation',
        Boolean(response?.ok()) && (await page.locator('.rs-area').count()) === 7 &&
        institute.includes(charterRef) && institute.includes('Panorama Scholarly Group Limited'));
      response = await page.goto(root + '/standards/doi-policy/', { waitUntil: 'domcontentloaded' });
      const doi = await page.locator('main').textContent();
      record(locale + ' DOI policy: linked notices need no automatic separate DOI',
        Boolean(response?.ok()) && doi.includes(separateDoi) &&
        doi.includes('10.63802') && doi.includes('Zenodo') && doi.includes('DataCite'));
      response = await page.goto(root + '/infrastructure/', { waitUntil: 'domcontentloaded' });
      const infrastructure = await page.locator('main').textContent();
      record(locale + ' infrastructure: qualifications and both registration routes',
        Boolean(response?.ok()) && infrastructure.includes(coverageCaveat) &&
        infrastructure.includes('Crossref') && infrastructure.includes('Zenodo') && infrastructure.includes('PKP PN'));
    }
    await page.close();
  }

  // ES/RU/AR journal programme parity: derive counts from assigned ISSN records.
  {
    const page = await browser.newPage();
    const { readFile } = await import('node:fs/promises');
    const catalogue = JSON.parse(await readFile(new URL('../src/data/journals.json', import.meta.url), 'utf8'))
      .filter(journal => journal.status === 'active' || journal.status === 'forthcoming');
    const active = journal => Boolean(journal.issn?.trim() || journal.eissn?.trim());
    for (const [locale, preparation, thesis] of [
      ['es', 'En preparación', 'Libros basados en tesis doctorales'],
      ['ru', 'В подготовке', 'Книги на основе докторских диссертаций'],
      ['ar', 'قيد الإعداد', 'كتب مستندة إلى أطروحات الدكتوراه'],
    ]) {
      const root = BASE + '/' + locale;
      let response = await page.goto(root + '/journals/', { waitUntil: 'domcontentloaded' });
      record(locale + ' directory: complete programme and no preparation submission links',
        Boolean(response?.ok()) &&
        await page.locator('.jd-item[data-status="active"]').count() === catalogue.filter(active).length &&
        await page.locator('.jd-item[data-status="preparation"]').count() === catalogue.filter(journal => !active(journal)).length &&
        await page.locator('.jd-item[data-status="preparation"] .jd-submit').count() === 0);
      await page.locator('[data-journal-status-filter="preparation"]').click();
      record(locale + ' directory: preparation filter', await page.locator('.jd-item:not([data-off])').count() === catalogue.filter(journal => !active(journal)).length);
      for (const slug of new Set(catalogue.map(journal => journal.imprint))) {
        const titles = catalogue.filter(journal => journal.imprint === slug);
        const expected = titles.filter(journal => active(journal) && journal.submissionUrl).map(journal => journal.slug).sort();
        response = await page.goto(root + '/imprints/' + slug + '/journals/', { waitUntil: 'domcontentloaded' });
        const journalLinks = await page.locator('[data-imprint-submit]').evaluateAll(links => links.map(link => link.dataset.imprintSubmit).sort());
        record(locale + ' ' + slug + ' journals: status and submission eligibility',
          Boolean(response?.ok()) &&
          await page.locator('[data-journal-status="preparation"]').count() === titles.filter(journal => !active(journal)).length &&
          JSON.stringify(journalLinks) === JSON.stringify(expected));
        response = await page.goto(root + '/imprints/' + slug + '/for-authors/', { waitUntil: 'domcontentloaded' });
        const authorLinks = await page.locator('[data-imprint-author-submit]').evaluateAll(links => links.map(link => link.dataset.imprintAuthorSubmit).sort());
        record(locale + ' ' + slug + ' authors: only active submission links',
          Boolean(response?.ok()) && JSON.stringify(authorLinks) === JSON.stringify(expected));
        if (locale === 'ar') {
          record('ar ' + slug + ' authors: active-journal guidance', (await page.locator('main').textContent()).includes('اختر دورية نشطة'));
        }
      }
      response = await page.goto(root + '/books/', { waitUntil: 'domcontentloaded' });
      record(locale + ' books: seven formats and revised thesis category',
        Boolean(response?.ok()) && await page.locator('.bk-stack > li').count() === 7 &&
        (await page.locator('main').textContent()).includes(thesis));
      response = await page.goto(root + '/search/', { waitUntil: 'domcontentloaded' });
      await page.locator('[data-search-input]').fill(preparation);
      await page.locator('.search-result__meta').filter({ hasText: preparation }).first().waitFor({ state: 'visible', timeout: 10000 });
      record(locale + ' search: localised preparation status', Boolean(response?.ok()));
      if (locale === 'ar') {
        for (const [path, marker] of [
          ['/standards/editorial/', 'التمييز بين المراجعة التحريرية والتحكيم الخارجي'],
          ['/standards/ethics/', 'السجل الببليوغرافي ظاهرين'],
          ['/standards/open-access/', 'المتاح للقراءة مجانًا فقط'],
          ['/privacy/', 'خدمات الأطراف الثالثة'],
          ['/infrastructure/', 'لا يشكّل إدراجها في هذه الصفحة دليلًا'],
          ['/standards/research-assessment/', 'Panorama Open Scholarly Index (POSI)'],
          ['/about/logo/', '25 ملم'],
          ['/news/', 'عدد مصادر الإعلانات'],
        ]) {
          response = await page.goto(root + path, { waitUntil: 'domcontentloaded' });
          record('ar policy parity: ' + path, Boolean(response?.ok()) && (await page.locator('main').textContent()).includes(marker));
        }
        record('ar document direction', await page.locator('html').getAttribute('dir') === 'rtl');
        response = await page.goto(root + '/infrastructure/', { waitUntil: 'domcontentloaded' });
        const infrastructureText = await page.locator('main').textContent();
        record('ar infrastructure: three Group platforms and differentiated DOI routes', Boolean(response?.ok()) && await page.locator('.nf-platforms a').count() === 3 && ['Crossref', 'Zenodo', 'DataCite', 'ليس شبكة لحفظ الدوريات كاملة'].every(marker => (infrastructureText ?? '').includes(marker)));
      }
    }
    await page.close();
  }

  // ---- Footer: major internal links resolve ----
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    const hrefs = await page.locator('.site-footer a[href^="/"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    const uniqueHrefs = [...new Set(hrefs)];
    for (const href of uniqueHrefs) {
      const res = await page.request.get(BASE + href);
      record(`footer link resolves: ${href}`, res.status() < 400, `status=${res.status()}`);
    }
    await page.close();
  }

  // ---- Japanese and Korean infrastructure and policy routes ----
  for (const locale of ['ja', 'ko']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const japanese = locale === 'ja';
    await page.goto(BASE + `/${locale}/infrastructure/`, { waitUntil: 'domcontentloaded' });
    const infra = await page.locator('main').textContent();
    const markers = japanese
      ? ['Crossref', 'Zenodo', 'DataCite', '個別学術誌の索引収録', '長期保存ネットワークではありません']
      : ['Crossref', 'Zenodo', 'DataCite', '개별 학술지의 색인 등재', '장기 보존 네트워크는 아닙니다'];
    record(`${locale} infrastructure differentiates DOI routes and coverage`, markers.every((marker) => infra?.includes(marker)));
    record(`${locale} infrastructure lists three Group platforms`, await page.locator('.nf-platforms a').count() === 3);
    const doiLink = page.locator('#doi a[href="/' + locale + '/standards/doi-policy/"]');
    await doiLink.click();
    await page.waitForURL('**/' + locale + '/standards/doi-policy/');
    const doiCopy = await page.locator('main').textContent();
    record(`${locale} DOI policy clarifies linked notices`, doiCopy?.includes(japanese ? '別個のDOIを一律に付与する必要はなく' : '별도의 DOI를 일률적으로 부여하지 않으며') === true);
    await page.goto(BASE + `/${locale}/standards/research-assessment/`, { waitUntil: 'domcontentloaded' });
    const footer = page.locator('footer.site-footer');
    record(`${locale} footer retains the legal name`, (await footer.textContent())?.includes('Panorama Scholarly Group Limited') === true);
    record(`${locale} privacy link is localised`, (await footer.locator('a[href="/' + locale + '/privacy/"]').textContent())?.trim() === (japanese ? 'プライバシーポリシー' : '개인정보 처리방침'));
    if (japanese) record('Japanese footer uses rights reservation rather than a blanket reuse prohibition', (await footer.textContent())?.includes('すべての権利を留保します。') === true);
    const dora = await page.locator('main').textContent();
    record(`${locale} DORA statement covers POSI and non-accreditation`, Boolean(dora?.includes('POSI') && dora.includes(japanese ? '認証機関でもありません' : '인증 기관이 아니며')));
    await page.close();
  }

  await teardown({ server, browser });

  const failed = checks.filter((c) => !c.pass);
  console.log(`Ran ${checks.length} interaction checks.`);
  for (const c of checks) {
    console.log(`  ${c.pass ? 'PASS' : 'FAIL'} - ${c.name}${c.detail ? ' (' + c.detail + ')' : ''}`);
  }
  if (failed.length) {
    console.log(`\n${failed.length} check(s) FAILED.`);
  } else {
    console.log('\nAll interaction checks PASSED.');
  }
  process.exit(failed.length === 0 ? 0 : 1);
}

main();
