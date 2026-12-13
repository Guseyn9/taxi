/**
 * TEST-E2E-011 — Classic: назначенный водитель отказывается до посадки,
 * заказ возвращается в поиск, второй водитель принимает его.
 *
 * Заказ готовится API fixture-ом (как в TEST-E2E-002), а все действия водителей
 * выполняются через настоящий UI. Это отделяет проверку FSM/доступности
 * водителей от нестабильного внешнего геокодера пассажирской формы.
 *
 * Проверяем:
 * - оба водителя видят один и тот же Classic-заказ до назначения;
 * - первый водитель принимает его через UI;
 * - после назначения заказ исчезает из списка второго водителя;
 * - первый водитель отказывается через UI;
 * - backend возвращает parent в Processing, первого водителя в Canceled;
 * - заказ снова появляется в открытом списке второго водителя;
 * - второй водитель принимает его через UI;
 * - backend содержит второго Performer, а первый остаётся Canceled.
 *
 * API используется только для подготовки заказа, чтения состояния и уборки.
 * Ни один бизнес-переход FSM из теста напрямую не вызывается.
 */

import { Browser, BrowserContext, Page, devices, expect, test } from '@playwright/test'
import { appUrl, driver2Account, driverAccount, passengerAccount } from './fixtures/accounts'
import { stubMapTiles } from './fixtures/appShell'
import {
  cancelOrder,
  cancelTestOrders,
  createStandardOrder,
  DRIVER_STATE,
  driverStateOf,
  getDriverCar,
  goOnline,
  ICar,
  ISession,
  ISweepResult,
  login,
  orderDriverStates,
  performersOf,
  readOrder,
  isOrderActiveFor,
} from './fixtures/taxiApi'
import {
  DRIVER2_STORAGE,
  DRIVER_STORAGE,
  PICKUP,
  DESTINATION,
  declineAssignedOrder,
  expectOrderInDriverList,
  openOrderCard,
  orderCard,
  takeOrderButton,
  clickOrderCard,
} from './fixtures/driverUi'
import {
  PASSENGER_STORAGE,
  expectOrderVisibleToPassenger,
  expectPassengerDriverState,
  selectPassengerOrder,
  passengerDriverId,
  selectPassengerOrder,
} from './fixtures/passengerUi'

test.describe.configure({ timeout: 12 * 60 * 1000 })

const ORDER_STATE = { Processing: 1, Approved: 2, Canceled: 3 } as const
const LABEL = 'CLASSIC-DECLINE-011'

interface IDriverRole {
  readonly title: string
  readonly session: ISession
  readonly car: ICar
  readonly context: BrowserContext
  readonly page: Page
}

let passenger: ISession
let passengerContext: BrowserContext
let passengerPage: Page
let driver1: IDriverRole
let driver2: IDriverRole
const createdOrders: string[] = []

const reason = (error: unknown) => (error as Error)?.message ?? String(error)

async function openSession(browser: Browser, storageState: string): Promise<BrowserContext> {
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

async function prepareDriver(
  browser: Browser,
  account: ReturnType<typeof driverAccount>,
  storage: string,
  title: string,
): Promise<IDriverRole> {
  const session = await login(account, title)
  const car = await getDriverCar(session)
  await goOnline(session, car, PICKUP)
  const context = await openSession(browser, storage)
  return { title, session, car, context, page: await context.newPage() }
}

function reportSweep(when: string, result: ISweepResult): void {
  if (result.cancelled)
    console.log(`E2E sweep (${when}): отменено тестовых заказов — ${result.cancelled}`)
  if (result.skipped.length)
    console.warn(
      `E2E sweep (${when}): не тронуто заказов — ${result.skipped.length} ` +
      `(${result.skipped.join(', ')}). Уборка отменяет только заказы с тестовыми метками.`)
}

test.beforeAll(async({ browser }) => {
  passenger = await login(passengerAccount(), 'пассажир')
  driver1 = await prepareDriver(browser, driverAccount(), DRIVER_STORAGE, 'водитель 1')
  driver2 = await prepareDriver(browser, driver2Account(), DRIVER2_STORAGE, 'водитель 2')

  expect(driver1.session.userId, 'водители должны быть разными пользователями')
    .not.toBe(driver2.session.userId)
  expect(driver2.car.cc_id, 'оба тестовых водителя должны иметь один класс машины для общего Classic-заказа')
    .toBe(driver1.car.cc_id)

  reportSweep('перед прогоном', await cancelTestOrders(passenger))

  passengerContext = await openSession(browser, PASSENGER_STORAGE)
  passengerPage = await passengerContext.newPage()
})

test.afterEach(async({}, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    for (const orderId of createdOrders) {
      const order = await readOrder(passenger, orderId).catch(() => undefined)
      const active = await isOrderActiveFor(passenger, orderId).catch(() => undefined)
      const diagnostic = order ?
        `orderId=${orderId} b_state=${order.b_state} active=${active} ` +
        `drivers=${JSON.stringify(orderDriverStates(order))} performers=${JSON.stringify(performersOf(order))}` :
        `orderId=${orderId} backend read failed`
      console.error(`E2E FAILURE DIAGNOSTICS: ${diagnostic}`)
      testInfo.annotations.push({ type: 'backend', description: diagnostic })
    }
  }

  while (createdOrders.length) {
    const orderId = createdOrders.pop() as string
    try {
      await cancelOrder(passenger, orderId)
      const cancelled = await readOrder(passenger, orderId)
      expect(Number(cancelled.b_state), `cleanup заказа ${orderId} подтверждён`)
        .toBe(ORDER_STATE.Canceled)
    } catch (error) {
      console.error(
        `E2E CLEANUP FAILED: orderId=${orderId} — отмените заказ вручную. Причина: ${reason(error)}`)
      testInfo.annotations.push({ type: 'cleanup-failed', description: `orderId=${orderId}` })
    }
  }
})

test.afterAll(async() => {
  await passengerContext?.close()
  await driver1?.context?.close()
  await driver2?.context?.close()
  if (!passenger)
    return
  try {
    reportSweep('после прогона', await cancelTestOrders(passenger))
  } catch (error) {
    console.error(`E2E SWEEP FAILED: ${reason(error)}`)
  }
})

async function expectDriverState(
  orderId: string,
  role: IDriverRole,
  expected: number,
  message: string,
): Promise<void> {
  await expect.poll(
    async() => driverStateOf(await readOrder(passenger, orderId), role.session.userId),
    { message, timeout: 90_000, intervals: [250, 500, 1_000, 2_000] },
  ).toBe(expected)
}

test('TEST-E2E-011 — Classic: отказ назначенного водителя возвращает заказ в поиск для второго водителя', async() => {
  // 1. Заказ Classic создаётся fixture-ом. Указан класс машины, но нет
  // driverId — заказ должен быть доступен обоим водителям этого класса.
  const orderId = await createStandardOrder(passenger, {
    pickup: PICKUP,
    destination: DESTINATION,
    carClassId: driver1.car.cc_id,
    label: LABEL,
    maxWaitingSeconds: 900,
  })
  createdOrders.push(orderId)

  const created = await readOrder(passenger, orderId)
  expect(created.b_id).toBe(orderId)
  expect(Number(created.b_state), 'заказ ожидает назначения').toBe(ORDER_STATE.Processing)
  expect(String(created.b_voting ?? '0'), 'заказ не Voting').toBe('0')
  expect(
    performersOf(created),
    'до принятия исполнителей нет',
  ).toEqual([])

  await expectOrderVisibleToPassenger(passengerPage, orderId)
  await selectPassengerOrder(passengerPage, orderId)

  // 2. Второй водитель открывает список заранее. Он должен видеть заказ,
  // затем потерять его после назначения первому и получить снова после отказа.
  await expectOrderInDriverList(driver2.page, orderId)

  // 3. Первый водитель принимает заказ настоящим кликом.
  await openOrderCard(driver1.page, orderId)
  const take1 = takeOrderButton(driver1.page)
  await expect(take1, 'первому водителю доступно принятие').toBeVisible({ timeout: 60_000 })
  await expect(take1).toBeEnabled({ timeout: 60_000 })
  await take1.click()

  await expectDriverState(
    orderId, driver1, DRIVER_STATE.Performer,
    'первый водитель стал Performer на backend',
  )
  const assigned1 = await readOrder(passenger, orderId)
  expect(Number(assigned1.b_state), 'заказ перешёл в Approved').toBe(ORDER_STATE.Approved)
  expect(performersOf(assigned1), 'первый водитель — единственный исполнитель')
    .toEqual([driver1.session.userId])
  await expectPassengerDriverState(
    passengerPage, DRIVER_STATE.Performer,
    'пассажир видит назначенного первого водителя',
  )
  expect(await passengerDriverId(passengerPage), 'пассажиру показан первый водитель')
    .toBe(driver1.session.userId)

  await expect(
    orderCard(driver2.page, orderId),
    'назначенный заказ исчезает из списка второго водителя',
  ).toBeHidden({ timeout: 120_000 })

  // 4. Первый водитель отказывается через интерфейс. Endpoint из теста не
  // вызывается; результат подтверждается только независимым чтением backend.
  await declineAssignedOrder(driver1.page)

  await expect.poll(
    async() => Number((await readOrder(passenger, orderId)).b_state),
    { message: 'после отказа заказ возвращается в Processing', timeout: 90_000 },
  ).toBe(ORDER_STATE.Processing)
  await expectDriverState(
    orderId, driver1, DRIVER_STATE.Canceled,
    'первый водитель снят с заказа и имеет c_state=Canceled',
  )

  const returned = await readOrder(passenger, orderId)
  expect(Number(returned.b_state), 'parent вернулся в поиск').toBe(ORDER_STATE.Processing)
  expect(driverStateOf(returned, driver1.session.userId), 'первый водитель отказался')
    .toBe(DRIVER_STATE.Canceled)
  expect(performersOf(returned), 'после отказа исполнителя нет').toEqual([])
  expect(await isOrderActiveFor(passenger, orderId), 'заказ остаётся активным у пассажира')
    .toBe(true)

  // 5. Список второго водителя всё ещё открыт: появление карточки доказывает
  // повторную публикацию заказа без ручной перезагрузки страницы.
  await expect(
    orderCard(driver2.page, orderId),
    'после отказа заказ возвращается в список второго водителя',
  ).toBeVisible({ timeout: 120_000 })

  await clickOrderCard(driver2.page, orderId)
  const take2 = takeOrderButton(driver2.page)
  await expect(take2, 'второму водителю доступно принятие возвращённого заказа')
    .toBeVisible({ timeout: 60_000 })
  await expect(take2).toBeEnabled({ timeout: 60_000 })
  await take2.click()

  await expectDriverState(
    orderId, driver2, DRIVER_STATE.Performer,
    'второй водитель стал Performer на backend',
  )

  const assigned2 = await readOrder(passenger, orderId)
  expect(Number(assigned2.b_state), 'заказ снова Approved после принятия вторым водителем')
    .toBe(ORDER_STATE.Approved)
  expect(performersOf(assigned2), 'второй водитель — единственный исполнитель')
    .toEqual([driver2.session.userId])
  expect(driverStateOf(assigned2, driver1.session.userId), 'первый водитель остаётся отказавшимся')
    .toBe(DRIVER_STATE.Canceled)
  await expectPassengerDriverState(
    passengerPage, DRIVER_STATE.Performer,
    'пассажир видит второго назначенного водителя',
  )
  expect(await passengerDriverId(passengerPage), 'пассажиру показан второй водитель')
    .toBe(driver2.session.userId)
})
