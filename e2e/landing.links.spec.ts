import { test, expect } from '@playwright/test';

test.describe('Landing Links, Images & Console Integrity', () => {
  test('LNK-01, IMG-01, ERR-01: zero dead links, all scenes/images labeled, zero console errors', async ({ page, request }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const linkAudit = await page.evaluate(() => {
      const anchors = Array.from(document.querySelectorAll('a'));
      const hrefs = anchors.map((a) => a.getAttribute('href') || '');
      const missingIds: string[] = [];
      for (const href of hrefs) {
        if (href === '#') missingIds.push('#');
        if (href.startsWith('#') && href.length > 1) {
          const target = document.getElementById(href.slice(1));
          if (!target) missingIds.push(href);
        }
      }

      const imgs = Array.from(document.querySelectorAll('img, [role="img"]'));
      const unlabeled = imgs.filter((el) => {
        const alt = el.getAttribute('alt');
        const label = el.getAttribute('aria-label');
        return (!alt || !alt.trim()) && (!label || !label.trim());
      });

      return {
        routeLinks: Array.from(new Set(hrefs.filter((h) => h.startsWith('/')))),
        missingIds,
        unlabeledCount: unlabeled.length,
      };
    });

    expect(linkAudit.missingIds, `Broken anchor targets: ${linkAudit.missingIds.join(', ')}`).toEqual([]);
    expect(linkAudit.unlabeledCount).toBe(0);

    for (const route of linkAudit.routeLinks) {
      const res = await request.get(route);
      expect(res.status(), `Route ${route} status`).toBe(200);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
