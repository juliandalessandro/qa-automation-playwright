import { test, expect } from '@playwright/test';

test('first test', async({ page }) => {

    await page.goto('https://playwright.dev/');

    const title = await page.title();
    expect(title).toContain('Playwright');

    await expect(page.getByRole('link', { name: 'Get started'})).toBeVisible();
}) 