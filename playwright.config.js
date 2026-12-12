// @ts-check
import { defineConfig, devices } from '@playwright/test';
import * as os from 'node:os';

// BASE_URL можно задать снаружи: в Jenkins — глобальной переменной окружения
const baseURL = process.env.BASE_URL || 'https://demo.playwright.dev';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,            // таймаут одного теста
  expect: { timeout: 5_000 }, // сколько expect ждёт выполнения условия
  fullyParallel: true,
  retries: 0,
  reporter: [
    ['list'],                                         // вывод в консоль
    ['junit', { outputFile: 'reports/junit.xml' }],   // для Jenkins: Test Result и UNSTABLE
    ['allure-playwright', {                           // для Allure: папка allure-results
      resultsDir: 'allure-results',
      environmentInfo: {                              // виджет Environment в отчёте
        os: `${os.platform()} ${os.release()}`,
        node: process.version,
        base_url: baseURL,
      },
    }],
  ],
  use: {
    baseURL,
    headless: true,
    screenshot: 'only-on-failure',  // скриншот упавшего теста попадёт во вложения Allure
    trace: 'retain-on-failure',     // и trace тоже
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});