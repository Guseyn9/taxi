# Реестр плановых тестов пилота — Passenger / Driver

Дата: 2026-12-08  
Репозиторий: `Guseyn9/taxi`  
Ветка документации: `audit/frontend-inventory`  
Основа: `taxi/docs/audit/PILOT-TEST-COVERAGE-PLAN.md` и `taxi/docs/audit/FRONTEND-TRACK1-A5-TEST-GAP-MATRIX.md`  
Статус: **реестр сформирован; инвентаризация существующих spec-файлов и реализация тестов не выполнены**

## 1. Назначение и правила ведения

Реестр — промежуточный рабочий слой между:
1. инвентаризацией уже существующих Jest/Playwright тестов;
2. решением, какие проверки переиспользовать, расширить или написать;
3. реализацией и выполнением недостающих тестов.

Каждая строка — самостоятельный проверяемый сценарий с наблюдаемым результатом. Наличие похожего теста в репозитории не означает, что строка закрыта: сначала требуется сопоставить его фактические действия, тестовые данные, режим приложения, backend readback и cleanup.

**Статусы покрытия:**
- `NOT_INVENTORIED` — существующие тесты ещё не сопоставлены со сценарием.
- `EXISTS_PARTIAL` — найдено частичное доказательство; остаются пробелы по условиям или assertions.
- `EXISTS_ADEQUATE` — существующий тест полностью удовлетворяет критериям строки и повторно проверен.
- `TO_IMPLEMENT` — теста нет, требуется реализация.
- `IMPLEMENTED_NOT_RUN` — реализация есть, подтверждённого прогона нет.
- `PASSED` — выполнен по указанному профилю и критериям.
- `BLOCKED` — выполнение невозможно из-за явно записанной зависимости.

До инвентаризации всем строкам присвоен `NOT_INVENTORIED`. Это не утверждение об отсутствии тестов.

Профили:
- **U** — Jest unit/component, изолированные данные.
- **C** — contract/integration на контролируемых ответах и детерминированном сервере.
- **L** — Playwright с live Gruzvill API.
- **P** — физические устройства, фактическая пилотная сборка, обычный production mode, эмуляторы отключены.
- **O** — репетиция оператора/полевого процесса.

Приоритет:
- **P0** — NO-GO, обязательно для допуска пилота.
- **P1** — обязательно, если функция включена; иначе её отключение и недоступность должны быть проверены.
- **P2** — вне обязательного допуска текущего пилота.

## 2. Реестр

### 2.1 Критический путь заказа и назначения — P0

| ID | Профиль | Плановый тест / действие | Обязательные проверки и ожидаемый результат | Статус покрытия |
|---|---|---|---|---|
| REG-001 | P | Идентичность пилотной сборки | Зафиксированы frontend commit/build ID, backend deployment fingerprint, tenant, API base, канал установки и OS; тестируемая сборка совпадает с установленной у пилотных участников | NOT_INVENTORIED |
| REG-002 | P + L | Обычная видимость заказа без эмулятора | Все emulator flags/processes выключены; Passenger создаёт заказ через UI; подходящий Driver видит именно этот заказ обычным путём; нет query flag, synthetic order или API assignment | NOT_INVENTORIED |
| REG-003 | P | Видимость по eligibility | Подходящий водитель видит заказ, неподходящий — нет; backend и UI согласны по eligibility; проверяются границы города/полигона, времени, расстояния и класса машины согласно контракту | NOT_INVENTORIED |
| REG-004 | P | Реальная геолокация Driver | Координаты поступают с физического устройства; источник не Playwright, не browser override и не emulator; проверяются permission denied, approximate/precise, stale fix, background/resume и восстановление сети | NOT_INVENTORIED |
| REG-005 | L + P | Standard: создание и принятие | Passenger создаёт Standard через UI; backend сохраняет Standard; Driver принимает тот же order ID; backend назначает ровно этого driver/vehicle; Passenger видит подтверждённое назначение | NOT_INVENTORIED |
| REG-006 | L + P | Voting: два кандидата и выбор пассажира | Два разных Driver account видят один заказ; оба candidate response сохранены; Passenger выбирает одного; backend назначает выбранного; второй не отображается как назначенный; reload не меняет выбор | NOT_INVENTORIED |
| REG-007 | L + P | Offer: два предложения и выбор | Два разных Driver account отправляют предложения; Passenger видит точные условия и выбирает одно; backend assignment соответствует выбранному предложению; альтернативное предложение не становится назначением | NOT_INVENTORIED |
| REG-008 | L + P | Синхронизация Passenger ↔ Driver по одному order ID | Для Standard, Voting и Offer сверяются backend readback и оба UI на этапах create, candidate/offer, select, assigned, en route и arrival/pickup boundary | NOT_INVENTORIED |
| REG-009 | U + C + L | Fallback кандидата | Основной кандидат недоступен/отказывает; fallback одинаково отображается в PassengerLiveOrder, VotingForm и backend; нет возврата к устаревшему кандидату | NOT_INVENTORIED |
| REG-010 | U + C + L | Устаревший выбор после reload | Устаревший localStorage, задержанный ответ и перезагрузка не восстанавливают прежнего кандидата/водителя; отображается только актуальное серверное состояние | NOT_INVENTORIED |
| REG-011 | U + C + L | Повторный клик / двойная отправка команды | Повторные клики до ответа не создают несколько заказов/назначений; проверяется количество запросов и записей backend, а не только disabled state кнопки | NOT_INVENTORIED |
| REG-012 | U + C + L | Timeout до commit и повтор | При timeout до server commit клиент безопасно повторяет операцию; в итоге один корректный результат и не более одного заказа/назначения | NOT_INVENTORIED |
| REG-013 | U + C + L | Timeout после server commit | Если сервер выполнил команду, но ответ потерян, клиент сначала reconciles неизвестный результат; повтор не создаёт дубль и не показывает ложную ошибку/успех | NOT_INVENTORIED |
| REG-014 | U + C + L | Конкурирующие accept/select | Два конкурирующих действия на один заказ не приводят к двум назначениям; backend хранит одно авторитетное назначение; оба UI сходятся к нему | NOT_INVENTORIED |
| REG-015 | C + L + P | Изоляция заказов и ролей | Passenger A не читает/не отменяет/не меняет заказ B; Driver A не принимает чужой или недопустимый заказ; сервер отклоняет запрещённые команды | NOT_INVENTORIED |
| REG-016 | C + L + P | Смена аккаунта / logout / expired token | После logout/account switch предыдущие order, phone и driver selection не остаются доступны; истёкший токен не позволяет читать или менять состояние | NOT_INVENTORIED |
| REG-017 | L + P | Отмена Passenger до назначения | Passenger отменяет заказ через UI; backend закрывает его; заказ исчезает из доступных Driver; открытый устаревший экран Driver не позволяет принять отменённый заказ | NOT_INVENTORIED |
| REG-018 | L + P | Отказ выбранного Driver / возврат в поиск | Выбранный водитель отказывается или становится недоступен до pickup; заказ переходит в определённое безопасное состояние; Passenger не видит старое назначение как подтверждённое | NOT_INVENTORIED |
| REG-019 | U + C + L + P | Reload / reconnect / background-resume | До pickup оба приложения перезагружаются, теряют/восстанавливают сеть или возобновляются из background; восстанавливается авторитетный order/assignment без дублей | NOT_INVENTORIED |
| REG-020 | C + P | Cache и mixed-version client | Cold/warm cache, старая вкладка при deploy, resume после обновления, прерванное обновление assets и rollback; несовместимый клиент не может создавать/принимать/назначать заказы | NOT_INVENTORIED |
| REG-021 | C + L + O | Пауза сервиса / maintenance | Оператор включает паузу; обе роли видят состояние; сервер блокирует новые create/publish/accept; активные принятые заказы остаются доступны и не повреждаются; resume восстанавливает работу | NOT_INVENTORIED |
| REG-022 | O + P | Операторский fallback и инцидент | Оператор находит заказ по ID, связывается с участниками, выполняет только утверждённую ручную координацию, сообщает об outage и сверяет состояние после восстановления; ручное действие не создаёт скрытого assignment | NOT_INVENTORIED |
| REG-023 | C + P + O | Наблюдаемость lifecycle | По order ID коррелируются mode, время, actor role, результат/класс ошибки, client build и tenant; различимы create/exposed/candidate/selected/assigned/arrived/pickup; секреты отсутствуют в логах | NOT_INVENTORIED |

### 2.2 Условные функции и post-pickup — P1/P2

| ID | Профиль | Плановый тест / действие | Обязательные проверки и ожидаемый результат | Статус покрытия |
|---|---|---|---|---|
| REG-024 | U + C + L | Passenger Chat | Если включён: connect/auth, send/receive, reconnect, duplicate delivery, unread и изоляция аккаунтов. Если выключен: entry point скрыт и endpoint недоступен клиентскому сценарию | NOT_INVENTORIED |
| REG-025 | U + C + L | Rating | Если включён: точный stars/comment/tip payload, HTTP и business errors, timeout ambiguity, duplicate submission, retry и durable readback. Если выключен — недоступен | NOT_INVENTORIED |
| REG-026 | U + C + L | Waiting time / customer price | Если изменение доступно до pickup: валидные/невалидные значения, HTTP-200 business error, authority/expiry, rollback и UI reconciliation. Иначе функция отключена и недоступна | NOT_INVENTORIED |
| REG-027 | L + O | Post-pickup lifecycle / boarding code | Проверить start/finish/cancel bookkeeping и UI кода; verbal fallback разрешён. Ошибка повышается до P0 только при влиянии на безопасность, авторизацию или чужой заказ | NOT_INVENTORIED |
| REG-028 | O | Cash settlement вне приложения | Инструкции пилота однозначно задают offline meter или устную договорённость при посадке; app fare calculation и post-trip bookkeeping не являются gate | NOT_INVENTORIED |
| REG-029 | C + P + O | Registration / uploads | Если включены self-registration/upload: тип/размер файла, server-side validation, private ACL и onboarding authorization. Иначе public registration/upload выключены и недоступны | NOT_INVENTORIED |

### 2.3 Сквозные проверки надёжности набора — P0

| ID | Профиль | Плановый тест / действие | Обязательные проверки и ожидаемый результат | Статус покрытия |
|---|---|---|---|---|
| REG-030 | L | Повторяемость критических E2E | Каждый критический live E2E проходит 3 последовательных изолированных раза с retries=0; любой сбой сбрасывает серию после анализа причины | NOT_INVENTORIED |
| REG-031 | L | Backend readback как независимое доказательство | UI assertions дополняются независимым backend readback; зелёный optimistic UI без подтверждённого серверного состояния не засчитывается | NOT_INVENTORIED |
| REG-032 | L + O | Изоляция и уборка тестовых заказов | Прогоны последовательны; каждый созданный order ID учтён; cleanup подтверждён backend readback; чужие активные заказы не затрагиваются; нет остаточных тестовых заказов | NOT_INVENTORIED |
| REG-033 | L | Безопасность артефактов E2E | Trace, screenshot, video, HTML/JSON report и error context проверены на токены, пароли, cookies, auth hashes, OTP и boarding codes; секретные артефакты не сохраняются | NOT_INVENTORIED |
| REG-034 | P + O | Финальная проверка выключенных P1-функций | Каждая P1-функция, исключённая из пилота, скрыта/выключена и не может быть вызвана прямым UI/API путём, доступным обычному клиенту | NOT_INVENTORIED |

## 3. Связь с текущими доказательствами

На момент формирования реестра известны следующие факты из плана покрытия:
- существующий Jest baseline: 51 suite / 412 tests passed на pinned source; он не доказывает покрытие перечисленных сценариев;
- в Playwright имеется 12 spec-файлов и live Gruzvill API; каждый spec ещё требуется классифицировать по источнику создания заказа, действиям UI/API, emulator flags, geolocation, ролям, backend assertions и cleanup;
- TEST-E2E-009 ранее описан как Standard UI-originated cross-role flow; это предварительное свидетельство, не автоматическое закрытие REG-005/008;
- TEST-E2E-008 описан как UI-originated Passenger creation без полного водительского пути; это предварительное свидетельство для REG-005/REG-006/REG-007 только в части создания;
- обычный dispatch без эмулятора и физический GPS не доказаны;
- существующие A5 gaps включают fallback consistency, terminal command races, passenger completion, Chat/Rating/price-specific checks и account/reload recovery.

Эти сведения — стартовые указатели для инвентаризации, а не статусы PASS. При классификации каждого spec нужно сослаться на файл, тест/describe/it, конкретные assertions и backend readback.

## 4. Обязательные поля при последующей инвентаризации

Для каждой строки заполнить:
1. **Existing evidence** — путь файла, имя теста, строки/блоки кода и краткое описание реального поведения.
2. **Coverage verdict** — `EXISTS_ADEQUATE`, `EXISTS_PARTIAL`, `TO_IMPLEMENT` или `BLOCKED`.
3. **Implementation target** — существующий spec/helper или новый файл; не менять audit branch.
4. **Data and actors** — Passenger/Driver account count, order fixture, distinct driver identities, tenant.
5. **Execution safety** — mutating или read-only, live tenant impact, serialization, cleanup.
6. **Assertions** — UI, API request/response, backend readback, cross-role consistency.
7. **Run evidence** — profile, commit/build IDs, run URL/artifact, retries, result, date.
8. **Owner / dependency** — ответственный и блокирующая зависимость.

## 5. Правила реализации и зачёта

- Реализация тестов ведётся в отдельной рабочей ветке; audit branch остаётся документационной.
- API разрешён для auth, setup, независимого readback и cleanup. API не должен выполнять бизнес-действие, которое заявлено как проверяемое UI-действие.
- Любой API-created order fixture явно маркируется как fixture и не засчитывается как UI-originated creation.
- Live-mutating сценарии не запускаются параллельно; нужен согласованный run window, предварительный снимок активных заказов и проверенная уборка.
- Для REG-002/004 профиль L не заменяет профиль P: query/emulator bypass и browser-injected geolocation не являются доказательством обычной работы физического устройства.
- Любой P0 PASS относится только к конкретным pinned frontend/backend builds, tenant и профилю исполнения.
- Retry-success не считается стабильным PASS.
- Статус PASS нельзя присваивать по факту наличия теста или успешного вызова helper; нужны проверки ожидаемого бизнес-состояния.

## 6. Очередность работ

1. Завершить пофайловую инвентаризацию всех 12 Playwright spec и Jest gaps.
2. Для каждой REG-строки заполнить Existing evidence и Coverage verdict.
3. Уточнить набор обязательных и отключаемых P1-функций пилота.
4. Сформировать implementation backlog только из `TO_IMPLEMENT` и недостающих частей `EXISTS_PARTIAL`.
5. Реализовать unit/component и contract проверки.
6. Реализовать/расширить live E2E с изоляцией и безопасным cleanup.
7. Выполнить P device acceptance и O rehearsal.
8. Провести GO/NO-GO по всем P0 строкам.

## 7. История

| Дата | Изменение |
|---|---|
| 2026-12-08 | Первичная версия реестра: 34 плановых теста; все помечены NOT_INVENTORIED до пофайлового сопоставления с существующими тестами. |
