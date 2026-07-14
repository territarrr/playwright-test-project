import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const DATA_FILE = path.join(__dirname, '..', '.expected-title.json');

test('проверка заголовка главной страницы Playwright', async ({ page }) => {
  const { expectedTitle } = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(expectedTitle);
});