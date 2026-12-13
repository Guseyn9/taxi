# Архитектура

Обзорный документ по репозиторию `taksi_proj`. Детали — в соседних файлах:
[MAP_CHANNEL.md](MAP_CHANNEL.md), [STATE_AND_API.md](STATE_AND_API.md),
[MOCK_MODE.md](MOCK_MODE.md), [REPOSITORY_MAP.md](REPOSITORY_MAP.md),
[STAGE1_REPORT.md](STAGE1_REPORT.md), [SURFACE_MODEL.md](SURFACE_MODEL.md).

---

## Что это за приложение

Веб-приложение такси с двумя ролями в одной кодовой базе:

- **водитель** — «радар» заказов на карте, отклики/офферы, ведение поездки;
- **пассажир/клиент** — форма заказа, выбор водителя из откликнувшихся, live-заказ.

Роль определяется полем `u_role` пользователя, от неё зависит редирект на
`/driver-order` или `/passenger-order`. Приложение также умеет работать внутри
React Native WebView: `App.tsx` посылает `{type:'SYSTEM', message:'START'}` в
`window.ReactNativeWebView`, если тот присутствует.

Проект мигрирует на **Platform Core** — архитектурный стандарт заказчика:

```
Environment → Provider → Mapper → Channel → Interaction Contract → Application
```

Карта водителя — один из **каналов** взаимодействия. Stage 1 миграции завершён.

Следующим этапом развития Platform Core является выделение универсального слоя
**Platform Interface (PI)**.

Platform Interface располагается между Platform Core и Platform Channel и
отвечает за преобразование состояния платформы в пользовательское представление.
PI не содержит бизнес-логики и не заменяет Platform Channel. Каждый Platform
Channel реализует один или несколько способов представления (Surface),
определённых Platform Interface.

Первая реализация использует существующий `Map Channel`. На следующих этапах
аналогичным образом будут подключены HUD, List, Simple и Chat без изменения
Platform Core и Interaction Contract.

## Стек

| Слой | Технология |
|---|---|
| Сборка | **Эджектнутый CRA**, webpack 5.98 напрямую (`react-scripts` в зависимостях отсутствует, конфиги в `config/`, скрипты в `scripts/`) |
| UI | React **19**, TypeScript 5.7 (`target: es5`, `strict`), SCSS, MUI |
| Карты | Leaflet 1.9.4 + react-leaflet 5, `leaflet.markercluster` |
| Состояние | Redux 5 на `createStore`, паттерн `connect`, redux-saga + redux-thunk, Immutable.js |
| Роутинг | react-router-dom 6, страницы через `React.lazy` |
| Сеть | axios 0.21 → бэкенд **ibronevik** (`https://ibronevik.ru/taxi/c/{config}/api/v1`) |

Пакетный менеджер — **npm** (`package-lock.json` v3, `yarn.lock` отсутствует).
Тайпчек без сборки: `npx tsc --noEmit`. Прод-сборка (`npm run build`) сама гоняет
блокирующую проверку типов через `ForkTsCheckerWebpackPlugin`.

## Бутстрап

```
src/index.tsx
  ./preBootstrap
  React.StrictMode
    BrowserRouter
      Provider store={store}            ← src/state
        LocalizationProvider (moment)
          HelmetProvider
            App.tsx
              initUser(), activateChatServer() каждые 30 с
              Theme → AppRoutes + ModalHost
```

Роуты объявлены в `src/Routes.tsx`. Если конфигурация сервера не загрузилась
(`configSelectors.status !== Success`), вместо роутера рендерится заглушка
«база недоступна».

| Путь | Страница | Роль |
|---|---|---|
| `/passenger-order` | `pages/Passenger` | пассажир |
| `/driver-order` | `pages/Driver` | водитель |
| `/driver-order-test` | `pages/Driver` (тот же компонент) | водитель, тестовый алиас |
| `/driver-order/:id` | `pages/Order` | водитель, детали одного заказа |
| `/sandbox` | `pages/Sandbox` | dev |
| `/*` | редирект по `u_role` | — |

## Структура src/

| Папка | Назначение |
|---|---|
| `pages/` | Экраны: `Driver/` (карта + списки заказов), `Passenger/` (форма заказа + FSM интерфейса), `Order/` (детали заказа), `Sandbox/` |
| `components/` | ~50 папок: примитивы (`Button`, `Input`, `slider`), доменные виджеты (`MiniOrder`, `CarClassBadge`, `PassengerLiveOrder`), система модалок (`modals/` c `ModalHost` + `ModalStack`), общая карта (`Map/`), `JSONForm` (рендер форм по схеме), `DriverEmulatorPanel` |
| `state/` | Redux: 10 модулей одинаковой структуры (`constants`/`reducer`/`actionCreators`/`selectors`/`sagas`), сборка в `rootReducer.ts` и `rootSaga.ts` |
| `API/` | Клиент бэкенда, по файлу на домен: `order.ts`, `auth.ts`, `user.ts`, `car.ts`, `location.ts`, `way.ts`, `polygon.ts`; `index.ts` — barrel + геокодинг/маршруты/файлы |
| `platform/` | **Platform Core**: `interaction-contract/` (внешний пакет, менять запрещено) и `map-channel/` (наш канал карты) |
| `tools/` | Рабочая лошадка хелперов: `utils`, `api`, `convert`, `hooks`, `maps` (граф дорог), `driverOffer`, `markerMock`, `emulatorMode`, логгеры (`flowLog`, `rawLog`, `frontendLog`), `reliableTime` |
| `types/` | Общие типы: `types.ts` (домен — `IOrder`, `IUser`, `IDriver`, `ICar`, `EUserRoles`, `EBookingDriverState`), утилитарные типы, ambient-декларации |
| `constants/` | Статические таблицы: `images.ts`, `icons.ts`, `classAuto.ts`, `orders.ts`, `candidates.ts` |
| `localization/` | Своя реализация `t()` + `TRANSLATION`, без i18next. Словарь приходит с сервера в `window.data`, есть встроенные фолбэки для `ru`/`en`/`fr`/`ar` |
| `assets/` | Картинки, иконки (наборы `default/` и `GHA/`), шрифты |
| `HOCs/` | Один файл — `withLayout.tsx`, оборачивает страницу в `components/Layout` |
| `utils/` | Один файл — `cookies.ts`. Практически вырожденная папка: всё остальное живёт в `tools/` |
| `config/`, `lib/` | ⚠️ **Не код приложения.** Устаревшие копии корневых `config/` и `lib/`. Сборка использует корневые. См. [REPOSITORY_MAP.md](REPOSITORY_MAP.md) |

## Две карты — не путать

В проекте **две независимые карты Leaflet**. Друг друга они не импортируют; общий
код — `SmoothRotatingMarker`, хелперы `tools/`, граф дорог из `state/areas` и общая
инфраструктура (`API`, `localization`, `types`).

Важный нюанс для правок: часть хелперов не переиспользована, а **продублирована** —
в обоих файлах отдельно объявлены одноимённые `safeLeafletAction`,
`isLeafletMapConnected`, `makeRoutePointsSafe`, `makeLocalRoutePoints`,
`trimRoutePointsToPosition`, `saveLastBrowserGeolocation`. Правка в одной карте
**не** попадает в другую. Патчи Leaflet против гонок жизненного цикла есть у обеих
(в карте водителя — `patchLeafletLifecycleForDriverMap`, `DriverMapErrorBoundary`).

| | `src/pages/Driver/Map.tsx` | `src/components/Map/index.tsx` |
|---|---|---|
| Экспорт | `connector(DriverOrderMapMode)` | `connector(Map)` |
| Кто рендерит | только `pages/Driver/index.tsx` (вкладка «Карта») | `pages/Passenger/index.tsx` и `components/modals/MapModal.tsx` |
| Смысл | **много заказов** вокруг водителя: выбрать, куда ехать | **один заказ** и его водители-кандидаты |
| Режимы | вкл/выкл мок-режима | переключается по `EMapModalTypes`: `Client`, `OrderDetails`, `VotingNavigation`, `TakePassenger` |
| Особенности | ранжирование по прибыльности, таймеры жизни заказа, **канал Platform Core**, кластеризация маркеров (только в мок-режиме, `MockClusterLayer`) | цветные маршруты по водителям, анимация подъезда, `invalidateSize()` с ретраями при открытии панели/модалки |

Точная формулировка: `components/Map` — **общая/модальная** карта. Она пассажирская
по основному режиму, но именно её открывает `MapModal`, в том числе из водительских
экранов (`pages/Order` ставит `OrderDetails` и `VotingNavigation`). Называть её
«пассажирской» — упрощение.

**В задачах Platform Core трогается только `pages/Driver/Map.tsx`.**

## Поток данных карты водителя

```
              ┌─ ЗАКАЗЫ С БЭКЕНДА ────────────────────────────────┐
              │ state/orders: саги-вотчеры с адаптивным поллингом   │
              │   activeOrders  → POST /drive?fields=00000000u1     │
              │   readyOrders   → POST /drive/now                   │
              │   historyOrders → POST /drive/archive               │
              └────────────────────┬─────────────────────────────┘
                                       │ activeOrders / readyOrders
                                       ▼
                          pages/Driver/index.tsx
                       (connect: ordersSelectors + вотчеры)
                                       │
        ┌──────────────────────────────┴──────────────────────────┐
        │ ВОТЧЕРЫ ЗАПУСКАЮТСЯ, ТОЛЬКО ЕСЛИ:                        │
        │   u_role === Driver                                      │
        │   И запущен режим эмулятора (isAnyBrowserEmulatorRunning)│
        │   И мок-режим маркера ВЫКЛючен                           │
        │ Иначе запроса нет вообще: саги принудительно очищают стор │
        │ (isDriverEmulatorOnlyUiForcedEmpty, 'emulator_not_running')│
        └──────────────────────────────┬──────────────────────────┘
                                       │ props: user, activeOrders, readyOrders
                                       ▼
              <DriverMap /> = connector(DriverOrderMapMode)
                    connect: wayGraph ← state/areas
                    dispatch: getOrder, setRatingModal, setMessageModal,
                              setOrderCardModal, getAreasBetweenPoints
                                       │
                                       ▼
                       DriverOrderMapModeContent
                                       │
        ┌─ МОК-РЕЖИМ ─────────────────┴──────────────────────────┐
        │ mockBundle = buildMockDriverOrders(u_id, mockCenter)     │
        │ подменяет activeOrders/readyOrders, сеть выключена       │
        └─────────────────────────────┬──────────────────────────┘
                                       │
                                       ▼  ВЫХОД
        ┌──────────────────────────────────────────────────────────┐
        │ 1. Interaction Contract  ← намерения карты                │
        │ 2. Snapshot projection   ← user/orders/availableActions   │
        │ 3. backend gateway       ← API скрыт за adapter boundary  │
        │ 4. UI effects            ← modal/refresh/navigation       │
        └──────────────────────────────────────────────────────────┘
```

Ключевое про источник заказов: карта **не запрашивает заказы сама**. Сейчас их
приносят саги модуля `orders`, `LegacyReduxSnapshotProvider` формирует PI Snapshot,
а Driver projection отдаёт карте read-only представление. Родительские props
сохранены только как bootstrap fallback на период миграции.

**Штатный путь водителя:** Driver UI запускает polling активных, готовых и
исторических заказов независимо от наличия эмулятора. Saga не подменяет ответы
backend пустыми списками при выключенном эмуляторе. Selectors отдельно фильтруют
эмуляторные заказы в обычном режиме; browser-emulator режим сохраняет собственную
фильтрацию. Внешний флаг `driverEmulator=1` больше не является условием получения
реальных заказов с backend.

Мок-режим маркера остаётся отдельным условием: он может подменять источник
координат/маршрута, но не должен отключать штатный backend polling заказов.

## Место Platform Core

```
        КАРТА (канал)                    ГРАНИЦА                 ПРИЛОЖЕНИЕ
┌─────────────────────────┐                            ┌────────────────────────┐
│ тап по заказу           │──► Action ══════════════►  │ MapApplicationHandler  │
│ (2 ветки рендера)       │    driver.order.select     │  валидация +           │
│                         │                            │  publish Event         │
│ UI-подписчик:           │◄── Event ═══════════════   │  (про UI не знает)     │
│  !mockEnabled →         │    driver.order.selected   └────────────────────────┘
│  setOrderCardModal      │
├─────────────────────────┤
│ DRIVER ACTIONS:         │
│ arrive/start/finish     │──► Action/Event gateway ──► Backend Adapter
│ confirm boarding        │──► Action/Event gateway ──► Backend Adapter
│ open card/request areas │──► Action/Event gateway ──► UI subscriber
│ reverse geocode/route   │──► Backend Adapter
│ user/orders             │◄── PI Snapshot projection
└─────────────────────────┘
```

**Уже через контракт:** выбор заказа тапом по маркеру — `driver.order.select` →
`driver.order.selected`. Пара Action/Event публикуется на обоих путях рендера (мок и
боевой) **безусловно**; условным остаётся только побочный эффект — открытие карточки
(`if (mockEnabled) return` в UI-подписчике `useMapChannel.ts`). Прикладной обработчик
про мок-режим и модалки не знает вовсе.

**Актуально на 2026-08-08:** прямых вызовов `API.*` из карты и других UI-каналов
нет. Lifecycle карты работает через Action/Event, backend скрыт за adapter
boundary, а Driver presentation читается из Snapshot projection. Исходный аудит
и миграционные якоря сохранены в [STATE_AND_API.md](STATE_AND_API.md).
Порядок этапов — [ROADMAP_PLATFORM_CORE.md](ROADMAP_PLATFORM_CORE.md).

Сохраняющиеся временные части: Snapshot наполняется из Redux, а backend gateway
вызывает legacy API. Обе реализации находятся за интерфейсами PI и заменяются при
подключении серверного Domain API без изменения компонентов карты.

### Platform Interface

Platform Interface является промежуточным слоем между Platform Core и Platform
Channel.

```text
Platform Core
        │
        ▼
Platform Interface
        │
        ▼
Platform Channel
        │
        ▼
User
```

Platform Interface определяет:

- форму представления пользовательского взаимодействия (Surface);
- пользовательское представление состояния системы;
- навигацию между представлениями;
- доступные действия пользователя.

Platform Channel остаётся адаптером конкретной платформы или технологии (Web,
Mobile, Telegram, WhatsApp и т.д.) и реализует возможности Platform Interface
средствами соответствующей среды.

Подробное описание модели Surface приведено в
[SURFACE_MODEL.md](SURFACE_MODEL.md).

## Архитектурные инварианты

Семь правил, которые обязаны выполняться на каждом этапе. Нарушение любого — это не
«технический долг», а расхождение с архитектурой: его чинят до приёмки этапа, а не
после.

**1. Контракт не содержит бизнес-логики.**
`src/platform/interaction-contract/` — побайтовая копия upstream: типы, интерфейс и
иерархия ошибок. Ни одного `if` про заказы, водителей и модалки. Проверка: файлы
контракта не импортируют ничего из проекта.

**2. Mapper — чистое преобразование.**
Не знает про Backend, Redux, React и мок-режим; без состояния, без I/O, без Browser
API. Время и `correlationId` инжектируются транспортом, а не берутся из `Date.now()`
внутри. Следствие: Mapper тестируется без окружения, а одинаковый вход всегда даёт
одинаковый Action. Невалидный вход — `null`, а не исключение: путь клика не бросает.

**3. Channel не принимает решений.**
`MapChannel` — транспорт и наблюдаемость: позвать Mapper, отдать Action в контракт,
отдать Event наружу, залогировать обе стороны. Никаких «а если мок — то...». Любой
`if` про домен в канале — нарушение.

**4. Provider не ходит в Backend.**
Сторона канала поставляет события источника (карта, голос, мессенджер) и не общается
с бэкендом напрямую. Сеть — за границей контракта, на стороне приложения. На Stage 1
Provider не выделен отдельным файлом; правило действует с момента его появления.

**5. Platform Core не зависит от React и Redux.**
`src/platform/**` не импортирует `react`, `react-redux`, `@reduxjs/*` и модули
`src/state/**` — единственное исключение — React-адаптер `useMapChannel.ts`, чья
работа как раз и состоит в том, чтобы быть этим адаптером. Ядро (протокол, контракт,
Mapper, Channel, Handler) переносится в другое приложение без единой правки.

**6. Прикладной обработчик не знает про UI.**
Handler валидирует и публикует Event. Открывать модалку, навигировать, подсвечивать
маркер — работа UI-подписчика. Следствие: Event всегда уходит раньше UI-действия, и
состояние «Event опубликован, а интерфейс не отреагировал» недостижимо по построению,
а не по соглашению.

**7. Каждая итерация функционально эквивалентна предыдущей.**
Перевод действия на контракт не меняет наблюдаемое поведение приложения: те же
запросы, те же модалки, тот же тайминг. Формат строк `[InteractionContract]` —
механизм приёмки и меняться не должен. Доказательство эквивалентности — часть сдачи
этапа, а не обещание.

**8. Новый архитектурный уровень не вводится без доказанной необходимости (ADR-00X).**
Interaction Model — или любой другой уровень между существующими — не появляется в
диаграмме `Platform Core → Platform Interface → Surface → Platform Channel` до тех
пор, пока минимум два независимых Surface не продемонстрируют общий слой логики
взаимодействия, который невозможно естественно разместить ни в Platform Interface,
ни в самих Surface. До этого момента такая логика остаётся внутри конкретных Surface,
даже если это делает их асимметрично сложнее друг друга.

**9. Разрастание Platform Interface решается декомпозицией, а не новым уровнем (ADR-00Y).**
Platform Interface может делиться на внутренние модули (Registry, Navigation, Voice
Routing, Lifecycle и др.), если эти модули реализуют разные обязанности самого
Platform Interface. Такая декомпозиция не образует самостоятельного архитектурного
уровня и не меняет публичную модель Platform Core → Platform Interface → Surface →
Platform Channel. Критерий деления — обязанность слоя, а не размер файла.

**10. Внутренние модули слоя не зависят друг от друга циклически.**
Если слой (например, Platform Interface) декомпозирован на внутренние модули по
правилу 9, эти модули подключают друг друга только через публичные контракты слоя,
а не через прямые взаимные импорты. Правило действует для любой будущей внутренней
декомпозиции — не только Platform Interface, — чтобы декомпозиция не превращалась в
скрытый монолит с циклическими связями.

## Что стоит знать до первой правки

- `src/platform/interaction-contract/` — **внешний пакет**, побайтовая копия upstream
  (сверка по md5 делалась при переносе; автоматической проверки в репозитории нет).
  Любая правка, включая форматирование, ломает контракт.
- `driver-emulator/` — отдельный Node-проект заказчика, **не трогать**.
- Заказы в сторе кэшируются по **сырому** `b_id` — приводить тип (`String(...)`)
  нельзя, иначе промах по кэшу.
- Ошибки бэкенда приходят с HTTP 200, axios на них не реджектит. Признаков **два** и
  они используются вперемешку: `status === 'error'` (большинство функций `API/`) и
  `code !== '200'` (саги `orders`). Проверка только одного из них пропускает часть
  ошибок.
- `pre-build.js` перезаписывает отслеживаемый `src/version.json` при каждом
  `npm start` / `npm run build` — рабочее дерево «пачкается» само.
- В репозитории много артефактов прошлых сессий (`FIX_REPORT_*.txt`, дубли корневых
  файлов в `src/`, `public/`, `scripts/`). Ориентиры — в
  [REPOSITORY_MAP.md](REPOSITORY_MAP.md).
