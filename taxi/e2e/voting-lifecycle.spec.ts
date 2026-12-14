/**
 * VOTE-LIFECYCLE — таймер голосового заказа на живом backend.
 *
 * Действия продления и автоматической отмены выполняет настоящий пассажирский
 * UI. API используется только для подготовки заказа, независимого readback и
 * cleanup. Отдельный сценарий без открытого браузера проверяет, отменяет ли
 * backend просроченный заказ самостоятельно.
 */
import { BrowserContext, devices, expect, Page, test } from '@playwright/test'
import { appUrl, passengerAccount } from './fixtures/accounts'
import { expectAppBooted, stubMapTiles } from './fixtures/appShell'
import {
  cancelOrder, createVotingOrder, IOrderSnapshot, ISession, login, readOrder,
} from './fixtures/taxiApi'
import { DESTINATION, PASSENGER_STORAGE, PICKUP, miniOrderCard } from './fixtures/passengerUi'

test.describe.configure({ timeout: 4 * 60 * 1000 })

const ORDER_STATE = { Processing: 1, Canceled: 3 } as const
const EXTENSION_SECONDS = 180

let passenger: ISession
let context: BrowserContext
let page: Page
const createdOrders: string[] = []

function timestamp(value: unknown, field: string): number {
  const result = Date.parse(String(value ?? ''))
  if (!Number.isFinite(result))
    throw new Error(`backend ${field} is not a parseable timestamp: ${String(value)}`)
  return result
}

async function createOrder(label: string, maxWaitingSeconds: number): Promise<string> {
  const orderId = await createVotingOrder(passenger, {
    pickup: PICKUP,
    destination: DESTINATION,
    label,
    maxWaitingSeconds,
  })
  createdOrders.push(orderId)
  const order = await readOrder(passenger, orderId)
  expect(String(order.b_voting ?? '0'), 'создан именно голосовой заказ').toBe('1')
  expect(Number(order.b_state), 'новый заказ находится в Processing').toBe(ORDER_STATE.Processing)
  return orderId
}

test.beforeAll(async({ browser }) => {
  passenger = await login(passengerAccount(), 'VOTE-LIFECYCLE пассажир')
  context = await browser.newContext({
    ...devices['Desktop Chrome'],
    storageState: PASSENGER_STORAGE,
    baseURL: appUrl(),
    locale: 'ru-RU',
    permissions: ['geolocation'],
    geolocation: PICKUP,
  })
  context.setDefaultTimeout(30_000)
  context.setDefaultNavigationTimeout(60_000)
  await stubMapTiles(context)
  page = await context.newPage()
  await page.goto('/passenger-order')
  await expectAppBooted(page)
})

test.afterEach(async() => {
  while (createdOrders.length) {
    const orderId = createdOrders.pop() as string
    try {
      const order = await readOrder(passenger, orderId)
      if (Number(order.b_state) !== ORDER_STATE.Canceled)
        await cancelOrder(passenger, orderId)
    } catch (error) {
      console.error(`VOTE-LIFECYCLE cleanup failed: orderId=${orderId}: ${String(error)}`)
    }
  }
})

test.afterAll(async() => {
  await context?.close()
})

test('VOTE-LIFECYCLE-001 — UI продлевает серверный срок голосования на 180 секунд', async() => {
  const orderId = await createOrder('VOTE-LIFECYCLE-001', 600)
  const before = await readOrder(passenger, orderId)
  const oldDeadline = timestamp(before.b_max_waiting, 'b_max_waiting')

  const card = miniOrderCard(page, orderId)
  await expect(card, 'голосовой заказ появился у пассажира')
    .toBeVisible({ timeout: 60_000 })
  await card.click()

  const extendButton = page.locator('.passenger-voting-form__waiting-extend').first()
  await expect(extendButton, 'кнопка таймера/продления доступна в панели голосования')
    .toBeVisible({ timeout: 60_000 })

  const extensionResponse = page.waitForResponse(response =>
    response.request().method() === 'POST' &&
    response.url().includes(`/drive/get/${orderId}`) &&
    (response.request().postData() ?? '').includes('set_waiting_time'))
  await extendButton.click()
  const response = await extensionResponse
  expect(response.status(), 'backend ответил HTTP 200 на продление').toBe(200)
  const body = await response.json()
  expect(body?.status, 'backend подтвердил продление').toBe('success')

  await expect.poll(async() => {
    const updated = await readOrder(passenger, orderId)
    return timestamp(updated.b_max_waiting, 'b_max_waiting') - oldDeadline
  }, { message: 'серверный срок увеличился на 180 секунд', timeout: 30_000 })
    .toBeGreaterThanOrEqual(EXTENSION_SECONDS * 1000 - 1000)

  const after = await readOrder(passenger, orderId)
  expect(Number(after.b_state), 'продление не отменило и не завершило заказ')
    .toBe(ORDER_STATE.Processing)
})

test('VOTE-LIFECYCLE-002 — истечение таймера в открытом UI отправляет отмену', async() => {
  const orderId = await createOrder('VOTE-LIFECYCLE-002', 45)
  const cancelRequests: string[] = []
  page.on('request', request => {
    if (
      request.method() === 'POST' &&
      request.url().includes(`/drive/get/${orderId}`) &&
      (request.postData() ?? '').includes('set_cancel_state')
    )
      cancelRequests.push(request.postData() ?? '')
  })

  const card = miniOrderCard(page, orderId)
  await expect(card, 'голосовой заказ появился у пассажира')
    .toBeVisible({ timeout: 60_000 })
  await card.click()

  await expect.poll(async() => Number((await readOrder(passenger, orderId)).b_state), {
    message: 'после истечения таймера UI отменил заказ на backend',
    timeout: 120_000,
    intervals: [500, 1000, 2000],
  }).toBe(ORDER_STATE.Canceled)

  expect(cancelRequests, 'браузер отправил реальный set_cancel_state').toHaveLength(1)
})

test('VOTE-LIFECYCLE-003 — backend сам не отменяет просроченное голосование без браузера', async() => {
  const orderId = await createOrder('VOTE-LIFECYCLE-003', 20)
  const before = await readOrder(passenger, orderId)
  const deadline = timestamp(before.b_max_waiting, 'b_max_waiting')

  // Страница закрыта: ни один клиентский таймер не может отправить отмену.
  await page.close()
  const waitMs = Math.max(0, deadline - Date.now()) + 5_000
  await new Promise(resolve => setTimeout(resolve, waitMs))

  const after = await readOrder(passenger, orderId)
  expect(Number(after.b_state), 'без браузера backend должен показать фактическое состояние')
    .toBe(ORDER_STATE.Processing)
})
