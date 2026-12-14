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
  messageModalStatus,
  switchToDriverMap,
  driverMapAction,
  expectDriverMapState,
} from './fixtures/driverUi'
import {
  PASSENGER_ORDER_POINTS,
  REAL_PASSENGER_STORAGE,
  expandPassengerOrderForm,
  expectPassengerDriverPanel,
  expectPassengerLocationClass,
  expectPassengerOrderCreated,
  fillPassengerOrderPoints,
  cancelPassengerOrder,
  watchCancelRequests,
  waitForCancelResponse,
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
  isOrderActiveFor,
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

    // Продолжаем тот же реальный Classic-заказ через водительскую карту.
    // Выбор pickup-маркера открывает действие именно для этого заказа.
    await switchToDriverMap(driverPage)
    const pickupMarker = driverPage.locator(`[title="driver-order-${orderId}"]`)
    await expect(pickupMarker, 'на карте есть pickup-маркер назначенного заказа')
      .toBeVisible({ timeout: 90_000 })
    await pickupMarker.evaluate((element: HTMLElement) => element.click())

    // Выбор pickup-маркера открывает штатную CardModal. Закрываем её кликом
    // по внешней области (outsideClick в CardModal), иначе она перекрывает
    // кнопку основного действия карты и перехватывает pointer events.
    const orderCardModal = driverPage.locator('.status-card__modal').filter({ visible: true })
    await expect(orderCardModal, 'открылась карточка выбранного заказа').toBeVisible()
    await orderCardModal.evaluate((element: HTMLElement) => element.click())
    await expect(orderCardModal, 'карточка заказа закрыта перед действием карты').toBeHidden()

    const primaryAction = driverMapAction(driverPage, orderId)
    await expectDriverMapState(
      driverPage, orderId, DRIVER_STATE.Performer,
      'после выбора маркера карта показывает действие для назначенного водителя',
    )
    await expect(primaryAction).toBeEnabled()
    await primaryAction.click()

    await expect.poll(
      async() => driverStateOf(await readOrder(passenger, orderId!), driver.userId),
      {
        message: 'после нажатия «Поехал» backend сохранил Arrived',
        timeout: 90_000,
        intervals: [250, 500, 1000],
      },
    ).toBe(DRIVER_STATE.Arrived)
    await expectDriverMapState(
      driverPage, orderId, DRIVER_STATE.Arrived,
      'карта показывает состояние Arrived после ответа backend',
    )

    await expect(primaryAction).toBeEnabled()
    await primaryAction.click()
    await expect.poll(
      async() => driverStateOf(await readOrder(passenger, orderId!), driver.userId),
      {
        message: 'после нажатия «Приехал» backend сохранил Started',
        timeout: 90_000,
        intervals: [250, 500, 1000],
      },
    ).toBe(DRIVER_STATE.Started)
    await expectDriverMapState(
      driverPage, orderId, DRIVER_STATE.Started,
      'карта показывает состояние Started после ответа backend',
    )

    const started = await readOrder(passenger, orderId)
    expect(Number(started.b_state), 'родительский Classic-заказ остаётся Approved во время поездки')
      .toBe(2)
    expect(driverStateOf(started, driver.userId), 'водитель находится в Started')
      .toBe(DRIVER_STATE.Started)

    test.info().annotations.push({
      type: 'real-backend',
      description: `orderId=${orderId}; driverId=${driver.userId}; emulator=false; parentState=${started.b_state}; driverState=Started`,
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


test('RB-E2E-002 — passenger cancels assigned Classic order; same driver accepts next order', async({ browser }) => {
  test.skip(!hasRealDriverAccount() || !hasRealPassengerAccount(),
    'Требуются существующие E2E_DRIVER_* и E2E_PASSENGER_* учётки.')
  const passenger: ISession = await login(realPassengerAccount(), 'RB-E2E-002 пассажир')
  const driver: ISession = await login(realDriverAccount(), 'RB-E2E-002 водитель')
  const car = await getDriverCar(driver)
  await goOnline(driver, car, PICKUP)

  const passengerContext = await openSession(browser, REAL_PASSENGER_STORAGE)
  const driverContext = await openSession(browser, REAL_DRIVER_STORAGE)
  const passengerPage = await passengerContext.newPage()
  const driverPage = await driverContext.newPage()
  const orderIds: string[] = []

  async function createClassicOrder(): Promise<string> {
    await openPassengerOrderForm(passengerPage)
    await fillPassengerOrderPoints(
      passengerPage,
      PASSENGER_ORDER_POINTS.pickup,
      PASSENGER_ORDER_POINTS.destination,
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
      expect(watch.requests.length, 'форма отправила ровно один запрос создания').toBe(1)
      expect(created.request.payload.b_custom_comment ?? '', 'нет эмуляторных маркеров')
        .not.toMatch(/\[(?:E2E|DRV|CASE)\b/i)
      orderIds.push(created.orderId)
      return created.orderId
    } finally {
      watch.dispose()
    }
  }

  async function acceptOrder(orderId: string): Promise<void> {
    await expect(orderCard(driverPage, orderId), `заказ ${orderId} появился в обычном водительском списке`)
      .toBeVisible({ timeout: 180_000 })
    await clickOrderCard(driverPage, orderId)
    const take = takeOrderButton(driverPage)
    await expect(take, 'кнопка принятия заказа видна').toBeVisible({ timeout: 60_000 })
    await expect(take, 'кнопка принятия доступна').toBeEnabled({ timeout: 60_000 })
    await take.click()

    await expect.poll(async() => driverStateOf(await readOrder(passenger, orderId), driver.userId), {
      message: `backend назначил водителя на заказ ${orderId}`,
      timeout: 120_000,
      intervals: [250, 500, 1000],
    }).toBe(DRIVER_STATE.Performer)

    const accepted = await readOrder(passenger, orderId)
    expect(Number(accepted.b_state), 'родительский заказ перешёл в Approved').toBe(2)
    expect(
      (accepted.drivers ?? []).filter(item => Number(item.c_state) === DRIVER_STATE.Performer)
        .map(item => String(item.u_id)),
      'единственный Performer — проверяемый водитель',
    ).toEqual([driver.userId])
  }

  try {
    await driverPage.goto(DRIVER_LIST_URL)
    await expectAppBooted(driverPage)
    expect(new URL(driverPage.url()).searchParams.has('driverEmulator')).toBe(false)
    expect(new URL(driverPage.url()).searchParams.has('extEmulator')).toBe(false)
    expect(await driverPage.evaluate(() => localStorage.getItem('gruzvill_external_emulator')))
      .toBeNull()

    // Первый заказ: создание и принятие проходят через обычные пользовательские UI.
    const firstOrderId = await createClassicOrder()
    const firstInitial = await readOrder(passenger, firstOrderId)
    expect(Number(firstInitial.b_state)).toBe(1)
    expect(firstInitial.drivers ?? []).toHaveLength(0)
    await expectPassengerOrderCreated(passengerPage, firstOrderId)
    await acceptOrder(firstOrderId)

    // Пассажир отменяет уже назначенный заказ штатными кнопками интерфейса.
    await selectPassengerOrder(passengerPage, firstOrderId)
    const cancelRequests = watchCancelRequests(passengerPage, firstOrderId)
    const cancelResponsePromise = waitForCancelResponse(passengerPage, firstOrderId)
    await cancelPassengerOrder(passengerPage)
    const cancelResponse = await cancelResponsePromise

    expect(cancelResponse.status, 'HTTP-ответ отмены').toBe(200)
    expect(cancelResponse.body?.status, 'backend принял отмену пассажира').toBe('success')
    expect(cancelRequests, 'UI отправил одну команду отмены').toHaveLength(1)
    expect(cancelRequests[0].action).toBe('set_cancel_state')
    expect(cancelRequests[0].hasToken).toBe(true)

    await expect.poll(async() => Number((await readOrder(passenger, firstOrderId)).b_state), {
      message: 'первый заказ перешёл в Canceled',
      timeout: 90_000,
      intervals: [250, 500, 1000],
    }).toBe(3)

    const canceled = await readOrder(passenger, firstOrderId)
    expect(Number(canceled.b_state)).toBe(3)
    expect(
      driverStateOf(canceled, driver.userId),
      'фиксируем ожидаемый FSM-002: child row остаётся Performer после отмены parent',
    ).toBe(DRIVER_STATE.Performer)
    expect(await isOrderActiveFor(passenger, firstOrderId), 'отменённый заказ исчез из активных').toBe(false)

    // При отмене пассажиром frontend сообщает водителю об этом предупреждением.
    // Ждём именно штатное warning-окно и закрываем его настоящим кликом;
    // не обходим overlay и не скрываем неизвестные ошибки.
    await expect.poll(() => messageModalStatus(driverPage), {
      message: 'водитель получил штатное предупреждение об отмене заказа пассажиром',
      timeout: 90_000,
      intervals: [250, 500, 1000],
    }).toBe('warning')
    const cancellationNotice = driverPage.locator('[data-testid="message-modal"]').filter({ visible: true }).first()
    await expect(cancellationNotice).toBeVisible()
    await expect(cancellationNotice).toContainText(/cancel|отмен/i)
    await cancellationNotice.getByTestId('message-modal-close').click()
    await expect(cancellationNotice, 'предупреждение закрыто водителем').toBeHidden()

    // После закрытия штатного предупреждения открываем вкладку All обычным кликом.
    await driverPage.locator('.driver-tabs__tab').nth(1).click()
    await expect.poll(() => new URL(driverPage.url()).searchParams.get('tab'))
      .toBe('detailed')

    // Второй заказ создаётся снова формой пассажира без [E2E]/[DRV] меток.
    // Это проверяет, блокирует ли оставшаяся child-запись Performer следующую работу водителя.
    const secondOrderId = await createClassicOrder()
    const secondInitial = await readOrder(passenger, secondOrderId)
    expect(Number(secondInitial.b_state)).toBe(1)
    expect(secondInitial.drivers ?? []).toHaveLength(0)
    await expectPassengerOrderCreated(passengerPage, secondOrderId)
    await acceptOrder(secondOrderId)

    const firstAfterSecond = await readOrder(passenger, firstOrderId)
    expect(Number(firstAfterSecond.b_state), 'первый заказ остаётся Canceled').toBe(3)
    expect(
      driverStateOf(firstAfterSecond, driver.userId),
      'старая child-запись первого заказа не меняется',
    ).toBe(DRIVER_STATE.Performer)

    await selectPassengerOrder(passengerPage, secondOrderId)
    await expectPassengerDriverPanel(
      passengerPage,
      secondOrderId,
      { state: DRIVER_STATE.Performer, driverId: driver.userId },
      'пассажир видит того же водителя у второго заказа',
    )

    test.info().annotations.push({
      type: 'real-backend',
      description: `firstOrderId=${firstOrderId}; secondOrderId=${secondOrderId}; driverId=${driver.userId}; firstParent=3; firstChild=3; emulator=false`,
    })
  } finally {
    for (const orderId of orderIds) {
      try {
        const snapshot = await readOrder(passenger, orderId)
        if (Number(snapshot.b_state) !== 3)
          await cancelOrder(passenger, orderId)
        await expect.poll(async() => Number((await readOrder(passenger, orderId)).b_state))
          .toBe(3)
      } catch (error) {
        console.error(`RB-E2E-002 CLEANUP FAILED: orderId=${orderId}: ${(error as Error).message}`)
        test.info().annotations.push({ type: 'cleanup-failed', description: `orderId=${orderId}` })
      }
    }
    await passengerContext.close()
    await driverContext.close()
  }
})
