# Color Contrast Testing

While browsing a website, I noticed that part of the text
was only readable when selected.

I investigated the issue using Chrome DevTools and found
an inline CSS property that set the text color to black
on a black background.

I decided to reproduce the issue locally and explore
how accessibility testing works with Playwright and axe-core.

## Tools

- Playwright
- TypeScript
- axe-core
- Chrome DevTools

## Test scenarios

| Page | Description | axe-core result |
|------|-------------|-----------------|
| broken.html | Black text on a black background | Incomplete |
| fixed.html | Text inherits the white color from its parent | Passed |

## What I learned

An empty violations array does not always mean that
there are no accessibility issues.

In this example, axe-core returned the color contrast
check under incomplete, which required manual review.

This was my first experience with axe-core.
I used AI assistance to understand the library and write
the automated tests.

## How to run

Install dependencies:

```bash
npm ci
```

Install Chromium:

```bash
npx playwright install chromium
```

Run tests:

```bash
npm test
```

Run tests in UI mode:

```bash
npx playwright test --ui
```

## Reference

[WCAG 2.2 - Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)