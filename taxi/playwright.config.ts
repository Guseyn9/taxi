import { defineConfig, devices } from '@playwright/test'

/**
 * E2E прогоняются против ЖИВОГО backend (см. e2e/README.md): Taxi API, Command
 * API, FSM и состояние заказа не подменяются. Мокируется только то, что к
 * проверяемому сценарию не относится, — тайлы карты.
 */

const APP_URL = process.env.E2E_APP_URL || 'http://localhost:3000'
const REUSE_SERVER = !process.env.CI || !!process.env.E2E_APP_URL
const STRIP_SETUP_SNAPSHOTS = './e2e/reporters/stripSetupErrorContext.ts'

export default defineConfig({
  testDir: './e2e',
  // Живой backend отвечает не мгновенно, а voting-сценарий проходит несколько
  // переходов подряд. Ожидания всё равно по условию, а не по таймеру.
  timeout: 5 * 60 * 1000,
  expect: { timeout: 30 * 1000 },
  // Тесты делят одного тестового водителя и его машину, поэтому идут строго
  // по одному: параллельный прогон ломал бы состояние заказа друг у друга.
  workers: 1,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // Стоит первым: снимает с результатов `setup` снимок страницы с логином и
  // паролем до того, как его увидят HTML- и JSON-репортёр.
  reporter: process.env.CI ?
    [[STRIP_SETUP_SNAPSHOTS], ['list'], ['html', { open: 'never' }], ['json', { outputFile: 'e2e-results/results.json' }]] :
    [[STRIP_SETUP_SNAPSHOTS], ['list'], ['html', { open: 'never' }]],
  outputDir: 'e2e-results/artifacts',

  use: {
    baseURL: APP_URL,
    locale: 'ru-RU',
    // §23 ТЗ: при падении должно остаться чем разбираться.
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    permissions: ['geolocation'],
    actionTimeout: 30 * 1000,
    navigationTimeout: 60 * 1000,
  },

  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      // Здесь логин и пароль вводятся в форму, а trace хранит само значение
      // fill(). Диагностику этого шага поэтому не собираем: учётные данные не
      // должны оказаться в артефактах прогона.
      use: { trace: 'off', screenshot: 'off', video: 'off' },
    },
    {
      name: 'driver-boarding',
      testMatch: /driver-boarding\.spec\.ts/,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'e2e/.auth/driver.json',
      },
    },
    {
      // А.1.1: в сценарии участвуют две роли, поэтому storageState здесь не
      // задаётся — тест сам открывает по контексту на пассажира и на водителя.
      name: 'standard-order',
      testMatch: /standard-order\.spec\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
    {
      // Три роли — пассажир и два водителя, у каждой своя сессия. Контексты
      // тест открывает сам, поэтому storageState здесь не задаётся.
      name: 'voting-order',
      testMatch: /voting-order\.spec\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
    {
      // Отдельные проверки продления и истечения таймера Voting; запускаются
      // независимо от длинного полного сценария с двумя водителями.
      name: 'voting-lifecycle',
      testMatch: /voting-lifecycle\\.spec\\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
    {
      // А.1.3: тоже три роли — на один заказ приходят два РАЗНЫХ предложения,
      // и пассажир выбирает одно из них. Контексты тест открывает сам.
      name: 'offer-order',
      testMatch: /offer-order\.spec\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
    {
      // А.1.4: негативная ветка предложения. Три роли — пассажир, отказавшийся
      // водитель и второй водитель, которым проверяется возврат заказа в поиск.
      name: 'offer-driver-decline',
      testMatch: /offer-driver-decline\.spec\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
    {
      // А.1.5: негативная ветка предложения, зеркальная A.1.4 — здесь заказ
      // отменяет пассажир. Второй водитель не нужен: возврата в поиск нет
      // (замерено при разведке, e2e/README.md).
      name: 'offer-passenger-cancel',
      testMatch: /offer-passenger-cancel\.spec\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
    {
      // А.1.6: Passenger SOS после Started → причина → подтверждение →
      // set_cancel_state → Canceled. Две роли, контексты тест открывает сам.
      // Контракт backend замерен разведкой (e2e/README.md, TEST-E2E-007).
      name: 'passenger-sos',
      testMatch: /passenger-sos\.spec\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
    {
      // TEST-E2E-008: создание заказа через форму пассажира (Standard / Voting /
      // Offer). Одна роль — пассажир, контекст тест открывает сам. Контракт
      // замерен разведкой (e2e/README.md, TEST-E2E-008).
      name: 'passenger-order-creation',
      testMatch: /passenger-order-creation\.spec\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
    {
      // RB-E2E-001: отдельные неэмуляторные учётки, форма пассажира и штатный
      // driver polling без driverEmulator/extEmulator.
      name: 'real-backend-classic',
      testMatch: /real-backend-classic.*\.spec\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
    {
      // TEST-E2E-012: пассажир отменяет Standard до назначения водителя через UI.
      name: 'standard-order-cancel-before-assignment',
      testMatch: /standard-order-cancel-before-assignment\.spec\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
    {
      // TEST-E2E-009: Standard-заказ от формы пассажира до Started у водителя на
      // одном b_id. Две роли, контексты тест открывает сам.
      name: 'passenger-driver-flow',
      testMatch: /passenger-driver-flow\.spec\.ts/,
      dependencies: ['setup'],
      // trace здесь выключен намеренно: замерено, что trace.zip этого сценария
      // хранит токены сессий пассажира и водителя (запросы, тела ответов и снимки
      // страниц), а артефакты CI лежат 7 дней. Диагностика падения — скриншоты,
      // error-context.md и строки `E2E FAILURE DIAGNOSTICS` (этап, b_id, состояние
      // backend и обоих интерфейсов) без секретов.
      use: { ...devices['Desktop Chrome'], trace: 'off' },
    },
    {
      // TEST-E2E-010: штатное завершение поездки водителем, живой backend.
      name: 'trip-finish',
      testMatch: /trip-finish\.spec\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
    {
      // TEST-E2E-011: прерывание поездки водителем до destination через UI.
      name: 'trip-interruption',
      testMatch: /trip-interruption\.spec\.ts/,
      dependencies: ['setup'],
      use: devices['Desktop Chrome'],
    },
  ],

  webServer: {
    command: 'npm start',
    url: APP_URL,
    reuseExistingServer: REUSE_SERVER,
    timeout: 5 * 60 * 1000,
    stdout: 'ignore',
    stderr: 'pipe',
    env: { BROWSER: 'none' },
  },
})
