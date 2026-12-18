import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Landing & Public Routes Accessibility', () => {
  test('A11Y-01, A11Y-02, FAQ-01: axe-core zero serious/critical violations at 390 and 1440', async ({ browser }) => {
    for (const vp of [
      { name: '390x844', width: 390, height: 844 },
      { name: '1440x900', width: 1440, height: 900 },
    ]) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();

      for (const route of ['/', '/login', '/privacy', '/terms', '/about']) {
        await page.goto(route);
        await page.waitForLoadState('networkidle');
        const axe = await new AxeBuilder({ page }).analyze();
        const serious = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
        expect(serious, `axe violations on ${route}@${vp.name}: ${JSON.stringify(serious.map((s) => s.id))}`).toEqual([]);
      }

      // FAQ accordion interaction check
      await page.goto('/');
      const faqBtn = page.locator('#faq-h-1');
      await expect(faqBtn).toHaveAttribute('aria-expanded', 'false');
      await faqBtn.click();
      await expect(faqBtn).toHaveAttribute('aria-expanded', 'true');
      await faqBtn.click();
      await expect(faqBtn).toHaveAttribute('aria-expanded', 'false');

      await context.close();
    }
  });
});
