import { test, expect, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const SCREENSHOT_DIR = path.join(process.cwd(), 'e2e', 'screenshots');
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: '320x568', width: 320, height: 568, coarse: true },
  { name: '360x740', width: 360, height: 740, coarse: true },
  { name: '390x844', width: 390, height: 844, coarse: true },
  { name: '430x932', width: 430, height: 932, coarse: true },
  { name: '768x1024', width: 768, height: 1024, coarse: true },
  { name: '1024x768', width: 1024, height: 768, coarse: false },
  { name: '844x390', width: 844, height: 390, coarse: true },
  { name: '1280x800', width: 1280, height: 800, coarse: false },
  { name: '1440x900', width: 1440, height: 900, coarse: false },
  { name: '1920x1080', width: 1920, height: 1080, coarse: false },
];

async function loginAsAdmin(page: Page) {
  await page.goto('/login');
  await page.fill('#username', 'admin');
  await page.fill('#password', 'admin123');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/dashboard', { timeout: 15000 });
  await page.waitForSelector('main', { timeout: 15000 });
}

async function checkNoOverflowAndMinFont(page: Page, label: string) {
  const result = await page.evaluate(() => {
    const overflow = document.documentElement.scrollWidth > window.innerWidth;
    const sub12: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      if (!node.textContent || !node.textContent.trim()) continue;
      const el = node.parentElement;
      if (!el) continue;
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || el.classList.contains('sr-only')) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      const fs = parseFloat(style.fontSize);
      if (fs < 11.9) {
        sub12.push(`${el.tagName}.${el.className.toString().slice(0, 40)}:${fs.toFixed(1)}px`);
      }
    }
    return {
      overflow,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      sub12Count: sub12.length,
      sub12Sample: sub12.slice(0, 5),
    };
  });

  expect(result.overflow, `${label} horizontal overflow (${result.scrollWidth} > ${result.innerWidth})`).toBe(false);
  expect(result.sub12Count, `${label} sub-12px nodes: ${result.sub12Sample.join(', ')}`).toBe(0);
}

async function checkTapTargets(page: Page, label: string) {
  const offenders = await page.evaluate(() => {
    const bad: string[] = [];
    const els = Array.from(document.querySelectorAll('a, button, input, select, textarea'));
    for (const el of els) {
      if (el.classList.contains('sr-only')) continue;
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      if (rect.width < 43.5 || rect.height < 43.5) {
        bad.push(`${el.tagName.toLowerCase()}[${(el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 24)}]:${Math.round(rect.width)}x${Math.round(rect.height)}`);
      }
    }
    return bad;
  });
  expect(offenders, `${label} tap target offenders (<44x44): ${offenders.join(' | ')}`).toEqual([]);
}

test.describe('ChronoAttendis Responsive, Landing & A11y Audit', () => {
  test('Landing word count, height at 390px, and reduced motion', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const metrics = await page.evaluate(() => {
      const main = document.querySelector('main');
      let words = 0;
      if (main) {
        const clone = main.cloneNode(true) as HTMLElement;
        clone.querySelectorAll('[data-scene="true"], [role="img"]').forEach((el) => el.remove());
        words = clone.innerText.trim().split(/\s+/).filter(Boolean).length;
      }
      const height = document.documentElement.scrollHeight;
      const runningAnims = document.getAnimations().filter((a) => a.playState === 'running').length;
      const bodyFs = parseFloat(window.getComputedStyle(document.body).fontSize);
      return { words, height, runningAnims, bodyFs };
    });

    expect(metrics.words, `Landing word count: ${metrics.words}`).toBeLessThan(250);
    expect(metrics.height, `Landing 390px height: ${metrics.height}`).toBeLessThan(5800);
    expect(metrics.runningAnims, 'Reduced motion running animations').toBe(0);
    expect(metrics.bodyFs).toBeGreaterThanOrEqual(16);

    await context.close();
  });

  test('Public routes across all viewports + axe-core + screenshots', async ({ browser }) => {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        hasTouch: vp.coarse,
      });
      const page = await context.newPage();

      for (const route of ['/', '/login', '/privacy', '/terms']) {
        await page.goto(route);
        await page.waitForLoadState('networkidle');
        await checkNoOverflowAndMinFont(page, `${route}@${vp.name}`);
        if (vp.coarse && (route === '/' || route === '/login')) {
          await checkTapTargets(page, `${route}@${vp.name}`);
        }
      }

      if (['320x568', '390x844', '768x1024', '1024x768', '1440x900'].includes(vp.name)) {
        const w = vp.width;
        await page.goto('/');
        await page.waitForLoadState('networkidle');
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, `landing-${w}.png`), fullPage: false });

        await page.goto('/login');
        await page.waitForLoadState('networkidle');
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, `login-${w}.png`), fullPage: false });
      }

      if (vp.name === '390x844' || vp.name === '1440x900') {
        for (const route of ['/', '/login', '/privacy', '/terms']) {
          await page.goto(route);
          await page.waitForLoadState('networkidle');
          const axe = await new AxeBuilder({ page }).analyze();
          const serious = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
          expect(serious, `axe violations on ${route}@${vp.name}: ${JSON.stringify(serious.map((s) => s.id))}`).toEqual([]);
        }
      }

      await context.close();
    }
  });

  test('Dashboard, tabs, dialogs, keyboard & axe-core', async ({ browser }) => {
    test.setTimeout(120000);
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        hasTouch: vp.coarse,
      });
      const page = await context.newPage();
      await loginAsAdmin(page);

      await checkNoOverflowAndMinFont(page, `dashboard@${vp.name}`);

      if (['320x568', '390x844', '768x1024', '1024x768', '1440x900'].includes(vp.name)) {
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, `dashboard-${vp.width}.png`), fullPage: false });
      }

      // Test Scanner Station dialog fits in viewport & Escape closes
      await page.keyboard.press('F9');
      const dialog = page.locator('[role="dialog"]').last();
      await expect(dialog).toBeVisible();
      const box = await dialog.boundingBox();
      expect(box).not.toBeNull();
      if (box) {
        expect(box.height).toBeLessThanOrEqual(vp.height);
        expect(box.width).toBeLessThanOrEqual(vp.width);
      }
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();

      // Switch to Students tab and check overflow + screenshot
      if (vp.width < 1024) {
        await page.click('button[aria-label="Open navigation menu"]');
      }
      await page.getByRole('button', { name: /Students & Cadets/i }).click();
      await checkNoOverflowAndMinFont(page, `students@${vp.name}`);

      if (['320x568', '390x844', '768x1024', '1024x768', '1440x900'].includes(vp.name)) {
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, `students-${vp.width}.png`), fullPage: false });
      }

      if (vp.name === '390x844' || vp.name === '1440x900') {
        const axe = await new AxeBuilder({ page }).analyze();
        const serious = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
        expect(serious, `axe violations on dashboard/students@${vp.name}: ${JSON.stringify(serious.map((s) => s.id))}`).toEqual([]);
      }

      await context.close();
    }
  });
});
