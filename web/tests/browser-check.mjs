// Real-browser QA per project brief §30/§36. Not a Playwright Test
// Runner suite (that dependency isn't installed and this shouldn't add
// one just for this) -- uses the `playwright` driver package directly
// against a built-and-previewed static site.
//
// Checks, per route/width:
//   - page loads (HTTP 200, no thrown navigation error)
//   - no horizontal overflow (scrollWidth > clientWidth on <html>)
//   - no runtime console errors or page errors
//
// The homepage gets the full responsive sweep from project brief §30
// (320/360/390/430/768/1024/1280/1440/1728/1920); every other route
// gets the three reference widths (390/768/1440) for regression
// coverage without an unnecessarily long run.
//
// Usage: node tests/browser-check.mjs (run after `npm run build`; it
// starts and stops its own `astro preview` server on port 4321).

import { setup, teardown, BASE } from './_helpers.mjs';
import { readFile } from 'node:fs/promises';

const catalogue = JSON.parse(await readFile(new URL('../src/data/journals.json', import.meta.url), 'utf8'));
const programme = catalogue.filter((journal) => journal.status === 'active' || journal.status === 'forthcoming');
const hasIssn = (journal) => Boolean(journal.issn?.trim() || journal.eissn?.trim());
if (programme.some((journal) => journal.status !== (hasIssn(journal) ? 'active' : 'forthcoming'))) {
  throw new Error('Journal catalogue status must match the assigned-ISSN rule');
}
if (catalogue.some((journal) => journal.status === 'retired' || journal.status === 'archived')) {
  throw new Error('Retired or archived titles must not be retained in the public journal catalogue');
}
const activeCount = programme.filter(hasIssn).length;
const preparationCount = programme.length - activeCount;

const ROUTES = [
  '/',
  '/publishing/',
  '/journals/',
  '/imprints/',
  '/imprints/ridgeline/',
  '/imprints/health-nexus/',
  '/imprints/health-nexus/journals/',
  '/imprints/health-nexus/research/',
  '/imprints/health-nexus/for-authors/',
  '/imprints/health-nexus/about/',
  '/imprints/ridgeline/journals/',
  '/imprints/ridgeline/research/',
  '/imprints/ridgeline/for-authors/',
  '/imprints/ridgeline/about/',
  '/imprints/verdant-science/',
  '/imprints/verdant-science/journals/',
  '/imprints/verdant-science/research/',
  '/imprints/verdant-science/for-authors/',
  '/imprints/verdant-science/about/',
  '/imprints/charter/',
  '/imprints/charter/journals/',
  '/imprints/charter/research/',
  '/imprints/charter/for-authors/',
  '/imprints/charter/about/',
  '/imprints/threnody/',
  '/imprints/threnody/journals/',
  '/imprints/threnody/research/',
  '/imprints/threnody/for-authors/',
  '/imprints/threnody/about/',
  '/books/',
  '/research/',
  '/infrastructure/',
  '/standards/',
  '/standards/ethics/',
  '/standards/editorial/',
  '/standards/open-access/',
  '/standards/research-assessment/',
  '/standards/doi-policy/',
  '/accessibility/',
  '/news/',
  '/news/website-ui-update/',
  '/news/dora-signatory-2026/',
  '/about/',
  '/about/contact/',
  '/about/governance/',
  '/about/partnerships/',
  '/about/logo/',
  '/privacy/',
  '/terms/',
  '/search/',
  '/specimen/typography/',
  '/specimen/color/',
  '/specimen/spacing/',
  '/specimen/grid/',
];
const CHINESE_ROUTES = ['zh-hans', 'zh-hant'].flatMap((locale) =>
  ['/', '/journals/', '/publishing/', '/imprints/', '/research/', '/about/governance/', '/about/', '/about/contact/', '/about/partnerships/', '/books/', '/infrastructure/', '/standards/', '/standards/research-assessment/', '/standards/editorial/', '/standards/ethics/', '/standards/open-access/', '/standards/doi-policy/', '/privacy/', '/terms/', '/accessibility/', '/search/',
    ...['ridgeline', 'health-nexus', 'verdant-science', 'charter', 'threnody'].flatMap((imprint) => [`/imprints/${imprint}/`, `/imprints/${imprint}/journals/`, `/imprints/${imprint}/research/`, `/imprints/${imprint}/for-authors/`, `/imprints/${imprint}/about/`])]
    .map((route) => `/${locale}${route}`));
ROUTES.push(...CHINESE_ROUTES);
const JA_KO_ROUTES = ['ja', 'ko'].flatMap((locale) =>
  ['/', '/journals/', '/publishing/', '/imprints/', '/imprints/verdant-science/journals/', '/imprints/verdant-science/research/', '/imprints/verdant-science/for-authors/']
    .map((route) => `/${locale}${route}`));
ROUTES.push(...JA_KO_ROUTES);
const DE_FR_IMPRINTS = ['ridgeline', 'health-nexus', 'verdant-science', 'charter', 'threnody'];
const DE_FR_ROUTES = ['de', 'fr'].flatMap((locale) =>
  ['/', '/journals/', '/publishing/', '/imprints/', '/search/', '/books/', '/infrastructure/', '/privacy/', '/terms/', '/accessibility/', '/about/logo/', '/news/', '/news/dora-signatory-2026/', '/news/website-ui-update/', ...DE_FR_IMPRINTS.flatMap((imprint) => [`/imprints/${imprint}/journals/`, `/imprints/${imprint}/for-authors/`])]
    .map((route) => `/${locale}${route}`));
ROUTES.push(...DE_FR_ROUTES);
const DEFAULT_WIDTHS = [390, 768, 1440];
const HOMEPAGE_WIDTHS = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1728, 1920];

async function main() {
  const { server, browser, usedFallback } = await setup();
  if (usedFallback) {
    console.log(`Note: falling back to cached Chromium build not matching this Playwright version's pin: ${usedFallback}`);
  }

  const results = [];

  for (const route of ROUTES) {
    const chinese = route.match(/^\/(zh-hans|zh-hant)(\/.*)$/);
    const jaKo = route.match(/^\/(ja|ko)(\/.*)$/);
    const deFr = route.match(/^\/(de|fr)(\/.*)$/);
    const widths = deFr ? [390] : jaKo ? [390, 1440] : chinese ? (/^\/imprints\/[^/]+\/(journals|research|for-authors|about)\/$/.test(chinese[2]) ? [390] : [390, 1440]) : route === '/' ? HOMEPAGE_WIDTHS : DEFAULT_WIDTHS;
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      // Fail a missing locator promptly rather than waiting for the CI job timeout.
      page.setDefaultTimeout(10000);
      const consoleErrors = [];
      const pageErrors = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => pageErrors.push(String(err)));

      let status = null;
      let overflow = null;
      let navError = null;
      try {
        const response = await page.goto(BASE + route, { waitUntil: 'networkidle', timeout: 15000 });
        status = response ? response.status() : null;
        if (!route.startsWith('/specimen/')) {
          const footerLocator = page.locator('footer.site-footer, footer.imprint-footer');
          if (await footerLocator.count() !== 1) throw new Error(`Expected one group or imprint footer: ${route}`);
          const footer = await footerLocator.textContent({ timeout: 5000 });
          if (!footer?.includes(chinese ? '全景學術集團有限公司' : 'Panorama Scholarly Group Limited')) throw new Error(`Incorrect legal name in footer: ${route}`);
        }
        if (deFr) {
          const [, locale, canonical] = deFr;
          const german = locale === 'de';
          const summaryFor = (active, preparation, full = false) => german
            ? `${active} ${full ? (active === 1 ? 'laufende Zeitschrift' : 'laufende Zeitschriften') : 'laufend'} · ${preparation} in Vorbereitung`
            : `${active} ${full ? (active === 1 ? 'revue en activité' : 'revues en activité') : 'en activité'} · ${preparation} en préparation`;
          if (canonical === '/' || canonical === '/publishing/') {
            const selector = canonical === '/' ? '.featured__summary' : '.pb-ledger__summary';
            if ((await page.locator(selector).textContent())?.trim() !== summaryFor(activeCount, preparationCount, true)) throw new Error('DE/FR programme summary differs from ISSN data');
          }
          if (canonical === '/journals/') {
            if ((await page.locator('.jd-summary').textContent())?.trim() !== summaryFor(activeCount, preparationCount) ||
                await page.locator('.jd-item[data-status="active"]').count() !== activeCount ||
                await page.locator('.jd-item[data-status="preparation"]').count() !== preparationCount ||
                await page.locator('.jd-item[data-status="preparation"] .jd-submit').count() !== 0) throw new Error('DE/FR journal status differs from ISSN data');
            await page.locator('[data-journal-status-filter="preparation"]').click();
            if (await page.locator('.jd-item:not([data-off])').count() !== preparationCount) throw new Error('DE/FR preparation filter failed');
          }
          if (canonical === '/imprints/') {
            for (const slug of DE_FR_IMPRINTS) {
              const titles = programme.filter((journal) => journal.imprint === slug);
              const active = titles.filter(hasIssn).length;
              if ((await page.locator(`[data-imprint-summary="${slug}"]`).textContent())?.trim() !== summaryFor(active, titles.length - active)) throw new Error('DE/FR imprint overview summary differs from ISSN data');
            }
          }
          const imprintRoute = canonical.match(/^\/imprints\/([^/]+)\/(journals|for-authors)\/$/);
          if (imprintRoute) {
            const [, slug, section] = imprintRoute;
            const titles = programme.filter((journal) => journal.imprint === slug);
            const active = titles.filter(hasIssn);
            const expected = active.filter((journal) => journal.submissionUrl).map((journal) => journal.slug).sort();
            if (section === 'journals') {
              if ((await page.locator(`[data-imprint-summary="${slug}"]`).textContent())?.trim() !== summaryFor(active.length, titles.length - active.length) ||
                  await page.locator('[data-journal-status="active"]').count() !== active.length ||
                  await page.locator('[data-journal-status="preparation"]').count() !== titles.length - active.length) throw new Error('DE/FR imprint journal status differs from ISSN data');
              const actual = await page.locator('[data-imprint-submit]').evaluateAll((links) => links.map((link) => link.dataset.imprintSubmit).sort());
              if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error('DE/FR imprint journal submission links differ from ISSN data');
            } else {
              const actual = await page.locator('[data-imprint-author-submit]').evaluateAll((links) => links.map((link) => link.dataset.imprintAuthorSubmit).sort());
              if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error('DE/FR author links differ from active journal data');
            }
          }
          if (['/privacy/', '/terms/', '/accessibility/', '/about/logo/', '/books/', '/infrastructure/'].includes(canonical)) {
            const content = await page.locator('main').innerText();
            const expected = {
              '/privacy/': german ? ['Anfrageprotokollen', 'gesonderten Suchdienst'] : ['journaux de requêtes', 'service de recherche distinct'],
              '/terms/': german ? ['Plattformen der Gruppe', 'Websites Dritter'] : ['plateformes du groupe', 'sites tiers'],
              '/accessibility/': german ? ['Stufe AA ist unser Gestaltungsziel', 'keine unabhängige Zertifizierung'] : ['objectif de conception', 'certification indépendante'],
              '/about/logo/': german ? ['SVG-Vektordateien', 'PNG-Rasterdateien', '96 px', '25 mm'] : ['fichiers vectoriels SVG', 'images matricielles PNG', '96 px', '25 mm'],
              '/books/': german ? ['Tagungsbände', 'Dissertationen', 'endgültige Freigabe'] : ['Actes de colloques', 'thèses de doctorat', 'approbation finale'],
              '/infrastructure/': german ? ['10.63802', 'DataCite', 'Repositoriumseintrag'] : ['10.63802', 'DataCite', 'notice de dépôt'],
            }[canonical];
            if (expected.some((phrase) => !content.includes(phrase))) throw new Error(`DE/FR translated policy or auxiliary copy missing: ${route}`);
          }
          if (canonical === '/search/') {
            const label = german ? 'In Vorbereitung' : 'En préparation';
            await page.locator('[data-search-input]').fill(label);
            await page.locator('.search-result__meta').filter({ hasText: label }).first().waitFor({ state: 'visible', timeout: 10000 });
          }
        }
        if (jaKo) {
          const [, locale, canonical] = jaKo;
          const japanese = locale === 'ja';
          const summaryFor = (active, preparation) => japanese
            ? `刊行中 ${active}誌 · 創刊準備中 ${preparation}誌`
            : `발간 중 ${active}종 · 창간 준비 중 ${preparation}종`;
          const titles = programme.filter((j) => j.imprint === 'verdant-science');
          const activeTitles = titles.filter(hasIssn);
          if (canonical === '/' || canonical === '/publishing/') {
            const selector = canonical === '/' ? '.featured__summary' : '.pb-ledger__summary';
            if ((await page.locator(selector).textContent())?.trim() !== summaryFor(activeCount, preparationCount)) throw new Error('JA/KO programme summary differs from ISSN data');
          }
          if (canonical === '/journals/') {
            if (await page.locator('.jd-item[data-status="active"]').count() !== activeCount ||
                await page.locator('.jd-item[data-status="preparation"]').count() !== preparationCount ||
                await page.locator('.jd-item[data-status="preparation"] .jd-submit').count() !== 0) throw new Error('JA/KO journal status differs from ISSN data');
          }
          if (canonical.endsWith('/verdant-science/journals/')) {
            if ((await page.locator('[data-imprint-summary="verdant-science"]').textContent())?.trim() !== summaryFor(activeTitles.length, titles.length - activeTitles.length) ||
                await page.locator('[data-journal-status="preparation"]').count() !== titles.length - activeTitles.length ||
                await page.locator('[data-imprint-submit]').count() !== activeTitles.filter((j) => j.submissionUrl).length) throw new Error('JA/KO Verdant journal status differs from ISSN data');
          }
          if (canonical.endsWith('/verdant-science/for-authors/')) {
            const actual = await page.locator('[data-imprint-author-submit]').evaluateAll((links) => links.map((link) => link.dataset.imprintAuthorSubmit).sort());
            const expected = activeTitles.filter((j) => j.submissionUrl).map((j) => j.slug).sort();
            if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error('JA/KO Verdant author links differ from active journal data');
          }
        }
        if (chinese) {
          const [, locale, canonical] = chinese;
          const traditional = locale === 'zh-hant';
          const activeLabel = traditional ? '營運中' : '运营中';
          const preparationLabel = traditional ? '籌備中' : '筹备中';
          const unit = traditional ? '種' : '种';
          const summary = `${activeCount} ${unit}${activeLabel} · ${preparationCount} ${unit}${preparationLabel}`;
          if (await page.locator('main').count() !== 1) throw new Error('Expected exactly one main landmark');
          const mainText = await page.locator('main').textContent();
          if (mainText?.includes('跨學研究究')) throw new Error('Chinese research typo remains');
          if (canonical === '/' || canonical === '/publishing/') {
            const selector = canonical === '/' ? '.featured__summary' : '.pb-ledger__summary';
            if ((await page.locator(selector).textContent())?.trim() !== summary) throw new Error('Chinese journal summary differs from ISSN data');
          }
          if (canonical === '/journals/') {
            if (await page.locator('.jd-item[data-status="active"]').count() !== activeCount ||
                await page.locator('.jd-item[data-status="preparation"]').count() !== preparationCount ||
                await page.locator('.jd-item[data-status="preparation"] .jd-submit').count() !== 0) {
              throw new Error('Chinese journal directory status or submissions differ from ISSN data');
            }
            await page.locator('[data-journal-status-filter="preparation"]').click();
            if (await page.locator('.jd-item:not([data-off])').count() !== preparationCount) throw new Error('Chinese preparation filter failed');
          }
          if (canonical === '/search/') {
            const indexResponse = await page.request.get(BASE + '/search-index.json');
            if (!indexResponse.ok()) throw new Error('Unable to load the Chinese search index');
            const journalRecords = (await indexResponse.json()).filter((record) => record.type === 'journal');
            if (journalRecords.length !== programme.length) throw new Error('Chinese search index contains duplicate or obsolete journals');
            for (const journal of programme) {
              const record = journalRecords.find((item) => item.url === journal.journalUrl);
              const local = record?.localized?.[locale];
              const label = hasIssn(journal) ? activeLabel : preparationLabel;
              if (!local?.meta?.split(' / ').includes(label) || !local.keywords.includes(label) ||
                  record.title !== journal.title) throw new Error(`Chinese search journal metadata differs from the programme: ${journal.slug}`);
            }
            await page.locator('[data-search-input]').fill(preparationLabel);
            await page.locator('.search-result__meta').filter({ hasText: preparationLabel }).first().waitFor({ state: 'visible', timeout: 10000 });
          }
          if (canonical === '/research/') {
            if (await page.locator('.rs-area h3').count() !== 7 ||
                !mainText?.includes(traditional ? '不具有獨立法人資格' : '不具有独立法人资格') ||
                await page.locator('.rs-charter a').count() !== 1) throw new Error('Chinese Institute charter or research areas missing');
          }
          if (canonical === '/books/' && await page.locator('.bk-shelf__status').count() !== 5) throw new Error('Chinese book statuses missing');
          if (canonical === '/books/' && (await page.locator('.bk-stack li').count() !== 7 ||
              !mainText?.includes(traditional ? '外部專家評審' : '外部专家评审'))) throw new Error('Chinese book scope or assessment pathway missing');
          if (canonical === '/infrastructure/') {
            const platforms = await page.locator('.nf-platforms a').count();
            if (platforms !== 3 || !mainText?.includes('DataCite') ||
                !mainText.includes(traditional ? '並不等同於整刊保存' : '并不等同于整刊保存') ||
                !mainText.includes(traditional ? '不代表具體期刊已獲索引收錄' : '不代表具体期刊已获索引收录')) throw new Error('Chinese infrastructure disclosure missing');
          }
          if (canonical === '/standards/open-access/' && !mainText?.includes(traditional ? '免費閱讀並不必然等同於開放取用' : '免费阅读并不必然等同于开放获取')) throw new Error('Chinese open-access summary must distinguish free-to-read content');
          if (canonical === '/standards/' && !mainText?.includes(traditional ? '外部審稿人' : '外部审稿人')) throw new Error('Chinese external review distinction missing');
          if (canonical === '/standards/research-assessment/' &&
              (!mainText?.includes('POSI') || !mainText.includes(traditional ? '並非認證標誌' : '并非认证标志'))) throw new Error('Chinese research assessment disclosure missing');
          if (canonical === '/about/' && (!mainText?.includes('全景學術集團有限公司') ||
              !mainText.includes(traditional ? '不具有獨立法人資格' : '不具有独立法人资格') ||
              !mainText.includes(traditional ? '具體期刊的索引收錄' : '具体期刊的索引收录'))) throw new Error('Chinese Group overview distinctions missing');
          if (canonical === '/about/partnerships/') {
            const roles = await page.locator('.pt-cell__kind').allTextContents();
            if (roles.length !== 6 || roles.filter((role) => role.trim() === (traditional ? '學術出版機構' : '学术出版机构')).length !== 3 ||
                !mainText?.includes(traditional ? '授權代表簽署' : '授权代表签署')) throw new Error('Chinese relationship roles or agreement authority missing');
          }
          if (canonical === '/about/contact/' && !mainText?.includes(traditional ? '授權代表簽署' : '授权代表签署')) throw new Error('Chinese contact authority missing');
          const imprint = canonical.match(/^\/imprints\/([^/]+)\/(?:journals\/)?$/)?.[1];
          if (imprint) {
            const titles = programme.filter((j) => j.imprint === imprint);
            if (await page.locator('[data-journal-status="active"]').count() !== titles.filter(hasIssn).length ||
                await page.locator('[data-journal-status="preparation"]').count() !== titles.filter((j) => !hasIssn(j)).length) throw new Error('Chinese imprint status missing');
            if (canonical.endsWith('/journals/') && await page.locator('[data-imprint-submit]').count() !== titles.filter((j) => hasIssn(j) && j.submissionUrl).length) throw new Error('Chinese imprint submission links differ from active titles');
          }
        }
        if (route === '/') {
          const summary = await page.locator('.featured__summary').textContent();
          const expectedSummary = `${activeCount} ${activeCount === 1 ? 'active journal' : 'active journals'} · ${preparationCount} in preparation`;
          if (summary?.trim() !== expectedSummary) throw new Error(`Incorrect homepage journal summary: ${summary}`);
          const expected = programme.filter((j) => j.cover).map((j) => hasIssn(j)
            ? `Active · ISSN ${j.issn?.trim() || j.eissn?.trim()}` : 'In preparation').sort();
          const actual = (await page.locator('.marquee--covers .marquee__group:not([aria-hidden="true"]) .marquee__status').allTextContents()).map((label) => label.trim()).sort();
          if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error('Homepage journal status labels do not match the ISSN records');
        }
        if (route === '/publishing/') {
          const summary = (await page.locator('.pb-ledger__summary').textContent())?.replace(/\s+/g, ' ').trim();
          const expectedSummary = `${activeCount} ${activeCount === 1 ? 'active journal' : 'active journals'} · ${preparationCount} in preparation`;
          if (summary !== expectedSummary) throw new Error(`Incorrect publishing journal summary: ${summary}`);
          for (const imprint of new Set(programme.map((j) => j.imprint))) {
            const journals = programme.filter((j) => j.imprint === imprint);
            const active = journals.filter(hasIssn).length;
            const labels = await page.locator(`[data-imprint-status="${imprint}"] span`).allTextContents();
            const expected = [`${active} active`, `${journals.length - active} in preparation`];
            if (JSON.stringify(labels.map((t) => t.trim())) !== JSON.stringify(expected)) throw new Error(`Incorrect imprint status: ${imprint}`);
          }
        }
        if (route === '/journals/') {
          const active = page.locator('.jd-item[data-status="active"]');
          const preparation = page.locator('.jd-item[data-status="preparation"]');
          if (await active.count() !== activeCount || await preparation.count() !== preparationCount) throw new Error('Journal directory counts do not match ISSN records');
          if (await preparation.locator('.jd-submit').count() !== 0) throw new Error('A journal in preparation has a submission link');
          if (await active.locator('.jd-submit').count() !== programme.filter((j) => hasIssn(j) && j.submissionUrl).length) throw new Error('Incorrect active journal submission links');
          await page.locator('[data-journal-status-filter="preparation"]').click();
          if (await page.locator('.jd-item:not([data-off])').count() !== preparationCount) throw new Error('Preparation filter does not match journal records');
          const imprint = programme.find((j) => !hasIssn(j))?.imprint;
          if (imprint) {
            await page.locator(`[data-journal-filter="${imprint}"]`).click();
            if (await page.locator('.jd-item:not([data-off])').count() !== programme.filter((j) => j.imprint === imprint && !hasIssn(j)).length) throw new Error('Combined journal filters do not match journal records');
            await page.locator('[data-journal-filter=""]').click();
          }
          await page.locator('[data-journal-status-filter="active"]').click();
          if (await page.locator('.jd-item:not([data-off])').count() !== activeCount) throw new Error('Active filter does not match journal records');
          await page.locator('[data-journal-status-filter=""]').click();
        }
        if (route === '/imprints/') {
          for (const imprint of new Set(programme.map((j) => j.imprint))) {
            const titles = programme.filter((j) => j.imprint === imprint);
            const active = titles.filter(hasIssn).length;
            const summary = (await page.locator(`[data-imprint-summary="${imprint}"]`).textContent())?.trim();
            if (summary !== `${active} active · ${titles.length - active} in preparation`) throw new Error(`Incorrect imprint overview count: ${imprint}`);
          }
        }
        const imprintMatch = route.match(/^\/imprints\/([^/]+)\/(journals\/|for-authors\/)?$/);
        if (imprintMatch) {
          const [, imprint, section] = imprintMatch;
          const titles = programme.filter((j) => j.imprint === imprint);
          const active = titles.filter(hasIssn);
          const submissions = active.filter((j) => j.submissionUrl);
          if (section !== 'for-authors/') {
            if (await page.locator('[data-journal-status="active"]').count() !== active.length ||
                await page.locator('[data-journal-status="preparation"]').count() !== titles.length - active.length) {
              throw new Error(`Incorrect journal status labels for ${route}`);
            }
          }
          if (section === 'journals/' || section === 'for-authors/') {
            const attr = section === 'journals/' ? 'data-imprint-submit' : 'data-imprint-author-submit';
            const actual = await page.locator(`[${attr}]`).evaluateAll((links, name) => links.map((link) => link.getAttribute(name)).sort(), attr);
            const expected = submissions.map((j) => j.slug).sort();
            if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(`Incorrect submission links for ${route}`);
          }
        }
        if (route === '/about/') {
          const main = await page.locator('main').textContent();
          if (!main?.includes('Panorama Scholarly Group Limited') || !main.includes('without separate legal personality') || !main.includes('journal-level indexing')) {
            throw new Error('About copy must distinguish the legal entity, Institute and external services');
          }
        }
        if (route === '/about/governance/') {
          const main = await page.locator('main').textContent();
          if (!main?.includes('independent academic judgement') || !main.includes('without separate legal personality') ||
              await page.locator('main a[href="https://research.panorama-sg.com/charter/"]').count() !== 1) {
            throw new Error('Governance copy must reflect the Institute charter');
          }
        }
        if (route === '/about/partnerships/') {
          const main = await page.locator('main').textContent();
          const roles = await page.locator('.pt-cell__kind').allTextContents();
          if (!main?.includes('journal-level indexing') || !main.includes('authorised representative of Panorama Scholarly Group Limited') ||
              roles.filter((role) => role.trim() === 'Academic publishing organisation').length !== 3 ||
              roles.length !== 6) {
            throw new Error('Partnership copy must distinguish organisations from external services');
          }
        }
        if (route === '/about/contact/') {
          const main = await page.locator('main').textContent();
          if (!main?.includes('What to include in your enquiry') || !main.includes('authorised representative')) {
            throw new Error('Contact copy must identify enquiry and agreement routes');
          }
        }
        if (route === '/about/logo/') {
          const main = await page.locator('main').textContent();
          if (!main?.includes('96 px on screen or 25 mm in print') || !main.includes('official Chinese legal name')) {
            throw new Error('Logo guidelines must preserve dimensions and distinguish the wordmark from the legal name');
          }
        }
        if (route === '/research/') {
          const hero = await page.locator('.rs-hero__copy').textContent();
          const governance = await page.locator('.rs-statement').textContent();
          const principles = await page.locator('.rs-principles').textContent();
          const expectedFields = ["Scholarly Publishing Studies","Scholarly Indexing and Evaluation","Policy and Social Research","AI and Future Society","Education and Learning Research","Arts, Culture and Embodiment","Health and Medical Research"];
          const fields = await page.locator('.rs-area h3').allTextContents();
          if (!hero?.includes('Panorama Research Institute') || !hero.includes('without separate legal personality') ||
              !governance?.includes('Not a separate legal entity') || !principles?.includes('independent academic judgement') ||
              JSON.stringify(fields.map((field) => field.trim())) !== JSON.stringify(expectedFields) ||
              await page.locator('.rs-charter a[href="https://research.panorama-sg.com/charter/"]').count() !== 1) {
            throw new Error('Research Institute descriptions do not match Charter v1.2');
          }
        }
        if (route === '/books/') {
          const hero = await page.locator('.bk-hero__copy').textContent();
          const authors = await page.locator('.bk-door--authors').textContent();
          const statuses = await page.locator('.bk-shelf__status').allTextContents();
          const bookLinks = await page.locator('.bk-shelf a').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
          const expectedBookLinks = [
            'chan-buddhism-sinicization-collected-essays-cn', 'weight-of-institutions',
            'china-development-strategy-policy-practice-cn', 'chinese-bureaucratic-politics-study-tc',
            'century-of-reform-modern-china-1912-2022'
          ].map((slug) => `https://books.panorama-sg.com/books/${slug}/`);
          if (!hero?.includes('Panorama Scholarly Group Limited') || !authors?.includes('external expert review where appropriate') ||
              JSON.stringify(statuses) !== JSON.stringify(['Published', 'Forthcoming', 'Forthcoming', 'Forthcoming', 'Forthcoming']) ||
              JSON.stringify(bookLinks) !== JSON.stringify(expectedBookLinks) ||
              await page.locator('.bk-hero a[href="https://books.panorama-sg.com/books/"]').count() !== 1 ||
              await page.locator('.bk-hero a[href="https://books.panorama-sg.com/for-authors/"]').count() !== 1 ||
              await page.locator('.bk-stack li').count() !== 7) {
            throw new Error('Books page does not match the verified catalogue, publishing scope or author guidance');
          }
        }
        if (route === '/infrastructure/') {
          const intro = await page.locator('.nf-intro').first().textContent();
          const doi = await page.locator('.nf-doi').textContent();
          const preservation = await page.locator('.nf-vault').textContent();
          const platforms = await page.locator('.nf-platforms a').evaluateAll((links) => links.map((link) => link.getAttribute('href')).sort());
          const expectedPlatforms = ['https://credentials.panorama-sg.com', 'https://posi.panorama-sg.com', 'https://profiles.panorama-sg.com'];
          if (!intro?.includes('does not establish journal-level indexing') ||
              !doi?.includes('Crossref') || !doi.includes('Zenodo') || !doi.includes('DataCite') ||
              doi.includes('Every DOI resolves') || !preservation?.includes('PKP Preservation Network (PKP PN)') ||
              !preservation.includes('not equivalent to full-journal preservation') ||
              JSON.stringify(platforms) !== JSON.stringify(expectedPlatforms)) {
            throw new Error('Infrastructure claims or platform links do not match the reviewed English copy');
          }
        }
        if (route === '/news/') {
          const mast = await page.locator('.np-mast').textContent();
          const featuredDate = await page.locator('.np-mast time').textContent().catch(() => null);
          if (!mast?.includes('announcement source') || (featuredDate && !/^\s*\d{1,2} [A-Za-z]{3} \d{4}\s*$/.test(featuredDate))) {
            throw new Error('Announcement summary or British date format is incorrect');
          }
        }
        if (route === '/news/website-ui-update/' || route === '/news/dora-signatory-2026/') {
          const publicationDate = await page.locator('.ann-by time').textContent();
          const expectedDate = route.includes('website-ui-update') ? '15 September 2026' : '19 September 2026';
          if (publicationDate?.trim() !== expectedDate) throw new Error('Historical announcement date is not in British format');
          if (route.includes('dora-signatory') && !(await page.locator('.ann-body').textContent())?.includes('organisational signatory')) {
            throw new Error('DORA announcement should use British English');
          }
        }
        if (route === '/search/') {
          const indexResponse = await page.request.get(BASE + '/search-index.json');
          if (!indexResponse.ok()) throw new Error('Unable to load the public search index');
          const journalRecords = (await indexResponse.json()).filter((record) => record.type === 'journal');
          if (journalRecords.length !== programme.length) throw new Error('Search index journal count differs from the current programme');
          for (const journal of programme) {
            const record = journalRecords.find((item) => item.url === journal.journalUrl);
            const label = hasIssn(journal) ? 'Active' : 'In preparation';
            if (!record?.meta?.split(' / ').includes(label)) throw new Error(`Incorrect journal status in search index: ${journal.slug}`);
          }
          const main = await page.locator('main').textContent();
          if (!main?.includes('Search the scholarly catalogue') || !main.includes('Enter a search term to begin.')) {
            throw new Error('Search copy must describe the catalogue and clear search instructions');
          }
        }
        const reviewedPolicyText = {
          '/standards/': ['appoint external reviewers where required', 'organisational signatory to DORA'],
          '/standards/editorial/': ['Distinguish editorial review from external peer review', 'does not necessarily require its own DOI', 'does not constitute membership'],
          '/standards/ethics/': ['do not imply COPE membership', 'The original publication remains identifiable'],
          '/standards/open-access/': ['not necessarily open access', 'copyright exceptions and limitations remain unaffected'],
          '/standards/research-assessment/': ['Panorama Scholarly Group Limited is an organisational signatory', 'Panorama Open Scholarly Index (POSI)', 'not a regulator or accreditation body'],
          '/standards/doi-policy/': ['A separate DOI is not automatically required', 'article processing charge (APC)'],
          '/accessibility/': ['Level AA is our design target, not a claim of full conformance'],
          '/privacy/': ['Panorama Scholarly Group Limited', 'request logs if that URL is accessed', 'Account-free access'],
          '/terms/': ['Panorama Scholarly Group Limited', 'separately managed Group platforms', 'Third-party websites operate under the responsibility of their respective operators'],
        };
        if (reviewedPolicyText[route]) {
          const policyText = await page.locator('main').textContent();
          if (reviewedPolicyText[route].some((phrase) => !policyText?.includes(phrase))) {
            throw new Error(`Missing reviewed English policy clarification: ${route}`);
          }
        }
        overflow = await page.evaluate(() => {
          const doc = document.documentElement;
          return doc.scrollWidth - doc.clientWidth;
        });
      } catch (err) {
        navError = String(err);
      }

      results.push({ route, width, status, overflow, consoleErrors, pageErrors, navError });
      await page.close();
    }
  }

  await teardown({ server, browser });

  const failures = results.filter(
    (r) => r.navError || (r.status && r.status >= 400) || (r.overflow ?? 0) > 0 || r.consoleErrors.length || r.pageErrors.length
  );

  console.log(`Checked ${results.length} (route x width) combinations across ${ROUTES.length} routes.`);
  if (failures.length === 0) {
    console.log('PASS: no navigation errors, no HTTP >=400, no horizontal overflow, no console/page errors.');
  } else {
    console.log(`FAIL: ${failures.length} problem(s) found:`);
    for (const f of failures) {
      console.log(`  ${f.route} @ ${f.width}px -> status=${f.status} overflow=${f.overflow}px navError=${f.navError ?? 'none'} consoleErrors=${JSON.stringify(f.consoleErrors)} pageErrors=${JSON.stringify(f.pageErrors)}`);
    }
  }

  process.exit(failures.length === 0 ? 0 : 1);
}

main();
