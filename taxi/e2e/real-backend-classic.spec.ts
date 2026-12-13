/**
 * RB-E2E-001 — штатный Classic-поток без внешнего эмулятора.
 *
 * Пассажир создаёт заказ настоящей формой. Реальный водитель получает его
 * обычным backend polling на /driver-order?tab=detailed, открывает карточку
 * и принимает через UI. Никаких driverEmulator/extEmulator, localStorage
 * emulator flag, [E2E ...] или [DRV:<id>] меток.
 *
 * Используются прежние E2E_PASSENGER_* и E2E_DRIVER_* backend-учётки.
 * Эмуляторный режим приложения при этом не включается.
 */

import { BrowserContext, devices, expect, test } from '@playwright/test'
import { appUrl, hasRealDriverAccount, hasRealPassengerAccount, passengerPhone, realDriverAccount, realPassengerAccount } from './fixtures/accounts'
import { expectAppBooted, stubMapTiles } from './fixtures/appShell'
import {
  REAL_DRIVER_STORAGE,
  PICKUP,
  clickOrderCard,
  orderCard,
  takeOrderButton,
} from './fixtures/driverUi'
import {
  PASSENGER_ORDER_POINTS,
  REAL_PASSENGER_STORAGE,
  expandPassengerOrderForm,
  expectPassengerDriverPanel,
  expectPassengerLocationClass,
  expectPassengerOrderCreated,
  fillPassengerOrderPoints,
  fillPassengerPhone,
  openPassengerOrderForm,
  selectPassengerOrder,
  submitPassengerOrder,
  watchOrderCreationRequest,
} from './fixtures/passengerUi'
import {
  DRIVER_STATE,
  ISession,
  cancelOrder,
  driverStateOf,
  getDriverCar,
  goOnline,
  login,
  readOrder,
  isOfferOrderSnapshot,
} from './fixtures/taxiApi'

test.describe.configure({ timeout: 8 * 60 * 1000 })

const DRIVER_LIST_URL = '/driver-order?tab=detailed'

async function openSession(
  browser: import('@playwright/test').Browser,
  storageState: string,
): Promise<BrowserContext> {
  const context = await browser.newContext({
    ...devices['Desktop Chrome'],
    storageState,
    baseURL: appUrl(),
    locale: 'ru-RU',
    permissions: ['geolocation'],
    geolocation: PICKUP,
  })
  context.setDefaultTimeout(30_000)
  context.setDefaultNavigationTimeout(60_000)
  await stubMapTiles(context)
  return context
}

test('RB-E2E-001 — passenger form → ordinary driver dispatch → accept', async({ browser }) => {
  test.skip(!hasRealDriverAccount() || !hasRealPassengerAccount(),
    'Требуются существующие E2E_DRIVER_* и E2E_PASSENGER_* учётки.')
  const passenger: ISession = await login(realPassengerAccount(), 'реальный пилотный пассажир')
  const driver: ISession = await login(realDriverAccount(), 'реальный пилотный водитель')
  const car = await getDriverCar(driver)

  // Предусловие готовности водителя: машина выведена на линию и backend получил
  // координату. Создание заказа и все действия FSM ниже выполняются через UI.
  await goOnline(driver, car, PICKUP)

  const passengerContext = await openSession(browser, REAL_PASSENGER_STORAGE)
  const driverContext = await openSession(browser, REAL_DRIVER_STORAGE)
  const passengerPage = await passengerContext.newPage()
  const driverPage = await driverContext.newPage()
  let orderId: string | undefined
  let creationWatch: ReturnType<typeof watchOrderCreationRequest> | undefined

  try {
    // Проверяем, что водительская страница открыта без эмуляторного режима.
    await driverPage.goto(DRIVER_LIST_URL)
    await expectAppBooted(driverPage)
    expect(new URL(driverPage.url()).searchParams.has('driverEmulator')).toBe(false)
    expect(new URL(driverPage.url()).searchParams.has('extEmulator')).toBe(false)
    expect(await driverPage.evaluate(() => localStorage.getItem('gruzvill_external_emulator')))
      .toBeNull()
    const emulatorState = await driverPage.evaluate(() =>
      JSON.parse(localStorage.getItem('gruzvill_browser_emulator_state_v2') || '{}'))
    expect(emulatorState.clients?.running ?? false, 'browser client emulator выключен').toBe(false)
    expect(emulatorState.drivers?.running ?? false, 'browser driver emulator выключен').toBe(false)

    // Пассажир создаёт заказ через штатную форму.
    await openPassengerOrderForm(passengerPage)
    await fillPassengerOrderPoints(
      passengerPage,
      PASSENGER_ORDER_POINTS.pickup,
      PASSENGER_ORDER_POINTS.destination,
    )
    await expectPassengerLocationClass(passengerPage, '1')
    await expandPassengerOrderForm(passengerPage)
    await fillPassengerPhone(passengerPage, passengerPhone())

    creationWatch = watchOrderCreationRequest(passengerPage)
    await submitPassengerOrder(passengerPage, 'order')
    const created = await creationWatch.waitForCreated()
    orderId = created.orderId

    expect(creationWatch.requests.length, 'форма отправила ровно один запрос создания').toBe(1)
    expect(created.status, 'HTTP-ответ создания').toBe(200)
    expect(created.body?.status, 'backend принял заказ').toBe('success')
    expect(created.request.payload.b_custom_comment ?? '', 'в заказе нет эмуляторных маркеров')
      .not.toMatch(/\[(?:E2E|DRV|CASE)\b/i)

    const initial = await readOrder(passenger, orderId)
    expect(Number(initial.b_state), 'новый Classic-заказ в Processing').toBe(1)
    expect(Number(initial.b_voting ?? 0), 'заказ не является Voting').not.toBe(1)
    expect(isOfferOrderSnapshot(initial), 'заказ не является Offer').toBe(false)
    expect(initial.drivers ?? [], 'до принятия у заказа нет записей водителей').toHaveLength(0)
    await expectPassengerOrderCreated(passengerPage, orderId)

    // Никакого специального флага: водительский список сам опрашивает backend.
    await expect(orderCard(driverPage, orderId), 'заказ появился в обычном списке водителя')
      .toBeVisible({ timeout: 180_000 })

    // Принятие — только пользовательское действие в реальной карточке.
    await clickOrderCard(driverPage, orderId)
    const take = takeOrderButton(driverPage)
    await expect(take, 'кнопка принятия видна').toBeVisible({ timeout: 60_000 })
    await expect(take, 'кнопка принятия доступна').toBeEnabled({ timeout: 60_000 })
    await take.click()

    await expect.poll(async() => {
      const current = await readOrder(passenger, orderId!)
      return driverStateOf(current, driver.userId)
    }, { message: 'backend назначил реального пилотного водителя', timeout: 120_000 })
      .toBe(DRIVER_STATE.Performer)

    const accepted = await readOrder(passenger, orderId)
    expect(Number(accepted.b_state), 'родительский заказ перешёл в Approved').toBe(2)
    expect(
      (accepted.drivers ?? []).filter(item => Number(item.c_state) === DRIVER_STATE.Performer)
        .map(item => String(item.u_id)),
      'единственный Performer — вошедший реальный водитель',
    ).toEqual([driver.userId])

    // Пассажир выбирает свой заказ и видит назначенного водителя в UI.
    await selectPassengerOrder(passengerPage, orderId)
    await expectPassengerDriverPanel(
      passengerPage,
      orderId,
      { state: DRIVER_STATE.Performer, driverId: driver.userId },
      'пассажир видит назначенного водителя',
    )

    test.info().annotations.push({
      type: 'real-backend',
      description: `orderId=${orderId}; driverId=${driver.userId}; emulator=false; parentState=${accepted.b_state}`,
    })
  } finally {
    creationWatch?.dispose()
    if (orderId) {
      try {
        await cancelOrder(passenger, orderId)
        await expect.poll(async() => Number((await readOrder(passenger, orderId!)).b_state))
          .toBe(3)
      } catch (error) {
        console.error(`RB-E2E CLEANUP FAILED: orderId=${orderId}: ${(error as Error).message}`)
        test.info().annotations.push({ type: 'cleanup-failed', description: `orderId=${orderId}` })
      }
    }
    await passengerContext.close()
    await driverContext.close()
  }
})
