import { expect, test } from '@playwright/test';

test.describe('Portfolio visual & functional checks', () => {
  test('renders cleanly without console errors or horizontal overflow', async ({ page }, testInfo) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/', { waitUntil: 'domcontentloaded' });

    // Hero name and 1-click resume download button should be visible
    await expect(page.getByRole('heading', { level: 1, name: /Saumy Chaurasia/i })).toBeVisible();
    const heroResume = page.locator('#top a[download="Saumy_Chaurasia_Resume.pdf"]');
    await expect(heroResume).toBeVisible();

    // No horizontal overflow at this breakpoint
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(hasOverflow, `Horizontal overflow detected on ${testInfo.project.name}`).toBe(false);

    // Screenshot hero
    await page.screenshot({ path: `test-results/${testInfo.project.name}-hero.png` });

    // Scroll to main portfolio section so the floating glass navbar appears
    await page.locator('#portfolio').scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);

    await expect(page.locator('#projects')).toBeVisible();
    await expect(page.locator('#skills')).toBeVisible();
    await expect(page.locator('#experience')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();

    // Verify no horizontal overflow after scrolling
    const overflowAfterScroll = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflowAfterScroll).toBe(false);

    // Screenshot main portfolio & floating navbar
    await page.screenshot({ path: `test-results/${testInfo.project.name}-portfolio.png` });

    // Scroll to contact section and verify form inputs
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await expect(page.locator('#contact-name')).toBeVisible();
    await expect(page.locator('#contact-email')).toBeVisible();
    await expect(page.locator('#contact-message')).toBeVisible();

    expect(consoleErrors).toEqual([]);
  });
});
