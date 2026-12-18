import { test, expect } from '@playwright/test';
import { LandingPage } from './pages/LandingPage';

test.describe('Landing Navigation & Motion', () => {
  test('NAV-01, NAV-02, NAV-03, NAV-12: desktop nav scroll, active highlight, focus handoff & logo scroll-to-top', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const landing = new LandingPage(page);
    await landing.goto();

    const initialHeaderBox = await landing.header.boundingBox();
    expect(initialHeaderBox?.height).toBe(64);

    await landing.clickNav('Features');
    await landing.expectInViewport('features-heading');
    expect(page.url()).toContain('#features');
    await expect.poll(() => landing.activeNavLabel(), { timeout: 5000 }).toBe('Features');

    const focusedId = await page.evaluate(() => document.activeElement?.id);
    expect(focusedId).toBe('features-heading');

    const scrolledHeaderBox = await landing.header.boundingBox();
    expect(scrolledHeaderBox?.height).toBe(64);

    // Logo click scrolls to top and clears hash
    await landing.brandLink.click();
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY)), { timeout: 5000 }).toBe(0);
    expect(page.url()).not.toContain('#');

    await context.close();
  });

  test('NAV-04 to NAV-08: mobile menu focus trap, Escape, link jump, scroll lock release & resize close', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const page = await context.newPage();
    const landing = new LandingPage(page);
    await landing.goto();

    await landing.openMobileMenu();
    const lockedOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(lockedOverflow).toBe('hidden');

    // Escape closes and returns focus to toggle
    await page.keyboard.press('Escape');
    await expect(landing.mobileDrawer).toHaveAttribute('aria-hidden', 'true');
    const unlockedOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(unlockedOverflow).toBe('');
    const activeAriaControls = await page.evaluate(() => document.activeElement?.getAttribute('aria-controls'));
    expect(activeAriaControls).toBe('mobile-nav-drawer');

    // Re-open and click nav link: closes then scrolls
    await landing.openMobileMenu();
    await landing.clickNav('How it works', true);
    await expect(landing.mobileDrawer).toHaveAttribute('aria-hidden', 'true');
    await landing.expectInViewport('how-heading');
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');

    // Re-open and resize past md (768px) -> closes drawer
    await landing.openMobileMenu();
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(landing.mobileDrawer).toHaveAttribute('aria-hidden', 'true');

    await context.close();
  });

  test('NAV-09, NAV-10, NAV-11: reduced motion, deep-link hash & unknown hash safety', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const landing = new LandingPage(page);

    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await landing.goto('#how-it-works');
    await landing.expectInViewport('how-heading');

    const runningAnims = await page.evaluate(
      () => document.getAnimations().filter((a) => a.playState === 'running').length
    );
    expect(runningAnims).toBe(0);

    // Unknown hash should not crash
    await landing.goto('#nope');
    await expect(page.locator('h1')).toBeVisible();
    expect(errors).toEqual([]);

    await context.close();
  });
});
