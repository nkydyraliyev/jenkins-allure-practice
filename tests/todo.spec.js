// @ts-check
import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';

test.describe('TodoMVC', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/todomvc/');
  });

  test('user can add a todo', { tag: '@smoke' }, async ({ page }) => {
    await allure.epic('Web app');
    await allure.feature('Todo list');
    await allure.story('Add todo');
    await allure.severity('critical');
    await allure.description('Пользователь вводит задачу, нажимает Enter и видит её в списке.');

    const input = page.getByPlaceholder('What needs to be done?');

    await test.step('Type a todo and press Enter', async () => {
      await input.fill('Buy milk');
      await input.press('Enter');
    });

    await test.step('Check the todo is in the list', async () => {
      await expect(page.getByTestId('todo-title')).toHaveText(['Buy milk']);
      await expect(page.getByTestId('todo-count')).toContainText('1');
    });
  });

  test('user can complete a todo', { tag: '@smoke' }, async ({ page }) => {
    await allure.epic('Web app');
    await allure.feature('Todo list');
    await allure.story('Complete todo');
    await allure.severity('normal');

    const input = page.getByPlaceholder('What needs to be done?');

    await test.step('Add two todos', async () => {
      for (const title of ['Buy milk', 'Walk the dog']) {
        await input.fill(title);
        await input.press('Enter');
      }
      await expect(page.getByTestId('todo-item')).toHaveCount(2);
    });

    await test.step('Mark the first todo as completed', async () => {
      await page.getByTestId('todo-item').first().getByRole('checkbox').check();
      await expect(page.getByTestId('todo-item').first()).toHaveClass(/completed/);
    });

    await test.step('Open the Completed filter', async () => {
      await page.getByRole('link', { name: 'Completed' }).click();
      await expect(page.getByTestId('todo-title')).toHaveText(['Buy milk']);
    });
  });

  test('user can clear completed todos', { tag: '@regression' }, async ({ page }) => {
    await allure.epic('Web app');
    await allure.feature('Todo list');
    await allure.story('Clear completed');

    const input = page.getByPlaceholder('What needs to be done?');

    await test.step('Add a todo and complete it', async () => {
      await input.fill('Buy milk');
      await input.press('Enter');
      await page.getByTestId('todo-item').first().getByRole('checkbox').check();
    });

    await test.step('Clear completed todos', async () => {
      await page.getByRole('button', { name: 'Clear completed' }).click();
      await expect(page.getByTestId('todo-item')).toHaveCount(0);
    });
  });
});