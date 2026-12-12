// @ts-check
import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';

// Учебные тесты: каждый специально получает свой статус в Allure.
test.describe('Allure statuses demo', { tag: '@statuses' }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/todomvc/');
  });

  test('passed: page has the TodoMVC title', async ({ page }) => {
    await allure.feature('Statuses demo');
    await test.step('Check the page title', async () => {
      await expect(page).toHaveTitle(/TodoMVC/);
    });
  });

  test('failed: counter shows a wrong number', async ({ page }) => {
    await allure.feature('Statuses demo');
    await allure.description('Ожидание специально неверное: тест дойдёт до проверки и упадёт на ней — Failed.');
    const input = page.getByPlaceholder('What needs to be done?');

    await test.step('Add one todo', async () => {
      await input.fill('Buy milk');
      await input.press('Enter');
    });

    await test.step('Expect five todos (deliberately wrong)', async () => {
      await expect(page.getByTestId('todo-item')).toHaveCount(5);
    });
  });

  test('broken: test timeout while waiting for a missing button', async ({ page }) => {
    await allure.feature('Statuses demo');
    await allure.description('Кнопки нет: тест не дойдёт до проверки и упрётся в таймаут теста — Broken.');
    test.setTimeout(10_000);

    await test.step('Click the Archive button (it does not exist)', async () => {
      await page.getByRole('button', { name: 'Archive' }).click();
    });
  });

  test.skip('skipped: archive feature is not ready yet', async () => {
    // тест отключён — Skipped
  });

  test.describe('retries', () => {
    test.describe.configure({ retries: 1 });

    test('flaky: fails on the first attempt, passes on retry', async ({}, testInfo) => {
      await allure.feature('Statuses demo');
      expect(testInfo.retry, 'the first attempt fails on purpose').toBeGreaterThan(0);
    });
  });
});