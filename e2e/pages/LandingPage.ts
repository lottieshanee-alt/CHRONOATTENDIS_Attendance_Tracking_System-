import { expect, Locator, Page } from '@playwright/test';

export class LandingPage {
  readonly page: Page;
  readonly header: Locator;
  readonly brandLink: Locator;
  readonly mobileMenuToggle: Locator;
  readonly mobileDrawer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('header').first();
    this.brandLink = this.header.locator('a[href="/"]').first();
    this.mobileMenuToggle = this.header.locator('button[aria-controls="mobile-nav-drawer"]');
    this.mobileDrawer = page.locator('#mobile-nav-drawer');
  }

  async goto(hash = '') {
    await this.page.goto(`/${hash}`);
    await this.page.waitForLoadState('networkidle');
  }

  async openMobileMenu() {
    await this.mobileMenuToggle.click();
    await expect(this.mobileDrawer).toHaveAttribute('aria-hidden', 'false');
  }

  async clickNav(label: string, mobile = false) {
    const scope = mobile
      ? this.mobileDrawer.locator('nav[aria-label="Mobile"]')
      : this.header.locator('nav[aria-label="Primary"]');
    await scope.getByRole('link', { name: label, exact: true }).click();
  }

  async activeNavLabel(mobile = false): Promise<string | null> {
    const scope = mobile
      ? this.mobileDrawer.locator('nav[aria-label="Mobile"]')
      : this.header.locator('nav[aria-label="Primary"]');
    const active = scope.locator('a[aria-current="location"]');
    if ((await active.count()) === 0) return null;
    return (await active.first().innerText()).trim();
  }

  async expectInViewport(elementId: string) {
    await expect
      .poll(
        async () => {
          return this.page.evaluate((id) => {
            const el = document.getElementById(id);
            if (!el) return false;
            const rect = el.getBoundingClientRect();
            return rect.top >= 40 && rect.top < window.innerHeight;
          }, elementId);
        },
        { timeout: 5000, message: `Expected #${elementId} to scroll into viewport` }
      )
      .toBe(true);
  }
}
