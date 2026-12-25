// Movement and place-keeping, with animations on. Usage: BASE=http://localhost:8123/?demo node tests/motion.cjs
const { chromium } = require(process.env.PW || 'playwright'); const assert = require('node:assert/strict');
(async () => {
  const br = await chromium.launch(), pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })).newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => m.type() === 'error' && errs.push(m.text())); pg.setDefaultTimeout(5000);
  const S = process.env.SHOT, shot = async n => S && pg.screenshot({ path: `${S}/${n}.png` }), y = () => pg.evaluate(() => scrollY), rest = () => pg.waitForTimeout(400);
  await pg.goto(process.env.BASE); await pg.locator('.hero h1').waitFor(); await rest(); await shot('m1');
  await pg.locator('#bottom a', { hasText: 'Talent' }).click(); await rest(); assert.equal(await y(), 0); await shot('m2');
  // back lands where you were; forward opens at the top
  await pg.evaluate(() => scrollTo(0, 700)); const item = pg.locator('.item').nth(5); await item.scrollIntoViewIfNeeded(); const was = await y(); assert.ok(was > 300); await item.click(); await pg.locator('.profile').waitFor(); await rest(); assert.equal(await y(), 0); await pg.goBack(); await pg.locator('.results').waitFor(); await rest(); assert.ok(Math.abs(await y() - was) < 3, `went back to ${await y()}, not ${was}`);
  // filters: fold out, apply without jumping, keep open and keep focus
  await pg.evaluate(() => scrollTo(0, 0)); await pg.getByRole('button', { name: 'Filters' }).click(); await rest(); await shot('m3'); await pg.locator('.filters [name=district]').focus(); await pg.selectOption('.filters [name=district]', 'Colombo'); await rest(); assert.equal(await pg.evaluate(() => document.activeElement.name), 'district'); assert.ok(await pg.locator('.filters.open').count()); assert.equal(await pg.locator('.more .count').innerText(), '1');
  // a quiet refresh leaves the page alone
  await pg.evaluate(() => { document.querySelector('.results').mark = 1; dispatchEvent(new StorageEvent('storage', { key: 'velai_v4' })); }); assert.equal(await pg.evaluate(() => document.querySelector('.results').mark), 1);
  // chat stays where the reader scrolled, sent message goes to the end
  await pg.selectOption('#proto select', { label: 'Nimali Gunasekara' }); await rest(); await shot('m4'); await pg.locator('#bottom a', { hasText: 'Messages' }).click(); await pg.locator('.item').first().click(); await pg.locator('#log').waitFor();
  for (let i = 0; i < 9; i++) { await pg.fill('.say textarea', 'Line ' + i); await pg.getByRole('button', { name: 'Send' }).click(); await pg.waitForFunction(() => document.querySelector('.say textarea').value === ''); }
  await rest(); assert.ok(await pg.evaluate(() => { const l = document.querySelector('#log'); return l.scrollHeight - l.scrollTop - l.clientHeight < 3; })); await shot('m5');
  // dialog and message bar
  await pg.locator('#bottom a', { hasText: 'Home' }).click(); await pg.locator('.item.stack').first().click(); await rest(); await shot('m6'); const o = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert.ok(o <= 0, 'overflow ' + o);
  await pg.locator('#main').getByRole('button', { name: 'Approve and pay' }).click(); await rest(); await shot('m7'); await pg.locator('#ask').getByRole('button', { name: 'Go back' }).click(); await pg.locator('#ask').waitFor({ state: 'hidden' });
  // the slide must never make the page wider than the screen
  const wide = await pg.evaluate(async () => { let w = 0; location.hash = '#/experts'; await new Promise(r => setTimeout(r, 20)); location.hash = document.querySelector('.item').getAttribute('href'); for (let i = 0; i < 20; i++) { await new Promise(requestAnimationFrame); w = Math.max(w, document.documentElement.scrollWidth - innerWidth); } return w; }); assert.ok(wide <= 0, 'slide makes the page wider by ' + wide);
  assert.deepEqual(errs, []); console.log('motion checks passed'); await br.close();
})().catch(e => { console.error(e); process.exit(1); });
