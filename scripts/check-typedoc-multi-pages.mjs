import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const base = new URL(process.argv[2] ?? 'http://127.0.0.1:4173/api/');
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const api = page.locator('body > tp-markup-multi-pages');
  const article = api.locator('[data-role="content"] .tp-api-page').first();
  const classPath = 'classes/components_sudoku.TpSudoku.html';
  await page.goto(new URL('../index.html#/components/callout/index.md', base).href);
  await page.getByRole('radio', { name: 'API', exact: true }).first().check();
  const frame = page.locator('.tp-component-viewer-api > iframe').first();
  const embedded = frame.contentFrame();
  await embedded.getByRole('heading', { name: 'Class TpCallout', exact: true }).waitFor();
  await embedded.getByRole('link', { name: 'Method closeCallout', exact: true }).click();
  const destination = embedded.locator('h3#closecallout');
  await destination.waitFor();
  await page.waitForFunction(() => {
    const frame = document.querySelector('.tp-component-viewer-api > iframe');
    const heading = frame?.contentDocument?.querySelector('h3#closecallout');
    if (!heading?.getClientRects().length) return false;
    const rect = heading.getBoundingClientRect();
    const frameTop = frame.getBoundingClientRect().top;
    const pane = heading.closest('main').getBoundingClientRect();
    return Math.abs(rect.top - pane.top) < 2 && frameTop + rect.top >= 0 && frameTop + rect.bottom <= innerHeight;
  });
  await page.goto(new URL(classPath, base).href);
  const accordion = article.locator(':scope > tp-accordion');
  const headers = accordion.locator(':scope > dl > dt');
  await headers.first().waitFor();
  assert.deepEqual(await headers.locator('h2').allTextContents(),
    ['Overview', 'Constructors', 'Properties', 'Accessors', 'Methods', 'Index']);
  assert.deepEqual(await headers.evaluateAll(items => items.map(item => item.getAttribute('aria-expanded'))),
    ['false', 'false', 'false', 'false', 'false', 'true']);
  assert.deepEqual((await accordion.locator(':scope > dl > dd').first().locator('h3').allTextContents())
    .filter(title => /^(Hierarchy|Example$|Component documentation$|From a programming language$|Index$)/.test(title))
    .map(title => title.split(' (')[0]), ['Hierarchy', 'Example', 'Component documentation', 'From a programming language']);
  await article.locator('.tsd-index-panel').getByRole('link', { name: /solve$/ }).click();
  await page.waitForFunction(() => {
    const member = document.querySelector('.tp-api-page h3#solve');
    const pane = member?.closest('main');
    if (!pane || !member.getClientRects().length) return false;
    const rect = member.getBoundingClientRect();
    const viewport = pane.getBoundingClientRect();
    return rect.top >= viewport.top - 1 && rect.bottom <= viewport.bottom;
  });
  await article.locator('#solve').first().waitFor();
  assert.equal(new URL(page.url()).hash, '#/' + classPath + '#solve');
  await article.locator('tp-component-viewer[data-typedoc-doc]').waitFor({ state: 'attached' });
  for (const language of ['javascript', 'ocaml', 'prolog', 'python', 'scheme', 'typescript']) {
    const path = `docs/components/sudoku/examples/languages/${language}.json`;
    const viewer = article.locator(`tp-tabs tp-${language}-viewer[src$="${path}"]`);
    const url = new URL(await viewer.getAttribute('src'), new URL(classPath, base));
    assert.equal(url.href, new URL('../' + path, base).href);
  }
  assert.ok(await article.locator('a[href^="https://github.com/"][href*="#L"]').count());
  await api.getByRole('button', { name: 'Member Visibility' }).click();
  await api.getByLabel('Protected', { exact: true }).check();
  assert.equal(await api.evaluate(el => el.classList.contains('tp-api-hide-protected')), false);
  const callback = article.locator('h3#attributechangedcallback');
  assert.equal((await callback.textContent()).trim(), 'attributeChangedCallback');
  assert.deepEqual(await article.locator('#attributechangedcallback + .tp-api-member-badges > tp-badge[outlined][variant="brand"]').allTextContents(),
    ['protected', 'internal', 'inherited']);
  const inherited = api.locator('tp-dropdown tp-checkbox-list').getByRole('checkbox', { name: 'Inherited' });
  await inherited.uncheck();
  assert.equal(await article.locator('.tsd-is-inherited:visible').count(), 0);
  await inherited.check();
  await api.getByRole('button', { name: 'Member Visibility' }).click();
  await api.getByRole('button', { name: 'Search documentation' }).click();
  await api.getByRole('combobox', { name: 'Search documentation' }).fill('TpYakazu solve');
  await api.getByRole('option', { name: /TpYakazu.*solve/i }).first().click();
  await article.getByRole('heading', { name: 'Class TpYakazu' }).waitFor();
  assert.ok(page.url().endsWith('#solve'));
  await page.goBack();
  await article.getByRole('heading', { name: 'Class TpSudoku' }).waitFor();
  await page.goto(base.href);
  await article.getByRole('heading', { name: 'TP Components', exact: false }).first().waitFor();
  console.log('Verified API cover, direct member links, viewers, visibility, indexed search and browser history.');
} finally {
  await browser.close();
}
