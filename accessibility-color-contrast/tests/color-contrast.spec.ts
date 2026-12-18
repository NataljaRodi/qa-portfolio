import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';

test('Flag color contrast for manual review', async ({ page }) => {
    const html = readFileSync('demo/broken.html', 'utf8');
    await page.setContent(html);

    const result = await new AxeBuilder({ page })
        .include('span')
        .withRules(['color-contrast'])
        .analyze();

    expect(result.incomplete).toHaveLength(1);
    expect(result.incomplete[0].id).toBe('color-contrast');
});

test('Verify color contrast after the fix', async ({ page }) => {
    const html = readFileSync('demo/fixed.html', 'utf8');
    await page.setContent(html);

    const result = await new AxeBuilder({ page })
        .include('span')
        .withRules(['color-contrast'])
        .analyze();

    expect(result.violations).toHaveLength(0);
    expect(result.incomplete).toHaveLength(0);
    expect(result.passes).toHaveLength(1);
    expect(result.passes[0].id).toBe('color-contrast');
});

