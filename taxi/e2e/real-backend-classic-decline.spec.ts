/**
 * RB-E2E-003 — Classic: назначенный водитель отказывается до посадки,
 * заказ возвращается в поиск, второй реальный водитель принимает его.
 *
 * Заказ создаётся пассажирской формой. Оба водителя работают в обычном
 * driver polling без driverEmulator/extEmulator. Отказ и принятие выполняются
 * только кликами UI; API используется для подготовки водителей, чтения FSM
 * и очистки тестового заказа.
 */
import { Browser, BrowserContext, devices, expect, test } from '@playwright/test'
import {
  appUrl, driver2Account, hasDriver2Account, hasRealDriverAccount,
  hasRealPassengerAccount, passengerPhone, realDriverAccount, realPassengerAccount,
} from './fixtures/accounts'
import { expectAppBooted, stubMapTiles } from './fixtures/appShell'
import {
  REAL_DRIVER_STORAGE, REAL_DRIVER2_STORAGE, PICKUP, clickOrderCard,
  declineAssignedOrder, orderCard, takeOrderButton, switchToDriverMap,
} from './fixtures/driverUi'
import {
  PASSENGER_ORDER_POINTS, REAL_PASSENGER_STORAGE, expandPassengerOrderForm,
  expectPassengerDriverPanel, expectPassengerLocationClass,
  expectPassengerOrderCreated, fillPassengerOrderPoints, fillPassengerPhone,
  openPassengerOrderForm, selectPassengerOrder, submitPassengerOrder,
  watchOrderCreationRequest,
} from './fixtures/passengerUi'
import {
  DRIVER_STATE, ISession, cancelOrder, driverStateOf, getDriverCar,
  goOnline, login, performersOf, readOrder,
} from './fixtures/taxiApi'

test.describe.configure({ timeout: 8 * 60 * 1000 })
const DRIVER_LIST_URL = '/driver-order?tab=detailed'
const ORDER_STATE = { Processing: 1, Approved: 2, Canceled: 3 } as const

async function openSession(browser: Browser, storageState: string): Promise<BrowserContext> {
  const context = await browser.newContext({
    ...devices['Desktop Chrome'], storageState, baseURL: appUrl(),
    locale: 'ru-RU', permissions: ['geolocation'], geolocation: PICKUP,
  })
  context.setDefaultTimeout(30_000)
  context.setDefaultNavigationTimeout(60_000)
  await stubMapTiles(context)
  return context
}

test('RB-E2E-003 — Classic driver refusal returns order to search for second real driver', async({ browser }) => {
  test.skip(
    !hasRealDriverAccount() || !hasRealPassengerAccount() || !hasDriver2Account(),
    'Требуются E2E_DRIVER_*, E2E_DRIVER2_* и E2E_PASSENGER_* учётки.',
  )

  const passenger: ISession = await login(realPassengerAccount(), 'RB-E2E-003 пассажир')
  const driver1: ISession = await login(realDriverAccount(), 'RB-E2E-003 водитель 1')
  const driver2: ISession = await login(driver2Account(), 'RB-E2E-003 водитель 2')
  const car1 = await getDriverCar(driver1)
  const car2 = await getDriverCar(driver2)
  expect(driver1.userId, 'водители — разные пользователи').not.toBe(driver2.userId)
  expect(String(car1.cc_id), 'машины обоих водителей одного класса').toBe(String(car2.cc_id))
  await goOnline(driver1, car1, PICKUP)
  await goOnline(driver2, car2, PICKUP)

  const passengerContext = await openSession(browser, REAL_PASSENGER_STORAGE)
  const driver1Context = await openSession(browser, REAL_DRIVER_STORAGE)
  const driver2Context = await openSession(browser, REAL_DRIVER2_STORAGE)
  const passengerPage = await passengerContext.newPage()
  const driver1Page = await driver1Context.newPage()
  const driver2Page = await driver2Context.newPage()
  let orderId: string | undefined

  async function createClassicOrder(): Promise<string> {
    await openPassengerOrderForm(passengerPage)
    await fillPassengerOrderPoints(
      passengerPage, PASSENGER_ORDER_POINTS.pickup, PASSENGER_ORDER_POINTS.destination,
    )
    await expectPassengerLocationClass(passengerPage, '1')
    await expandPassengerOrderForm(passengerPage)
    await fillPassengerPhone(passengerPage, passengerPhone())
    const watch = watchOrderCreationRequest(passengerPage)
    try {
      await submitPassengerOrder(passengerPage, 'order')
      const created = await watch.waitForCreated()
      expect(created.status, 'HTTP-ответ создания Classic-заказа').toBe(200)
      expect(created.body?.status, 'backend принял Classic-заказ').toBe('success')
      expect(watch.requests.length, 'форма отправила один запрос создания').toBe(1)
      expect(created.request.payload.b_custom_comment ?? '', 'нет тестовых или эмуляторных маркеров')
        .not.toMatch(/\[(?:E2E|DRV|CASE)\b/i)
      return created.orderId
    } finally {
      watch.dispose()
    }
  }

  async function acceptFromUi(page: import('@playwright/test').Page, driver: ISession): Promise<void> {
    const take = takeOrderButton(page)
    await expect(take, 'кнопка принятия заказа видна').toBeVisible({ timeout: 60_000 })
    await expect(take, 'кнопка принятия доступна').toBeEnabled({ timeout: 60_000 })
    await take.click()
    await expect.poll(
      async() => driverStateOf(await readOrder(passenger, orderId!), driver.userId),
      { message: 'backend назначил водителя ' + driver.userId, timeout: 120_000, intervals: [250, 500, 1000] },
    ).toBe(DRIVER_STATE.Performer)
  }

  try {
    await driver1Page.goto(DRIVER_LIST_URL)
    await driver2Page.goto(DRIVER_LIST_URL)
    await expectAppBooted(driver1Page)
    await expectAppBooted(driver2Page)
    for (const page of [driver1Page, driver2Page]) {
      expect(new URL(page.url()).searchParams.has('driverEmulator')).toBe(false)
      expect(new URL(page.url()).searchParams.has('extEmulator')).toBe(false)
      expect(await page.evaluate(() => localStorage.getItem('gruzvill_external_emulator'))).toBeNull()
      const emulatorState = await page.evaluate(() =>
        JSON.parse(localStorage.getItem('gruzvill_browser_emulator_state_v2') || '{}'))
      expect(emulatorState.clients?.running ?? false).toBe(false)
      expect(emulatorState.drivers?.running ?? false).toBe(false)
    }

    // Заказ создаётся штатной пассажирской формой, не API fixture.
    orderId = await createClassicOrder()
    const created = await readOrder(passenger, orderId)
    expect(Number(created.b_state), 'новый заказ в Processing').toBe(ORDER_STATE.Processing)
    expect(Number(created.b_voting ?? 0), 'заказ не Voting').not.toBe(1)
    expect(created.drivers ?? [], 'до принятия записей водителей нет').toHaveLength(0)
    await expectPassengerOrderCreated(passengerPage, orderId)

    // Оба реальных водителя получают заказ через обычный polling.
    await expect(orderCard(driver1Page, orderId)).toBeVisible({ timeout: 180_000 })
    await expect(orderCard(driver2Page, orderId)).toBeVisible({ timeout: 180_000 })

    // Первый водитель принимает заказ через UI.
    await clickOrderCard(driver1Page, orderId)
    await acceptFromUi(driver1Page, driver1)
    const assigned1 = await readOrder(passenger, orderId)
    expect(Number(assigned1.b_state)).toBe(ORDER_STATE.Approved)
    expect(performersOf(assigned1)).toEqual([driver1.userId])

    // Второй водитель теряет карточку после назначения первому.
    await expect(orderCard(driver2Page, orderId), 'назначенный заказ исчез у второго водителя')
      .toBeHidden({ timeout: 120_000 })

    // Кнопка отказа доступна на карте водителя, а не во вкладке списка.
    // Переключаемся штатной вкладкой, не перезагружая страницу.
    await switchToDriverMap(driver1Page)
    // Карточка назначенного заказа открывается кликом по его pickup-маркеру.
    const pickupMarker = driver1Page.locator(`[title="driver-order-${orderId}"]`)
    await expect(pickupMarker, 'на карте есть pickup-маркер назначенного заказа').toBeVisible({ timeout: 90_000 })
    // На карте маркер автомобиля может перекрывать pickup-маркер мышью.
    // Leaflet Marker доступен с клавиатуры: Enter активирует тот же click-handler.
    await pickupMarker.focus()
    await pickupMarker.press('Enter')
    await expect(
      driver1Page.getByTestId('driver-order-cancel-open'),
      'открылась карточка назначенного заказа с действием отказа',
    ).toBeVisible({ timeout: 60_000 })
    // Первый водитель отказывается штатным действием UI.
    await declineAssignedOrder(driver1Page)
    await expect.poll(
      async() => Number((await readOrder(passenger, orderId!)).b_state),
      { message: 'после отказа parent вернулся в Processing', timeout: 90_000 },
    ).toBe(ORDER_STATE.Processing)
    await expect.poll(
      async() => driverStateOf(await readOrder(passenger, orderId!), driver1.userId),
      { message: 'первая child-запись перешла в Canceled', timeout: 90_000 },
    ).toBe(DRIVER_STATE.Canceled)

    const returned = await readOrder(passenger, orderId)
    expect(Number(returned.b_state)).toBe(ORDER_STATE.Processing)
    expect(driverStateOf(returned, driver1.userId)).toBe(DRIVER_STATE.Canceled)
    expect(performersOf(returned)).toEqual([])
    await expect(orderCard(driver2Page, orderId), 'заказ снова появился у второго водителя без перезагрузки')
      .toBeVisible({ timeout: 120_000 })

    // Второй водитель принимает тот же заказ через UI.
    await clickOrderCard(driver2Page, orderId)
    await acceptFromUi(driver2Page, driver2)
    const assigned2 = await readOrder(passenger, orderId)
    expect(Number(assigned2.b_state), 'parent снова Approved').toBe(ORDER_STATE.Approved)
    expect(performersOf(assigned2), 'единственный Performer — второй водитель')
      .toEqual([driver2.userId])
    expect(driverStateOf(assigned2, driver1.userId), 'первый водитель остаётся Canceled')
      .toBe(DRIVER_STATE.Canceled)

    await selectPassengerOrder(passengerPage, orderId)
    await expectPassengerDriverPanel(
      passengerPage, orderId,
      { state: DRIVER_STATE.Performer, driverId: driver2.userId },
      'пассажир видит второго назначенного водителя',
    )
    test.info().annotations.push({
      type: 'real-backend',
      description: 'orderId=' + orderId + '; driver1=' + driver1.userId +
        ':Canceled; driver2=' + driver2.userId + ':Performer; emulator=false',
    })
  } finally {
    if (orderId) {
      try {
        const snapshot = await readOrder(passenger, orderId)
        if (Number(snapshot.b_state) !== ORDER_STATE.Canceled)
          await cancelOrder(passenger, orderId)
        await expect.poll(async() => Number((await readOrder(passenger, orderId!)).b_state))
          .toBe(ORDER_STATE.Canceled)
      } catch (error) {
        console.error('RB-E2E-003 CLEANUP FAILED: orderId=' + orderId + ': ' + (error as Error).message)
        test.info().annotations.push({ type: 'cleanup-failed', description: 'orderId=' + orderId })
      }
    }
    await passengerContext.close()
    await driver1Context.close()
    await driver2Context.close()
  }
})
