import { chromium, FullConfig } from '@playwright/test';
import * as path from 'path';

export const STORAGE_STATE = path.join(__dirname, '.auth/storageState.json');

async function globalSetup(config: FullConfig) {
  const { baseURL } = config.projects[0].use;
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const email = process.env.STUDENT_EMAIL ?? 'student@test.com';
  const password = process.env.STUDENT_PASSWORD ?? 'Password123';

  await page.goto(`${baseURL}/login`);
  await page.fill('#email', email);
  await page.fill('#password', password);
  await page.click('button[type="submit"]');
  await page.waitForURL(/dashboard/);

  await page.context().storageState({ path: STORAGE_STATE });
  await browser.close();
}

export default globalSetup;
