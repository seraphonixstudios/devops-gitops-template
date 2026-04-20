const { test, expect } = require('@playwright/test');

const AI_BASE = process.env.BASE_AI_URL || 'http://localhost:8000';
const SAAS_BASE = process.env.BASE_SAAS_URL || 'http://localhost:3000';
const DEVOPS_BASE = process.env.BASE_DEVOPS_URL || 'http://localhost:4000';

test('UI smoke: All templates - errors and basic success flows', async ({ browser }) => {
  // AI template
  {
    const page = await browser.newPage();
    await page.goto(AI_BASE + '/public/test-errors.html');
    await page.fill('#code', 'INTERNAL_ERROR');
    await page.fill('#msg', 'boom');
    await page.fill('#status', '400');
    await page.click('#trigger');
    await page.waitForSelector('.toast', { timeout: 6000 });
    await page.close();
  }
  // SaaS template
  {
    const page = await browser.newPage();
    await page.goto(SAAS_BASE + '/public/test-errors.html');
    await page.fill('#code', 'INTERNAL_ERROR');
    await page.fill('#msg', 'boom');
    await page.fill('#status', '400');
    await page.click('#trigger');
    await page.waitForSelector('.toast', { timeout: 6000 });
    await page.close();
  }
  // DevOps template
  {
    const page = await browser.newPage();
    await page.goto(DEVOPS_BASE + '/public/test-errors.html');
    await page.fill('#code', 'INTERNAL_ERROR');
    await page.fill('#msg', 'boom');
    await page.fill('#status', '400');
    await page.click('#trigger');
    await page.waitForSelector('.toast', { timeout: 6000 });
    await page.close();
  }
});
