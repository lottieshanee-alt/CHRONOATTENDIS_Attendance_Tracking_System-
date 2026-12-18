import { test, expect } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';

const SCREENSHOT_DIR = path.join(process.cwd(), 'e2e', 'screenshots');
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: '320x568', width: 320, height: 568, coarse: true },
  { name: '360x740', width: 360, height: 740, coarse: true },
  { name: '390x844', width: 390, height: 844, coarse: true },
  { name: '768x1024', width: 768, height: 1024, coarse: true },
  { name: '844x390', width: 844, height: 390, coarse: true },
  { name: '1024x768', width: 1024, height: 768, coarse: false },
  { name: '1280x800', width: 1280, height: 800, coarse: false },
  { name: '1440x900', width: 1440, height: 900, coarse: false },
  { name: '1920x1080', width: 1920, height: 1080, coarse: false },
];

test.describe('Landing Responsive & Visual Density', () => {
  test('RSP-01..09, TAP-01, TYP-01: zero overflow, >=12px text, >=44px tap targets & screenshots', async ({ browser }) => {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        hasTouch: vp.coarse,
      });
      const page = await context.newPage();
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const audit = await page.evaluate((isCoarse) => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const sub12: string[] = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node: Node | null;
        while ((node = walker.nextNode())) {
          if (!node.textContent || !node.textContent.trim()) continue;
          const el = node.parentElement;
          if (!el || el.classList.contains('sr-only')) continue;
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden') continue;
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          if (parseFloat(style.fontSize) < 11.9) {
            sub12.push(`${el.tagName}:${style.fontSize}`);
          }
        }

        const smallTargets: string[] = [];
        if (isCoarse) {
          const els = Array.from(document.querySelectorAll('a, button'));
          for (const el of els) {
            if (el.classList.contains('sr-only')) continue;
            if (el.closest('[aria-hidden="true"]')) continue;
            const style = window.getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden') continue;
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            if (rect.width < 43.5 || rect.height < 43.5) {
              smallTargets.push(`${el.tagName}:${Math.round(rect.width)}x${Math.round(rect.height)}`);
            }
          }
        }

        return { overflow, sub12, smallTargets };
      }, vp.coarse);

      expect(audit.overflow, `Overflow at ${vp.name}`).toBe(false);
      expect(audit.sub12, `Sub-12px text at ${vp.name}: ${audit.sub12.join(', ')}`).toEqual([]);
      expect(audit.smallTargets, `Small tap targets at ${vp.name}: ${audit.smallTargets.join(', ')}`).toEqual([]);

      if (['390x844', '768x1024', '1440x900'].includes(vp.name)) {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, `landing-after-${vp.width}.png`),
          fullPage: false,
        });
      }

      await context.close();
    }
  });
});
