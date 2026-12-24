'use strict';
/* =====================================================================
   Переводы программы: русский, украинский, английский, польский.
   Ключ → текст. Если текст зависит от чисел — это функция.
   ===================================================================== */
const LANGS = { ru: 'Русский', uk: 'Українська', en: 'English', pl: 'Polski' };

const I18N = {};

/* ============================== РУССКИЙ ============================== */
I18N.ru = {
  locale: 'ru-RU', dec: ',',
  appTitle: 'Финансы',
  tabHome: 'Главная', tabOps: 'Операции', tabReports: 'Отчёты', tabMore: 'Ещё', addOp: 'Добавить операцию',
  expense: 'Расход', income: 'Доход', transfer: 'Перевод',
  card: 'Карты', cash: 'Наличные', savings: 'Накопления',
  yearLabel: y => `${y} год`,
  deletedAcc: '(удалённый счёт)', noCategory: 'Без категории', exchange: 'Обмен', noRate: 'нет курса',
  pctOf: (p, s) => `${p}% из ${s}`, left: s => `осталось ${s}`, goalDone: 'Цель достигнута 🎉',
  goalNoTarget: 'Сумма цели не задана — нажмите, чтобы указать',
  prev: 'Назад', next: 'Вперёд',
  startTitle: 'С чего начать',
  startText: 'Укажите, сколько денег сейчас лежит на каждом счёте и в наличных. Потом записывайте операции кнопкой «+».',
  startBtn: 'Указать остатки', help: 'Справка',
  backupTitle: 'Сохраните копию данных', backupOld: 'Последняя копия была больше двух недель назад.',
  backupNever: 'Вы ещё ни разу не сохраняли копию.', backupWhy: 'Это защитит записи, если с телефоном что-то случится.',
  backupBtn: 'Сохранить копию',
  canSpend: 'Можно тратить', details: 'подробнее ›', perDay: s => `≈ ${s} в день · `,
  daysLeft: n => `до конца месяца ${n} ${n % 10 === 1 && n % 100 !== 11 ? 'день' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'дня' : 'дней'}`,
  inSavings: 'В накоплениях:', total: 'Всего:',
  incomes: 'Доходы', expenses: 'Расходы', savedShort: 'Отложено', goals: 'Цели',
  noRateTitle: l => `Нет курса: ${l}`,
  noRateText: 'Счета в этих валютах не входят в итоги. Подключитесь к интернету или впишите курс вручную.',
  recent: 'Последние операции', allOps: 'Все операции', clearFilter: 'Сбросить фильтр',
  noOps: 'Здесь пока нет операций.<br>Нажмите «+», чтобы добавить.', sumTotal: 'Итого', noRecords: 'Нет записей',
  month: 'Месяц', year: 'Год', diff: 'Разница', savedToSavings: 'Отложено в накопления',
  expByCat: 'Расходы по категориям', incBySrc: 'Доходы по источникам', byMonth: 'По месяцам',
  repNote: 'Нажмите на категорию, чтобы увидеть все её операции. Переводы между своими счетами не считаются ни доходом, ни расходом.',
  repFx: c => `Суммы в других валютах пересчитаны в ${c} по текущему курсу.`,
  backLink: '‹ Назад',
  mAccounts: 'Счета', mAccountsHint: 'карты, наличные, накопительные счета',
  mGoals: 'Цели накоплений', mGoalsHint: 'подушка, путешествия, компьютер…',
  mCategories: 'Категории', mCategoriesHint: 'на что тратите и откуда доходы',
  mRecurring: 'Автоплатежи', mRecurringHint: 'регулярные переводы, например на подушку',
  mCurrency: 'Валюта и курсы', mCurrencyHint: c => `основная валюта: ${c}`,
  mBackup: 'Резервная копия', mBackupHint: 'сохранить или загрузить данные',
  mHelp: 'Справка', mHelpHint: 'как пользоваться программой',
  mLang: 'Язык · Language',
  privacy: 'Все данные хранятся только на этом устройстве. Никуда не отправляются.',
  hidden: 'скрыт', addAccount: '+ Добавить счёт',
  accNote: 'Нажмите на счёт, чтобы переименовать его или указать начальный остаток — сколько денег на нём было до первой записи.',
  add: '+ Добавить', newGoalBtn: '+ Новая цель',
  goalsNote: 'Цель показывает сумму на привязанных к ней счетах. Например, подушка может складываться из накопительного счёта в банке и отложенных наличных.',
  recDay: d => `${d}-го числа`, recNext: s => `следующий ${s}`, recOff: 'выключен', noRec: 'Пока нет автоплатежей',
  addRec: '+ Добавить автоплатёж',
  recNote: 'Если банк каждый месяц сам переводит деньги, например с карты на «Подушку», добавьте такой перевод сюда. Программа будет записывать его сама в нужный день. Сюда же стоит добавить регулярные траты — аренду, интернет, телефон: тогда они заранее вычитаются из «Можно тратить».',
  manualRate: 'вписан вручную', noRateShort: 'курса нет', nbpRate: d => `курс NBP${d ? ' на ' + d : ''}`, unused: ' · не используется',
  manualPh: 'вручную', mainCur: 'Основная валюта',
  mainCurText: 'В ней показываются «Можно тратить», «Всего», цели и отчёты. У каждого счёта может быть своя валюта — её выбирают в карточке счёта.',
  currencyW: 'Валюта', ratesTo: c => `Курсы к ${c}`, updateRates: 'Обновить курсы сейчас',
  ratesNote: 'Курсы берутся с сайта Национального банка Польши (NBP) и обновляются сами, когда есть интернет. Без интернета используется последний сохранённый курс. Если хотите считать по своему курсу (например, по курсу обменника), впишите его в поле справа. Чтобы снова брать курс NBP — очистите поле.',
  confirmMain: c => `Сделать ${c} основной валютой? Итоги, цели и отчёты будут показываться в ${c}. Суммы на счетах не изменятся.`,
  mainSet: c => `Основная валюта: ${c}`, ratesUpdated: 'Курсы обновлены', ratesFail: 'Не удалось обновить курсы — нет интернета?',
  checkRate: 'Проверьте курс', rateSaved: 'Курс сохранён',
  bSave: 'Сохранить копию', bSaveText: 'Создаёт файл со всеми вашими записями. На iPhone выберите «Сохранить в Файлы» → iCloud Drive.',
  bLast: s => `Последняя копия: ${s}`, bNever: 'Копия ещё не сохранялась', bLoad: 'Загрузить из копии',
  bLoadText: 'Заменит текущие данные содержимым файла. Так же можно перенести записи с телефона на компьютер и обратно.',
  bChoose: 'Выбрать файл…', wipeBtn: 'Удалить все данные',
  cancel: 'Отмена', done: 'Готово', close: 'Закрыть',
  recEdit: 'Автоплатёж', edit: 'Изменить', recNew: 'Новый автоплатёж', txNew: 'Новая операция',
  gave: 'Отдал', got: 'Получил', incFrom: 'Откуда доход', category: 'Категория',
  toAcc: 'На какой счёт', from: 'Откуда', fromAcc: 'С какого счёта', to: 'Куда',
  fxNote: 'Обмен валюты: впишите, сколько отдали и сколько получили.', fxRate: (a, b) => ` Курс сейчас: 1 ${a} ≈ ${b}.`,
  fxAuto: ' Если оставить поле пустым, программа посчитает по этому курсу.',
  dayOfMonth: 'Число месяца', nextTime: 'Следующий раз', enabled: 'Включён', date: 'Дата', note: 'Заметка', optional: 'необязательно',
  delRec: 'Удалить автоплатёж', delTx: 'Удалить операцию', recDelNote: 'Удаление автоплатежа не удаляет уже записанные им операции.',
  enterAmount: 'Введите сумму', chooseCat: 'Выберите категорию', diffAccs: 'Счета «откуда» и «куда» должны быть разными',
  enterGot: 'Впишите, сколько получили', changed: 'Изменено', savedMsg: 'Сохранено',
  confirmDelRec: 'Удалить этот автоплатёж?', confirmDelTx: 'Удалить эту операцию?', deleted: 'Удалено',
  autoAdded: n => `Добавлено автоматических операций: ${n}`,
  spendCards: 'Деньги на картах и наличными', noAccs: 'Нет счетов', upcoming: 'Ещё будет списано в этом месяце',
  nothingPlanned: 'Ничего не запланировано',
  spendNote: 'Накопительные счета сюда не входят. Чтобы заранее учитывать регулярные траты — аренду, интернет, телефон, — добавьте их в автоплатежи. Если какой-то счёт не нужно считать свободными деньгами, откройте его и включите «Не учитывать в "Можно тратить"».',
  account: 'Счёт', newAccount: 'Новый счёт', name: 'Название', accPh: 'например, новая карта', icon: 'Значок', type: 'Тип',
  startBal: 'Начальный остаток', startNote: 'Начальный остаток — сколько денег было на счёте до первой записанной операции.',
  excludeSpend: 'Не учитывать в «Можно тратить»', hideAcc: 'Скрыть счёт', delAcc: 'Удалить счёт',
  enterName: 'Введите название', checkStart: 'Проверьте сумму остатка',
  confirmCur: c => `Сменить валюту счёта на ${c}? Суммы уже записанных операций останутся теми же числами, но будут считаться в ${c}. Обычно это нужно, только если валюту выбрали по ошибке.`,
  accUsed: 'По этому счёту есть операции, поэтому удалить его нельзя. Вместо этого включите «Скрыть счёт» — он пропадёт из списков, а история останется.',
  confirmDelAcc: 'Удалить этот счёт?',
  categoryT: 'Категория', newIncSrc: 'Новый источник дохода', newExpCat: 'Новая категория расходов', catPh: 'например, Спорт',
  delCat: 'Удалить категорию', catUsed: n => `Эта категория используется в ${n} записях, поэтому удалить её нельзя. Её можно переименовать.`,
  confirmDelCat: 'Удалить эту категорию?',
  goalT: 'Цель', newGoalT: 'Новая цель', goalPh: 'например, Новый компьютер', targetSum: s => `Нужная сумма, ${s}`,
  piggy: 'Создать для цели отдельный счёт-копилку',
  piggyNote: 'Копилка — это счёт в программе, куда вы будете «переводить» отложенные на цель деньги. Если деньги на цель лежат на уже существующем счёте, снимите галочку и отметьте этот счёт ниже.',
  goalAccs: 'Какие счета входят в цель', delGoal: 'Удалить цель', goalDelNote: 'Счета при этом не удаляются.',
  checkSum: 'Проверьте сумму', confirmDelGoal: 'Удалить эту цель?',
  backupSaved: 'Копия сохранена', notBackup: 'это не файл копии',
  importConfirm: n => `В файле ${n} операций. Заменить ими текущие данные?`, loaded: 'Данные загружены',
  importFail: m => `Не получилось загрузить файл: ${m}`,
  wipe1: 'Удалить ВСЕ записи, счета и цели? Это нельзя отменить.', wipe2: 'Точно? Советую сначала сохранить копию.',
  saveFail: m => `Не удалось сохранить данные: ${m}`,
  langNote: 'Названия ваших счетов и категорий не переводятся — их можно переименовать самому.',
  def: {
    card: 'Основная карта', cash: 'Наличные', cushion: 'Подушка безопасности',
    food: 'Продукты', home: 'Жильё и коммуналка', net: 'Интернет и связь', transport: 'Транспорт', med: 'Медицина',
    clothes: 'Одежда', kids: 'Дети', cafe: 'Кафе и кофе', fun: 'Развлечения', gifts: 'Подарки', charity: 'Благотворительность',
    other: 'Прочее', salary: 'Зарплата', side: 'Подработка', inc_other: 'Прочие доходы',
  },
};

/* ============================= УКРАЇНСЬКА ============================= */
I18N.uk = {
  locale: 'uk-UA', dec: ',',
  appTitle: 'Фінанси',
  tabHome: 'Головна', tabOps: 'Операції', tabReports: 'Звіти', tabMore: 'Ще', addOp: 'Додати операцію',
  expense: 'Витрата', income: 'Дохід', transfer: 'Переказ',
  card: 'Картки', cash: 'Готівка', savings: 'Заощадження',
  yearLabel: y => `${y} рік`,
  deletedAcc: '(видалений рахунок)', noCategory: 'Без категорії', exchange: 'Обмін', noRate: 'немає курсу',
  pctOf: (p, s) => `${p}% з ${s}`, left: s => `залишилось ${s}`, goalDone: 'Мету досягнуто 🎉',
  goalNoTarget: 'Суму мети не вказано — натисніть, щоб указати',
  prev: 'Назад', next: 'Вперед',
  startTitle: 'З чого почати',
  startText: 'Вкажіть, скільки грошей зараз є на кожному рахунку та в готівці. Потім записуйте операції кнопкою «+».',
  startBtn: 'Вказати залишки', help: 'Довідка',
  backupTitle: 'Збережіть копію даних', backupOld: 'Остання копія була понад два тижні тому.',
  backupNever: 'Ви ще жодного разу не зберігали копію.', backupWhy: 'Це захистить записи, якщо з телефоном щось трапиться.',
  backupBtn: 'Зберегти копію',
  canSpend: 'Можна витрачати', details: 'докладніше ›', perDay: s => `≈ ${s} на день · `,
  daysLeft: n => `до кінця місяця ${n} ${n % 10 === 1 && n % 100 !== 11 ? 'день' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'дні' : 'днів'}`,
  inSavings: 'У заощадженнях:', total: 'Усього:',
  incomes: 'Доходи', expenses: 'Витрати', savedShort: 'Відкладено', goals: 'Цілі',
  noRateTitle: l => `Немає курсу: ${l}`,
  noRateText: 'Рахунки в цих валютах не входять у підсумки. Під’єднайтеся до інтернету або впишіть курс вручну.',
  recent: 'Останні операції', allOps: 'Усі операції', clearFilter: 'Скинути фільтр',
  noOps: 'Тут поки немає операцій.<br>Натисніть «+», щоб додати.', sumTotal: 'Разом', noRecords: 'Немає записів',
  month: 'Місяць', year: 'Рік', diff: 'Різниця', savedToSavings: 'Відкладено в заощадження',
  expByCat: 'Витрати за категоріями', incBySrc: 'Доходи за джерелами', byMonth: 'За місяцями',
  repNote: 'Натисніть на категорію, щоб побачити всі її операції. Перекази між власними рахунками не вважаються ні доходом, ні витратою.',
  repFx: c => `Суми в інших валютах перераховано в ${c} за поточним курсом.`,
  backLink: '‹ Назад',
  mAccounts: 'Рахунки', mAccountsHint: 'картки, готівка, накопичувальні рахунки',
  mGoals: 'Цілі заощаджень', mGoalsHint: 'подушка, подорожі, комп’ютер…',
  mCategories: 'Категорії', mCategoriesHint: 'на що витрачаєте і звідки доходи',
  mRecurring: 'Автоплатежі', mRecurringHint: 'регулярні перекази, наприклад на подушку',
  mCurrency: 'Валюта й курси', mCurrencyHint: c => `основна валюта: ${c}`,
  mBackup: 'Резервна копія', mBackupHint: 'зберегти або завантажити дані',
  mHelp: 'Довідка', mHelpHint: 'як користуватися програмою',
  mLang: 'Мова · Language',
  privacy: 'Усі дані зберігаються лише на цьому пристрої. Нікуди не надсилаються.',
  hidden: 'прихований', addAccount: '+ Додати рахунок',
  accNote: 'Натисніть на рахунок, щоб перейменувати його або вказати початковий залишок — скільки грошей на ньому було до першого запису.',
  add: '+ Додати', newGoalBtn: '+ Нова мета',
  goalsNote: 'Мета показує суму на прив’язаних до неї рахунках. Наприклад, подушка може складатися з накопичувального рахунку в банку та відкладеної готівки.',
  recDay: d => `${d}-го числа`, recNext: s => `наступний ${s}`, recOff: 'вимкнено', noRec: 'Поки немає автоплатежів',
  addRec: '+ Додати автоплатіж',
  recNote: 'Якщо банк щомісяця сам переказує гроші, наприклад з картки на «Подушку», додайте такий переказ сюди. Програма записуватиме його сама в потрібний день. Сюди ж варто додати регулярні витрати — оренду, інтернет, телефон: тоді вони заздалегідь віднімаються від «Можна витрачати».',
  manualRate: 'вписано вручну', noRateShort: 'немає курсу', nbpRate: d => `курс NBP${d ? ' на ' + d : ''}`, unused: ' · не використовується',
  manualPh: 'вручну', mainCur: 'Основна валюта',
  mainCurText: 'У ній показуються «Можна витрачати», «Усього», цілі та звіти. У кожного рахунку може бути своя валюта — її обирають у картці рахунку.',
  currencyW: 'Валюта', ratesTo: c => `Курси до ${c}`, updateRates: 'Оновити курси зараз',
  ratesNote: 'Курси беруться з сайту Національного банку Польщі (NBP) і оновлюються самі, коли є інтернет. Без інтернету використовується останній збережений курс. Якщо хочете рахувати за своїм курсом (наприклад, курсом обмінника), впишіть його в поле праворуч. Щоб знову брати курс NBP — очистіть поле.',
  confirmMain: c => `Зробити ${c} основною валютою? Підсумки, цілі та звіти показуватимуться в ${c}. Суми на рахунках не зміняться.`,
  mainSet: c => `Основна валюта: ${c}`, ratesUpdated: 'Курси оновлено', ratesFail: 'Не вдалося оновити курси — немає інтернету?',
  checkRate: 'Перевірте курс', rateSaved: 'Курс збережено',
  bSave: 'Зберегти копію', bSaveText: 'Створює файл з усіма вашими записами. На iPhone оберіть «Зберегти у Файли» → iCloud Drive.',
  bLast: s => `Остання копія: ${s}`, bNever: 'Копію ще не зберігали', bLoad: 'Завантажити з копії',
  bLoadText: 'Замінить поточні дані вмістом файлу. Так само можна перенести записи з телефона на комп’ютер і назад.',
  bChoose: 'Обрати файл…', wipeBtn: 'Видалити всі дані',
  cancel: 'Скасувати', done: 'Готово', close: 'Закрити',
  recEdit: 'Автоплатіж', edit: 'Змінити', recNew: 'Новий автоплатіж', txNew: 'Нова операція',
  gave: 'Віддав', got: 'Отримав', incFrom: 'Звідки дохід', category: 'Категорія',
  toAcc: 'На який рахунок', from: 'Звідки', fromAcc: 'З якого рахунку', to: 'Куди',
  fxNote: 'Обмін валюти: впишіть, скільки віддали і скільки отримали.', fxRate: (a, b) => ` Курс зараз: 1 ${a} ≈ ${b}.`,
  fxAuto: ' Якщо залишити поле порожнім, програма порахує за цим курсом.',
  dayOfMonth: 'Число місяця', nextTime: 'Наступного разу', enabled: 'Увімкнено', date: 'Дата', note: 'Нотатка', optional: 'необов’язково',
  delRec: 'Видалити автоплатіж', delTx: 'Видалити операцію', recDelNote: 'Видалення автоплатежу не видаляє вже записані ним операції.',
  enterAmount: 'Введіть суму', chooseCat: 'Оберіть категорію', diffAccs: 'Рахунки «звідки» і «куди» мають бути різними',
  enterGot: 'Впишіть, скільки отримали', changed: 'Змінено', savedMsg: 'Збережено',
  confirmDelRec: 'Видалити цей автоплатіж?', confirmDelTx: 'Видалити цю операцію?', deleted: 'Видалено',
  autoAdded: n => `Додано автоматичних операцій: ${n}`,
  spendCards: 'Гроші на картках і готівкою', noAccs: 'Немає рахунків', upcoming: 'Ще буде списано цього місяця',
  nothingPlanned: 'Нічого не заплановано',
  spendNote: 'Накопичувальні рахунки сюди не входять. Щоб заздалегідь враховувати регулярні витрати — оренду, інтернет, телефон, — додайте їх в автоплатежі. Якщо якийсь рахунок не треба вважати вільними грошима, відкрийте його й увімкніть «Не враховувати в "Можна витрачати"».',
  account: 'Рахунок', newAccount: 'Новий рахунок', name: 'Назва', accPh: 'наприклад, нова картка', icon: 'Значок', type: 'Тип',
  startBal: 'Початковий залишок', startNote: 'Початковий залишок — скільки грошей було на рахунку до першої записаної операції.',
  excludeSpend: 'Не враховувати в «Можна витрачати»', hideAcc: 'Приховати рахунок', delAcc: 'Видалити рахунок',
  enterName: 'Введіть назву', checkStart: 'Перевірте суму залишку',
  confirmCur: c => `Змінити валюту рахунку на ${c}? Суми вже записаних операцій залишаться тими самими числами, але рахуватимуться в ${c}. Зазвичай це потрібно, лише якщо валюту обрали помилково.`,
  accUsed: 'По цьому рахунку є операції, тому видалити його не можна. Натомість увімкніть «Приховати рахунок» — він зникне зі списків, а історія залишиться.',
  confirmDelAcc: 'Видалити цей рахунок?',
  categoryT: 'Категорія', newIncSrc: 'Нове джерело доходу', newExpCat: 'Нова категорія витрат', catPh: 'наприклад, Спорт',
  delCat: 'Видалити категорію', catUsed: n => `Ця категорія використовується в ${n} записах, тому видалити її не можна. Її можна перейменувати.`,
  confirmDelCat: 'Видалити цю категорію?',
  goalT: 'Мета', newGoalT: 'Нова мета', goalPh: 'наприклад, Новий комп’ютер', targetSum: s => `Потрібна сума, ${s}`,
  piggy: 'Створити для мети окремий рахунок-скарбничку',
  piggyNote: 'Скарбничка — це рахунок у програмі, куди ви «переказуватимете» відкладені на мету гроші. Якщо гроші на мету лежать на вже наявному рахунку, зніміть позначку й відмітьте цей рахунок нижче.',
  goalAccs: 'Які рахунки входять у мету', delGoal: 'Видалити мету', goalDelNote: 'Рахунки при цьому не видаляються.',
  checkSum: 'Перевірте суму', confirmDelGoal: 'Видалити цю мету?',
  backupSaved: 'Копію збережено', notBackup: 'це не файл копії',
  importConfirm: n => `У файлі ${n} операцій. Замінити ними поточні дані?`, loaded: 'Дані завантажено',
  importFail: m => `Не вдалося завантажити файл: ${m}`,
  wipe1: 'Видалити ВСІ записи, рахунки та цілі? Це не можна скасувати.', wipe2: 'Точно? Раджу спершу зберегти копію.',
  saveFail: m => `Не вдалося зберегти дані: ${m}`,
  langNote: 'Назви ваших рахунків і категорій не перекладаються — їх можна перейменувати самому.',
  def: {
    card: 'Основна картка', cash: 'Готівка', cushion: 'Подушка безпеки',
    food: 'Продукти', home: 'Житло й комуналка', net: 'Інтернет і зв’язок', transport: 'Транспорт', med: 'Медицина',
    clothes: 'Одяг', kids: 'Діти', cafe: 'Кафе й кава', fun: 'Розваги', gifts: 'Подарунки', charity: 'Благодійність',
    other: 'Інше', salary: 'Зарплата', side: 'Підробіток', inc_other: 'Інші доходи',
  },
};

/* =============================== ENGLISH =============================== */
I18N.en = {
  locale: 'en-GB', dec: '.',
  appTitle: 'Finance',
  tabHome: 'Home', tabOps: 'Transactions', tabReports: 'Reports', tabMore: 'More', addOp: 'Add transaction',
  expense: 'Expense', income: 'Income', transfer: 'Transfer',
  card: 'Cards', cash: 'Cash', savings: 'Savings',
  yearLabel: y => `${y}`,
  deletedAcc: '(deleted account)', noCategory: 'No category', exchange: 'Exchange', noRate: 'no rate',
  pctOf: (p, s) => `${p}% of ${s}`, left: s => `${s} to go`, goalDone: 'Goal reached 🎉',
  goalNoTarget: 'No target amount yet — tap to set one',
  prev: 'Back', next: 'Forward',
  startTitle: 'Getting started',
  startText: 'Enter how much money you have right now on each account and in cash. Then record transactions with the “+” button.',
  startBtn: 'Set balances', help: 'Help',
  backupTitle: 'Save a backup', backupOld: 'Your last backup is more than two weeks old.',
  backupNever: 'You have never saved a backup.', backupWhy: 'It protects your records if something happens to your phone.',
  backupBtn: 'Save backup',
  canSpend: 'Safe to spend', details: 'details ›', perDay: s => `≈ ${s} a day · `,
  daysLeft: n => `${n} ${n === 1 ? 'day' : 'days'} left this month`,
  inSavings: 'In savings:', total: 'Total:',
  incomes: 'Income', expenses: 'Expenses', savedShort: 'Saved', goals: 'Goals',
  noRateTitle: l => `No exchange rate: ${l}`,
  noRateText: 'Accounts in these currencies are left out of the totals. Connect to the internet or enter the rate manually.',
  recent: 'Recent transactions', allOps: 'All transactions', clearFilter: 'Clear filter',
  noOps: 'No transactions here yet.<br>Tap “+” to add one.', sumTotal: 'Total', noRecords: 'No records',
  month: 'Month', year: 'Year', diff: 'Difference', savedToSavings: 'Moved to savings',
  expByCat: 'Expenses by category', incBySrc: 'Income by source', byMonth: 'By month',
  repNote: 'Tap a category to see all its transactions. Transfers between your own accounts count as neither income nor expense.',
  repFx: c => `Amounts in other currencies are converted to ${c} at the current rate.`,
  backLink: '‹ Back',
  mAccounts: 'Accounts', mAccountsHint: 'cards, cash, savings accounts',
  mGoals: 'Savings goals', mGoalsHint: 'emergency fund, travel, new laptop…',
  mCategories: 'Categories', mCategoriesHint: 'what you spend on and where income comes from',
  mRecurring: 'Recurring payments', mRecurringHint: 'regular transfers, e.g. to your emergency fund',
  mCurrency: 'Currency & rates', mCurrencyHint: c => `main currency: ${c}`,
  mBackup: 'Backup', mBackupHint: 'save or restore your data',
  mHelp: 'Help', mHelpHint: 'how to use the app',
  mLang: 'Language · Язык',
  privacy: 'All data is stored only on this device. Nothing is sent anywhere.',
  hidden: 'hidden', addAccount: '+ Add account',
  accNote: 'Tap an account to rename it or set its starting balance — how much money it had before your first record.',
  add: '+ Add', newGoalBtn: '+ New goal',
  goalsNote: 'A goal shows the total of the accounts linked to it. For example, an emergency fund can combine a bank savings account and cash put aside.',
  recDay: d => `on day ${d}`, recNext: s => `next ${s}`, recOff: 'off', noRec: 'No recurring payments yet',
  addRec: '+ Add recurring payment',
  recNote: 'If your bank moves money automatically every month, e.g. from your card to your emergency fund, add that transfer here. The app will record it on the right day. Regular bills — rent, internet, phone — are worth adding too: they are then deducted from “Safe to spend” in advance.',
  manualRate: 'entered manually', noRateShort: 'no rate', nbpRate: d => `NBP rate${d ? ' of ' + d : ''}`, unused: ' · not used',
  manualPh: 'manual', mainCur: 'Main currency',
  mainCurText: '“Safe to spend”, “Total”, goals and reports are shown in it. Each account can have its own currency — you choose it in the account settings.',
  currencyW: 'Currency', ratesTo: c => `Rates to ${c}`, updateRates: 'Update rates now',
  ratesNote: 'Rates come from the National Bank of Poland (NBP) and update automatically when you are online. Offline, the last saved rate is used. To use your own rate (e.g. from an exchange office), type it in the field on the right. Clear the field to go back to the NBP rate.',
  confirmMain: c => `Make ${c} your main currency? Totals, goals and reports will be shown in ${c}. Account balances will not change.`,
  mainSet: c => `Main currency: ${c}`, ratesUpdated: 'Rates updated', ratesFail: 'Could not update rates — no internet?',
  checkRate: 'Check the rate', rateSaved: 'Rate saved',
  bSave: 'Save backup', bSaveText: 'Creates a file with all your records. On iPhone choose “Save to Files” → iCloud Drive.',
  bLast: s => `Last backup: ${s}`, bNever: 'No backup saved yet', bLoad: 'Restore from backup',
  bLoadText: 'Replaces your current data with the file’s contents. You can also use it to move records between your phone and computer.',
  bChoose: 'Choose file…', wipeBtn: 'Delete all data',
  cancel: 'Cancel', done: 'Done', close: 'Close',
  recEdit: 'Recurring payment', edit: 'Edit', recNew: 'New recurring payment', txNew: 'New transaction',
  gave: 'Paid', got: 'Received', incFrom: 'Income source', category: 'Category',
  toAcc: 'To account', from: 'From', fromAcc: 'From account', to: 'To',
  fxNote: 'Currency exchange: enter how much you paid and how much you received.', fxRate: (a, b) => ` Current rate: 1 ${a} ≈ ${b}.`,
  fxAuto: ' Leave the field empty and the app will use this rate.',
  dayOfMonth: 'Day of month', nextTime: 'Next date', enabled: 'Active', date: 'Date', note: 'Note', optional: 'optional',
  delRec: 'Delete recurring payment', delTx: 'Delete transaction', recDelNote: 'Deleting a recurring payment does not delete transactions it has already recorded.',
  enterAmount: 'Enter an amount', chooseCat: 'Choose a category', diffAccs: '“From” and “To” must be different accounts',
  enterGot: 'Enter how much you received', changed: 'Updated', savedMsg: 'Saved',
  confirmDelRec: 'Delete this recurring payment?', confirmDelTx: 'Delete this transaction?', deleted: 'Deleted',
  autoAdded: n => `Recurring transactions added: ${n}`,
  spendCards: 'Money on cards and in cash', noAccs: 'No accounts', upcoming: 'Still to be paid this month',
  nothingPlanned: 'Nothing scheduled',
  spendNote: 'Savings accounts are not included. To account for regular bills in advance — rent, internet, phone — add them as recurring payments. If an account shouldn’t count as spendable money, open it and turn on “Exclude from Safe to spend”.',
  account: 'Account', newAccount: 'New account', name: 'Name', accPh: 'e.g. new card', icon: 'Icon', type: 'Type',
  startBal: 'Starting balance', startNote: 'Starting balance — how much money the account had before your first recorded transaction.',
  excludeSpend: 'Exclude from “Safe to spend”', hideAcc: 'Hide account', delAcc: 'Delete account',
  enterName: 'Enter a name', checkStart: 'Check the balance amount',
  confirmCur: c => `Change the account currency to ${c}? Existing transactions keep the same numbers but will count as ${c}. Usually only needed if the currency was chosen by mistake.`,
  accUsed: 'This account has transactions, so it can’t be deleted. Turn on “Hide account” instead — it disappears from lists, but the history stays.',
  confirmDelAcc: 'Delete this account?',
  categoryT: 'Category', newIncSrc: 'New income source', newExpCat: 'New expense category', catPh: 'e.g. Sport',
  delCat: 'Delete category', catUsed: n => `This category is used in ${n} records, so it can’t be deleted. You can rename it.`,
  confirmDelCat: 'Delete this category?',
  goalT: 'Goal', newGoalT: 'New goal', goalPh: 'e.g. New laptop', targetSum: s => `Target amount, ${s}`,
  piggy: 'Create a separate savings pot for this goal',
  piggyNote: 'A pot is an account in the app that you “transfer” money set aside for the goal into. If the money is already on an existing account, untick this and select that account below.',
  goalAccs: 'Accounts included in the goal', delGoal: 'Delete goal', goalDelNote: 'The accounts are not deleted.',
  checkSum: 'Check the amount', confirmDelGoal: 'Delete this goal?',
  backupSaved: 'Backup saved', notBackup: 'this is not a backup file',
  importConfirm: n => `The file contains ${n} transactions. Replace your current data with it?`, loaded: 'Data restored',
  importFail: m => `Could not load the file: ${m}`,
  wipe1: 'Delete ALL records, accounts and goals? This cannot be undone.', wipe2: 'Are you sure? Save a backup first.',
  saveFail: m => `Could not save data: ${m}`,
  langNote: 'The names of your accounts and categories are not translated — you can rename them yourself.',
  def: {
    card: 'Main card', cash: 'Cash', cushion: 'Emergency fund',
    food: 'Groceries', home: 'Housing & utilities', net: 'Internet & phone', transport: 'Transport', med: 'Health',
    clothes: 'Clothes', kids: 'Kids', cafe: 'Cafés & coffee', fun: 'Entertainment', gifts: 'Gifts', charity: 'Charity',
    other: 'Other', salary: 'Salary', side: 'Side income', inc_other: 'Other income',
  },
};

/* =============================== POLSKI =============================== */
I18N.pl = {
  locale: 'pl-PL', dec: ',',
  appTitle: 'Finanse',
  tabHome: 'Główna', tabOps: 'Operacje', tabReports: 'Raporty', tabMore: 'Więcej', addOp: 'Dodaj operację',
  expense: 'Wydatek', income: 'Przychód', transfer: 'Przelew',
  card: 'Karty', cash: 'Gotówka', savings: 'Oszczędności',
  yearLabel: y => `${y} r.`,
  deletedAcc: '(usunięte konto)', noCategory: 'Bez kategorii', exchange: 'Wymiana', noRate: 'brak kursu',
  pctOf: (p, s) => `${p}% z ${s}`, left: s => `zostało ${s}`, goalDone: 'Cel osiągnięty 🎉',
  goalNoTarget: 'Nie podano kwoty celu — dotknij, aby ustawić',
  prev: 'Wstecz', next: 'Dalej',
  startTitle: 'Od czego zacząć',
  startText: 'Wpisz, ile pieniędzy masz teraz na każdym koncie i w gotówce. Potem zapisuj operacje przyciskiem „+”.',
  startBtn: 'Wpisz salda', help: 'Pomoc',
  backupTitle: 'Zapisz kopię danych', backupOld: 'Ostatnia kopia jest starsza niż dwa tygodnie.',
  backupNever: 'Nie zapisano jeszcze żadnej kopii.', backupWhy: 'Ochroni to Twoje zapisy, gdyby coś stało się z telefonem.',
  backupBtn: 'Zapisz kopię',
  canSpend: 'Do wydania', details: 'szczegóły ›', perDay: s => `≈ ${s} dziennie · `,
  daysLeft: n => `do końca miesiąca: ${n} ${n === 1 ? 'dzień' : 'dni'}`,
  inSavings: 'W oszczędnościach:', total: 'Razem:',
  incomes: 'Przychody', expenses: 'Wydatki', savedShort: 'Odłożone', goals: 'Cele',
  noRateTitle: l => `Brak kursu: ${l}`,
  noRateText: 'Konta w tych walutach nie są wliczane do sum. Połącz się z internetem albo wpisz kurs ręcznie.',
  recent: 'Ostatnie operacje', allOps: 'Wszystkie operacje', clearFilter: 'Wyczyść filtr',
  noOps: 'Nie ma tu jeszcze operacji.<br>Dotknij „+”, aby dodać.', sumTotal: 'Razem', noRecords: 'Brak zapisów',
  month: 'Miesiąc', year: 'Rok', diff: 'Różnica', savedToSavings: 'Odłożone na oszczędności',
  expByCat: 'Wydatki według kategorii', incBySrc: 'Przychody według źródeł', byMonth: 'Według miesięcy',
  repNote: 'Dotknij kategorii, aby zobaczyć wszystkie jej operacje. Przelewy między własnymi kontami nie są ani przychodem, ani wydatkiem.',
  repFx: c => `Kwoty w innych walutach przeliczono na ${c} po bieżącym kursie.`,
  backLink: '‹ Wstecz',
  mAccounts: 'Konta', mAccountsHint: 'karty, gotówka, konta oszczędnościowe',
  mGoals: 'Cele oszczędnościowe', mGoalsHint: 'poduszka finansowa, podróże, komputer…',
  mCategories: 'Kategorie', mCategoriesHint: 'na co wydajesz i skąd są przychody',
  mRecurring: 'Płatności cykliczne', mRecurringHint: 'regularne przelewy, np. na poduszkę finansową',
  mCurrency: 'Waluta i kursy', mCurrencyHint: c => `waluta główna: ${c}`,
  mBackup: 'Kopia zapasowa', mBackupHint: 'zapisz lub wczytaj dane',
  mHelp: 'Pomoc', mHelpHint: 'jak korzystać z aplikacji',
  mLang: 'Język · Language',
  privacy: 'Wszystkie dane są przechowywane tylko na tym urządzeniu. Nic nie jest nigdzie wysyłane.',
  hidden: 'ukryte', addAccount: '+ Dodaj konto',
  accNote: 'Dotknij konta, aby zmienić jego nazwę lub wpisać saldo początkowe — ile pieniędzy było na nim przed pierwszym zapisem.',
  add: '+ Dodaj', newGoalBtn: '+ Nowy cel',
  goalsNote: 'Cel pokazuje sumę na przypisanych do niego kontach. Na przykład poduszka finansowa może składać się z konta oszczędnościowego w banku i odłożonej gotówki.',
  recDay: d => `${d}. dnia miesiąca`, recNext: s => `następna ${s}`, recOff: 'wyłączona', noRec: 'Brak płatności cyklicznych',
  addRec: '+ Dodaj płatność cykliczną',
  recNote: 'Jeśli bank co miesiąc sam przelewa pieniądze, np. z karty na poduszkę finansową, dodaj tu taki przelew. Aplikacja sama zapisze go w odpowiednim dniu. Warto dodać tu też stałe opłaty — czynsz, internet, telefon: wtedy są z góry odejmowane od kwoty „Do wydania”.',
  manualRate: 'wpisany ręcznie', noRateShort: 'brak kursu', nbpRate: d => `kurs NBP${d ? ' z ' + d : ''}`, unused: ' · nieużywana',
  manualPh: 'ręcznie', mainCur: 'Waluta główna',
  mainCurText: 'W niej pokazywane są „Do wydania”, „Razem”, cele i raporty. Każde konto może mieć własną walutę — wybiera się ją w ustawieniach konta.',
  currencyW: 'Waluta', ratesTo: c => `Kursy względem ${c}`, updateRates: 'Zaktualizuj kursy teraz',
  ratesNote: 'Kursy pochodzą ze strony Narodowego Banku Polskiego (NBP) i aktualizują się same, gdy jest internet. Bez internetu używany jest ostatni zapisany kurs. Aby liczyć po własnym kursie (np. z kantoru), wpisz go w polu po prawej. Wyczyść pole, aby wrócić do kursu NBP.',
  confirmMain: c => `Ustawić ${c} jako walutę główną? Sumy, cele i raporty będą pokazywane w ${c}. Salda kont się nie zmienią.`,
  mainSet: c => `Waluta główna: ${c}`, ratesUpdated: 'Kursy zaktualizowane', ratesFail: 'Nie udało się zaktualizować kursów — brak internetu?',
  checkRate: 'Sprawdź kurs', rateSaved: 'Kurs zapisany',
  bSave: 'Zapisz kopię', bSaveText: 'Tworzy plik ze wszystkimi Twoimi zapisami. Na iPhonie wybierz „Zachowaj w Plikach” → iCloud Drive.',
  bLast: s => `Ostatnia kopia: ${s}`, bNever: 'Nie zapisano jeszcze kopii', bLoad: 'Wczytaj z kopii',
  bLoadText: 'Zastąpi bieżące dane zawartością pliku. W ten sposób można też przenieść zapisy z telefonu na komputer i z powrotem.',
  bChoose: 'Wybierz plik…', wipeBtn: 'Usuń wszystkie dane',
  cancel: 'Anuluj', done: 'Gotowe', close: 'Zamknij',
  recEdit: 'Płatność cykliczna', edit: 'Edytuj', recNew: 'Nowa płatność cykliczna', txNew: 'Nowa operacja',
  gave: 'Oddałem', got: 'Otrzymałem', incFrom: 'Źródło przychodu', category: 'Kategoria',
  toAcc: 'Na które konto', from: 'Skąd', fromAcc: 'Z którego konta', to: 'Dokąd',
  fxNote: 'Wymiana waluty: wpisz, ile oddano i ile otrzymano.', fxRate: (a, b) => ` Kurs teraz: 1 ${a} ≈ ${b}.`,
  fxAuto: ' Jeśli zostawisz pole puste, aplikacja przeliczy po tym kursie.',
  dayOfMonth: 'Dzień miesiąca', nextTime: 'Następny raz', enabled: 'Włączona', date: 'Data', note: 'Notatka', optional: 'opcjonalnie',
  delRec: 'Usuń płatność cykliczną', delTx: 'Usuń operację', recDelNote: 'Usunięcie płatności cyklicznej nie usuwa operacji, które już zapisała.',
  enterAmount: 'Wpisz kwotę', chooseCat: 'Wybierz kategorię', diffAccs: 'Konta „skąd” i „dokąd” muszą być różne',
  enterGot: 'Wpisz, ile otrzymano', changed: 'Zmieniono', savedMsg: 'Zapisano',
  confirmDelRec: 'Usunąć tę płatność cykliczną?', confirmDelTx: 'Usunąć tę operację?', deleted: 'Usunięto',
  autoAdded: n => `Dodano operacji cyklicznych: ${n}`,
  spendCards: 'Pieniądze na kartach i w gotówce', noAccs: 'Brak kont', upcoming: 'Jeszcze do zapłaty w tym miesiącu',
  nothingPlanned: 'Nic nie zaplanowano',
  spendNote: 'Konta oszczędnościowe nie są tu wliczane. Aby z góry uwzględniać stałe opłaty — czynsz, internet, telefon — dodaj je jako płatności cykliczne. Jeśli jakiegoś konta nie chcesz liczyć jako wolnych pieniędzy, otwórz je i włącz „Nie wliczaj do Do wydania”.',
  account: 'Konto', newAccount: 'Nowe konto', name: 'Nazwa', accPh: 'np. nowa karta', icon: 'Ikona', type: 'Typ',
  startBal: 'Saldo początkowe', startNote: 'Saldo początkowe — ile pieniędzy było na koncie przed pierwszą zapisaną operacją.',
  excludeSpend: 'Nie wliczaj do „Do wydania”', hideAcc: 'Ukryj konto', delAcc: 'Usuń konto',
  enterName: 'Wpisz nazwę', checkStart: 'Sprawdź kwotę salda',
  confirmCur: c => `Zmienić walutę konta na ${c}? Kwoty już zapisanych operacji pozostaną tymi samymi liczbami, ale będą liczone w ${c}. Zwykle potrzebne tylko, gdy walutę wybrano przez pomyłkę.`,
  accUsed: 'To konto ma operacje, więc nie można go usunąć. Zamiast tego włącz „Ukryj konto” — zniknie z list, a historia zostanie.',
  confirmDelAcc: 'Usunąć to konto?',
  categoryT: 'Kategoria', newIncSrc: 'Nowe źródło przychodu', newExpCat: 'Nowa kategoria wydatków', catPh: 'np. Sport',
  delCat: 'Usuń kategorię', catUsed: n => `Ta kategoria jest używana w ${n} zapisach, więc nie można jej usunąć. Można zmienić jej nazwę.`,
  confirmDelCat: 'Usunąć tę kategorię?',
  goalT: 'Cel', newGoalT: 'Nowy cel', goalPh: 'np. Nowy komputer', targetSum: s => `Potrzebna kwota, ${s}`,
  piggy: 'Utwórz dla celu osobną skarbonkę',
  piggyNote: 'Skarbonka to konto w aplikacji, na które „przelewasz” pieniądze odłożone na cel. Jeśli pieniądze na cel leżą na istniejącym koncie, odznacz to pole i zaznacz to konto poniżej.',
  goalAccs: 'Konta wliczane do celu', delGoal: 'Usuń cel', goalDelNote: 'Konta nie zostaną usunięte.',
  checkSum: 'Sprawdź kwotę', confirmDelGoal: 'Usunąć ten cel?',
  backupSaved: 'Kopia zapisana', notBackup: 'to nie jest plik kopii',
  importConfirm: n => `Plik zawiera operacje: ${n}. Zastąpić nimi bieżące dane?`, loaded: 'Dane wczytane',
  importFail: m => `Nie udało się wczytać pliku: ${m}`,
  wipe1: 'Usunąć WSZYSTKIE zapisy, konta i cele? Tego nie można cofnąć.', wipe2: 'Na pewno? Najpierw zapisz kopię.',
  saveFail: m => `Nie udało się zapisać danych: ${m}`,
  langNote: 'Nazwy Twoich kont i kategorii nie są tłumaczone — możesz je zmienić samodzielnie.',
  def: {
    card: 'Karta główna', cash: 'Gotówka', cushion: 'Poduszka finansowa',
    food: 'Zakupy spożywcze', home: 'Mieszkanie i opłaty', net: 'Internet i telefon', transport: 'Transport', med: 'Zdrowie',
    clothes: 'Ubrania', kids: 'Dzieci', cafe: 'Kawiarnie i kawa', fun: 'Rozrywka', gifts: 'Prezenty', charity: 'Dobroczynność',
    other: 'Inne', salary: 'Wynagrodzenie', side: 'Dodatkowa praca', inc_other: 'Inne przychody',
  },
};

/* =====================================================================
   СПРАВКА. Каждый раздел: [значок, заголовок, текст в HTML]
   ===================================================================== */
const HELP = {};

HELP.ru = [
  ['👋', 'Как устроена программа', `
    <p>Программа записывает, откуда приходят деньги и куда уходят. В ней три главных понятия:</p>
    <ul>
      <li><b>Счета</b> — где лежат деньги: банковские карты, наличные, накопительные счета (например, «Подушка безопасности»).</li>
      <li><b>Операции</b> — расход, доход или перевод между вашими счетами.</li>
      <li><b>Цели</b> — на что вы копите и сколько уже собрано.</li>
    </ul>
    <p>Внизу экрана пять кнопок: <b>Главная</b>, <b>Операции</b>, большая <b>«+»</b> (записать операцию), <b>Отчёты</b> и <b>Ещё</b> (настройки).</p>`],
  ['🚀', 'Первые шаги', `
    <ol>
      <li><b>Ещё → Счета.</b> Переименуйте «Основную карту» по названию своего банка, добавьте другие карты и накопительные счета, если они есть. Ненужные счета можно удалить.</li>
      <li>Нажмите на каждый счёт и впишите в «Начальный остаток», сколько на нём денег сейчас. Можно посмотреть в приложении банка.</li>
      <li><b>Ещё → Категории.</b> Поправьте список под себя: переименуйте, добавьте свои, удалите лишние.</li>
      <li><b>Ещё → Автоплатежи.</b> Добавьте регулярные переводы на накопления и регулярные траты: аренду, интернет, телефон.</li>
      <li><b>Ещё → Цели.</b> Укажите, сколько хотите накопить на подушку безопасности. Добавьте свои цели — отпуск, ремонт, новый телефон.</li>
      <li>Дальше просто записывайте каждую трату и поступление кнопкой <b>«+»</b>.</li>
    </ol>`],
  ['➕', 'Записать расход или доход', `
    <ol>
      <li>Нажмите большую синюю <b>«+»</b> внизу.</li>
      <li>Вверху выберите <b>Расход</b> или <b>Доход</b>.</li>
      <li>Введите сумму. Копейки (гроши) — через запятую: <i>45,90</i>.</li>
      <li>Нажмите на категорию, например «Продукты» или «Зарплата».</li>
      <li>Проверьте счёт: с какой карты платили или куда пришли деньги. Программа запоминает последний выбранный счёт.</li>
      <li>Если нужно, поменяйте дату и добавьте заметку («Biedronka», «лекарства для сына»).</li>
      <li>Нажмите <b>Готово</b>.</li>
    </ol>
    <div class="ex"><b>Пример.</b> Пришла зарплата: Доход → сумма → «Зарплата» → счёт «Основная карта».</div>
    <div class="ex"><b>Пример.</b> Заплатили наличными за подработку: Доход → сумма → «Подработка» → счёт «Наличные».</div>
    <p>Если работодателей несколько, удобно завести для каждого свой источник дохода: Ещё → Категории → Доходы → «+ Добавить».</p>`],
  ['🔁', 'Перевод между своими счетами', `
    <p>Перевод — это когда деньги просто перешли с одного вашего счёта на другой. Это <b>не расход и не доход</b>, поэтому в отчётах о тратах он не появляется.</p>
    <p>Нажмите <b>«+» → Перевод</b>, введите сумму, выберите «Откуда» и «Куда».</p>
    <div class="ex"><b>Снял наличные в банкомате:</b> Перевод с «Основная карта» на «Наличные».</div>
    <div class="ex"><b>Отложил деньги в подушку:</b> Перевод с «Основная карта» на «Подушка безопасности».</div>
    <div class="ex"><b>Пришлось взять из подушки:</b> Перевод с «Подушка безопасности» на «Основная карта», потом обычный расход.</div>`],
  ['💰', '«Можно тратить» на главном экране', `
    <p>Крупная цифра — сколько денег у вас <b>действительно свободно</b> до конца месяца:</p>
    <p class="ex">деньги на картах и наличными<br>− автоплатежи, которые ещё будут в этом месяце<br>= <b>можно тратить</b></p>
    <p>Под ней — примерная сумма <b>в день</b> до конца месяца. Ниже мелко — сколько в накоплениях и сколько денег всего.</p>
    <p>Нажмите на карточку, чтобы увидеть расшифровку: какие счета учтены и какие списания впереди.</p>
    <p>Накопительные счета сюда не входят. Зарплата, которая ещё не пришла, тоже не прибавляется: программа считает только деньги, которые уже есть.</p>
    <p>Если на какой-то карте или в наличных лежат деньги, которые вы не хотите считать свободными, откройте этот счёт (Ещё → Счета) и включите <b>«Не учитывать в "Можно тратить"»</b>.</p>`],
  ['🗓️', 'Автоплатежи', `
    <p>Автоплатёж — операция, которая повторяется каждый месяц в одно и то же число. Программа <b>сама записывает её</b> в нужный день. Достаточно открыть программу в этот день или позже.</p>
    <p><b>Ещё → Автоплатежи → «+ Добавить автоплатёж»</b>: выберите тип, сумму, счёт, число месяца.</p>
    <div class="ex"><b>Подушка:</b> Перевод, 500 zł, с «Основная карта» на «Подушка безопасности», 10-го числа.</div>
    <div class="ex"><b>Аренда:</b> Расход, 2000 zł, «Жильё и коммуналка», с «Основная карта», 5-го числа.</div>
    <p>Если сумма в каком-то месяце отличалась, найдите эту запись в «Операциях» и исправьте сумму. Если банк перестал делать перевод, откройте автоплатёж и выключите его.</p>
    <p>Программа выбирает ближайшую дату сама, но её можно поменять в поле «Следующий раз».</p>`],
  ['🎯', 'Цели и накопления', `
    <p>Цель показывает, сколько собрано на <b>привязанных к ней счетах</b> и сколько осталось до нужной суммы.</p>
    <p>К одной цели можно привязать несколько счетов. Например, если подушка лежит частью на банковском накопительном счёте, а частью наличными — заведите два счёта и отметьте оба в настройках цели.</p>
    <p><b>Новая цель</b>, например компьютер: Ещё → Цели → «+ Новая цель». Введите название и сумму. Галочка «Создать отдельный счёт-копилку» создаст счёт с таким же названием.</p>
    <p>Как откладывать на цель: делайте <b>перевод</b> на её копилку. С карты, если в банке открыт отдельный счёт; из наличных, если копите наличными.</p>
    <p>Когда купили то, на что копили: переведите деньги из копилки на карту, запишите покупку как обычный расход, а цель можно удалить.</p>`],
  ['💱', 'Валюты и обмен', `
    <p>У каждого счёта своя валюта. Например, можно завести счёт «Заначка — евро» с валютой EUR и типом «Накопления».</p>
    <ul>
      <li><b>Новый валютный счёт:</b> Ещё → Счета → «+ Добавить счёт» → выберите «Валюта».</li>
      <li><b>Основная валюта</b> (Ещё → Валюта и курсы) — в ней показываются «Можно тратить», «Всего», цели и отчёты. Суммы на валютных счетах пересчитываются в неё по курсу, рядом со счётом видно «≈ сколько это».</li>
      <li><b>Курсы</b> берутся с сайта Национального банка Польши и обновляются сами, когда есть интернет. Можно вписать свой курс вручную.</li>
    </ul>
    <p><b>Обмен валюты</b> — это перевод между счетами в разных валютах. Нажмите «+» → <b>Перевод</b>, выберите «Откуда» и «Куда». Появятся два поля: <b>«Отдал»</b> и <b>«Получил»</b>.</p>
    <div class="ex"><b>Купил 100 € за 440 zł:</b> Перевод с «Наличные» на «Заначка — евро»: отдал 440, получил 100.</div>
    <p>Если поле «Получил» оставить пустым, программа посчитает его по текущему курсу.</p>
    <p><b>Расход в валюте</b> (например, в поездке) записывайте с валютного счёта — в отчётах он посчитается в основной валюте.</p>
    <p>Так как курс меняется, «Всего» и цели с валютными счетами немного «плавают» день ото дня. Это нормально.</p>`],
  ['📊', 'Отчёты', `
    <p>Внизу <b>Отчёты</b>. Вверху переключатель <b>Месяц / Год</b>, стрелками ‹ › листаются периоды.</p>
    <ul>
      <li>Доходы, расходы и разница за период.</li>
      <li>Сколько отложено в накопления.</li>
      <li>Расходы по категориям — от самой большой к меньшей, с процентами.</li>
      <li>Доходы по источникам: зарплата, подработка и другие.</li>
      <li>В режиме «Год» — таблица по месяцам.</li>
    </ul>
    <p>Нажмите на категорию, например «Медицина», чтобы увидеть все её операции за этот период.</p>`],
  ['✏️', 'Исправить или удалить запись', `
    <p>Откройте <b>Операции</b>, найдите запись (стрелками ‹ › можно перейти к другому месяцу) и нажмите на неё. Измените, что нужно, и нажмите <b>Готово</b>. Внизу окна есть кнопка <b>«Удалить операцию»</b>.</p>`],
  ['🏷️', 'Счета и категории', `
    <ul>
      <li><b>Добавить</b> счёт или категорию — в «Ещё», кнопкой «+ Добавить».</li>
      <li><b>Переименовать</b> или поменять значок — нажмите на него. Значок выбирается нажатием из набора под полем «Значок». Можно и вписать свой — любой символ или эмодзи с клавиатуры.</li>
      <li>Счёт или категорию, по которым уже есть записи, удалить нельзя, чтобы не испортить историю. Счёт можно <b>скрыть</b>, категорию — переименовать.</li>
    </ul>`],
  ['🌐', 'Язык программы', `
    <p>Программа говорит на четырёх языках: русском, украинском, английском и польском. Сменить язык: <b>Ещё → Язык · Language</b>.</p>
    <p>При первом запуске язык выбирается по языку телефона. Названия ваших счетов и категорий не переводятся — вы назвали их сами, и их можно переименовать.</p>`],
  ['💾', 'Резервная копия — важно!', `
    <p>Все записи хранятся <b>только в этом телефоне</b>, никуда не отправляются. Если телефон потеряется или сломается, без копии они пропадут.</p>
    <p><b>Раз в 1–2 недели:</b> нажмите <b>💾 Сохранить копию</b> на главном экране (или Ещё → Резервная копия) → «Сохранить в Файлы» → iCloud Drive. Под кнопкой видно, когда копия сохранялась в последний раз; если давно — красным.</p>
    <p>Каждая копия — отдельный файл с датой в названии (<i>finansy-2026-12-02.json</i>). Старые файлы программа удалить не может — айфон не даёт ей доступа к папкам. Иногда удаляйте их сами в приложении «Файлы», оставляя несколько последних.</p>
    <p><b>Восстановить</b> (например, на новом телефоне): Ещё → Резервная копия → <b>Загрузить из копии</b> → выберите самый свежий файл <i>finansy-…json</i>.</p>
    <p>Так же можно перенести данные на компьютер: откройте программу в браузере компьютера и загрузите туда файл копии. Помните, что после этого записи на телефоне и на компьютере живут отдельно.</p>`],
  ['🔄', 'Обновления программы', `
    <p>Программа открывается сразу из памяти телефона и не ждёт интернета — даже если связь плохая. Новые версии сами не скачиваются. Чтобы обновить программу: <b>Ещё → Проверить обновления</b> (или Ещё → О программе). Если есть новая версия, программа спросит, скачать ли её, и перезапустится. Номер вашей версии виден там же. Записи при обновлении не теряются.</p>
    <p>Без интернета программа тоже работает.</p>`],
  ['❓', 'Частые вопросы', `
    <p><b>Цифры не совпадают с банком.</b> Проверьте «Начальный остаток» счёта и не забыта ли какая-то операция. Если расхождение осталось, откройте счёт и нажмите «Сверить остаток». Введите всю сумму, которая есть сейчас. Проверьте разницу и нажмите «Выровнять остаток». Если позже найдёте причину, исправьте эту операцию в списке, чтобы не учесть разницу дважды.</p>
    <p><b>Мне вернули деньги за покупку.</b> Проще всего найти ту покупку и уменьшить сумму (или удалить её). Или записать доход «Прочие доходы».</p>
    <p><b>Оплатил одной покупкой продукты и лекарства.</b> Запишите две операции: одну в «Продукты», другую в «Медицину».</p>
    <p><b>Нет нужной категории.</b> Ещё → Категории → «+ Добавить».</p>`],
];

HELP.uk = [
  ['👋', 'Як влаштована програма', `
    <p>Програма записує, звідки приходять гроші й куди йдуть. У ній три головні поняття:</p>
    <ul>
      <li><b>Рахунки</b> — де лежать гроші: банківські картки, готівка, накопичувальні рахунки (наприклад, «Подушка безпеки»).</li>
      <li><b>Операції</b> — витрата, дохід або переказ між вашими рахунками.</li>
      <li><b>Цілі</b> — на що ви збираєте і скільки вже зібрано.</li>
    </ul>
    <p>Унизу екрана п’ять кнопок: <b>Головна</b>, <b>Операції</b>, велика <b>«+»</b> (записати операцію), <b>Звіти</b> і <b>Ще</b> (налаштування).</p>`],
  ['🚀', 'Перші кроки', `
    <ol>
      <li><b>Ще → Рахунки.</b> Перейменуйте «Основну картку» за назвою свого банку, додайте інші картки й накопичувальні рахунки, якщо вони є. Непотрібні рахунки можна видалити.</li>
      <li>Натисніть на кожен рахунок і впишіть у «Початковий залишок», скільки на ньому грошей зараз. Можна подивитися в застосунку банку.</li>
      <li><b>Ще → Категорії.</b> Налаштуйте список під себе: перейменуйте, додайте свої, видаліть зайві.</li>
      <li><b>Ще → Автоплатежі.</b> Додайте регулярні перекази на заощадження та регулярні витрати: оренду, інтернет, телефон.</li>
      <li><b>Ще → Цілі.</b> Вкажіть, скільки хочете зібрати на подушку безпеки. Додайте свої цілі — відпустку, ремонт, новий телефон.</li>
      <li>Далі просто записуйте кожну витрату й надходження кнопкою <b>«+»</b>.</li>
    </ol>`],
  ['➕', 'Записати витрату або дохід', `
    <ol>
      <li>Натисніть велику синю <b>«+»</b> унизу.</li>
      <li>Угорі оберіть <b>Витрата</b> або <b>Дохід</b>.</li>
      <li>Введіть суму. Копійки — через кому: <i>45,90</i>.</li>
      <li>Натисніть на категорію, наприклад «Продукти» або «Зарплата».</li>
      <li>Перевірте рахунок: з якої картки платили або куди прийшли гроші. Програма запам’ятовує останній обраний рахунок.</li>
      <li>За потреби змініть дату й додайте нотатку («АТБ», «ліки для сина»).</li>
      <li>Натисніть <b>Готово</b>.</li>
    </ol>
    <div class="ex"><b>Приклад.</b> Прийшла зарплата: Дохід → сума → «Зарплата» → рахунок «Основна картка».</div>
    <div class="ex"><b>Приклад.</b> Заплатили готівкою за підробіток: Дохід → сума → «Підробіток» → рахунок «Готівка».</div>
    <p>Якщо роботодавців кілька, зручно завести для кожного своє джерело доходу: Ще → Категорії → Доходи → «+ Додати».</p>`],
  ['🔁', 'Переказ між своїми рахунками', `
    <p>Переказ — це коли гроші просто перейшли з одного вашого рахунку на інший. Це <b>не витрата і не дохід</b>, тому у звітах про витрати він не з’являється.</p>
    <p>Натисніть <b>«+» → Переказ</b>, введіть суму, оберіть «Звідки» і «Куди».</p>
    <div class="ex"><b>Зняв готівку в банкоматі:</b> Переказ з «Основна картка» на «Готівка».</div>
    <div class="ex"><b>Відклав гроші в подушку:</b> Переказ з «Основна картка» на «Подушка безпеки».</div>
    <div class="ex"><b>Довелося взяти з подушки:</b> Переказ з «Подушка безпеки» на «Основна картка», потім звичайна витрата.</div>`],
  ['💰', '«Можна витрачати» на головному екрані', `
    <p>Велика цифра — скільки грошей у вас <b>справді вільно</b> до кінця місяця:</p>
    <p class="ex">гроші на картках і готівкою<br>− автоплатежі, які ще будуть цього місяця<br>= <b>можна витрачати</b></p>
    <p>Під нею — приблизна сума <b>на день</b> до кінця місяця. Нижче дрібно — скільки в заощадженнях і скільки грошей усього.</p>
    <p>Натисніть на картку, щоб побачити розшифровку: які рахунки враховано і які списання попереду.</p>
    <p>Накопичувальні рахунки сюди не входять. Зарплата, яка ще не прийшла, теж не додається: програма рахує лише гроші, які вже є.</p>
    <p>Якщо на якійсь картці чи в готівці лежать гроші, які ви не хочете вважати вільними, відкрийте цей рахунок (Ще → Рахунки) і увімкніть <b>«Не враховувати в "Можна витрачати"»</b>.</p>`],
  ['🗓️', 'Автоплатежі', `
    <p>Автоплатіж — операція, яка повторюється щомісяця в одне й те саме число. Програма <b>сама записує її</b> в потрібний день. Достатньо відкрити програму в цей день або пізніше.</p>
    <p><b>Ще → Автоплатежі → «+ Додати автоплатіж»</b>: оберіть тип, суму, рахунок, число місяця.</p>
    <div class="ex"><b>Подушка:</b> Переказ, 500 zł, з «Основна картка» на «Подушка безпеки», 10-го числа.</div>
    <div class="ex"><b>Оренда:</b> Витрата, 2000 zł, «Житло й комуналка», з «Основна картка», 5-го числа.</div>
    <p>Якщо сума в якомусь місяці відрізнялася, знайдіть цей запис в «Операціях» і виправте суму. Якщо банк перестав робити переказ, відкрийте автоплатіж і вимкніть його.</p>
    <p>Програма сама обирає найближчу дату, але її можна змінити в полі «Наступного разу».</p>`],
  ['🎯', 'Цілі та заощадження', `
    <p>Мета показує, скільки зібрано на <b>прив’язаних до неї рахунках</b> і скільки залишилося до потрібної суми.</p>
    <p>До однієї мети можна прив’язати кілька рахунків. Наприклад, якщо подушка лежить частково на банківському накопичувальному рахунку, а частково готівкою — заведіть два рахунки й відмітьте обидва в налаштуваннях мети.</p>
    <p><b>Нова мета</b>, наприклад комп’ютер: Ще → Цілі → «+ Нова мета». Введіть назву й суму. Позначка «Створити для мети окремий рахунок-скарбничку» створить рахунок з такою самою назвою.</p>
    <p>Як відкладати на мету: робіть <b>переказ</b> на її скарбничку. З картки, якщо в банку відкрито окремий рахунок; з готівки, якщо збираєте готівкою.</p>
    <p>Коли купили те, на що збирали: перекажіть гроші зі скарбнички на картку, запишіть покупку як звичайну витрату, а мету можна видалити.</p>`],
  ['💱', 'Валюти й обмін', `
    <p>У кожного рахунку своя валюта. Наприклад, можна завести рахунок «Заначка — євро» з валютою EUR і типом «Заощадження».</p>
    <ul>
      <li><b>Новий валютний рахунок:</b> Ще → Рахунки → «+ Додати рахунок» → оберіть «Валюта».</li>
      <li><b>Основна валюта</b> (Ще → Валюта й курси) — у ній показуються «Можна витрачати», «Усього», цілі та звіти. Суми на валютних рахунках перераховуються в неї за курсом, біля рахунку видно «≈ скільки це».</li>
      <li><b>Курси</b> беруться з сайту Національного банку Польщі й оновлюються самі, коли є інтернет. Можна вписати свій курс вручну.</li>
    </ul>
    <p><b>Обмін валюти</b> — це переказ між рахунками в різних валютах. Натисніть «+» → <b>Переказ</b>, оберіть «Звідки» і «Куди». З’являться два поля: <b>«Віддав»</b> і <b>«Отримав»</b>.</p>
    <div class="ex"><b>Купив 100 € за 440 zł:</b> Переказ з «Готівка» на «Заначка — євро»: віддав 440, отримав 100.</div>
    <p>Якщо поле «Отримав» залишити порожнім, програма порахує його за поточним курсом.</p>
    <p><b>Витрату у валюті</b> (наприклад, у поїздці) записуйте з валютного рахунку — у звітах вона порахується в основній валюті.</p>
    <p>Оскільки курс змінюється, «Усього» й цілі з валютними рахунками трохи «плавають» день у день. Це нормально.</p>`],
  ['📊', 'Звіти', `
    <p>Унизу <b>Звіти</b>. Угорі перемикач <b>Місяць / Рік</b>, стрілками ‹ › гортаються періоди.</p>
    <ul>
      <li>Доходи, витрати й різниця за період.</li>
      <li>Скільки відкладено в заощадження.</li>
      <li>Витрати за категоріями — від найбільшої до меншої, з відсотками.</li>
      <li>Доходи за джерелами: зарплата, підробіток та інші.</li>
      <li>У режимі «Рік» — таблиця за місяцями.</li>
    </ul>
    <p>Натисніть на категорію, наприклад «Медицина», щоб побачити всі її операції за цей період.</p>`],
  ['✏️', 'Виправити або видалити запис', `
    <p>Відкрийте <b>Операції</b>, знайдіть запис (стрілками ‹ › можна перейти до іншого місяця) і натисніть на нього. Змініть, що потрібно, і натисніть <b>Готово</b>. Унизу вікна є кнопка <b>«Видалити операцію»</b>.</p>`],
  ['🏷️', 'Рахунки й категорії', `
    <ul>
      <li><b>Додати</b> рахунок або категорію — у «Ще», кнопкою «+ Додати».</li>
      <li><b>Перейменувати</b> або змінити значок — натисніть на нього. Значок обирається натисканням із набору під полем «Значок». Можна й вписати свій — будь-який символ чи емодзі з клавіатури.</li>
      <li>Рахунок або категорію, за якими вже є записи, видалити не можна, щоб не зіпсувати історію. Рахунок можна <b>приховати</b>, категорію — перейменувати.</li>
    </ul>`],
  ['🌐', 'Мова програми', `
    <p>Програма розмовляє чотирма мовами: українською, російською, англійською та польською. Змінити мову: <b>Ще → Мова · Language</b>.</p>
    <p>Під час першого запуску мова обирається за мовою телефона. Назви ваших рахунків і категорій не перекладаються — ви назвали їх самі, і їх можна перейменувати.</p>`],
  ['💾', 'Резервна копія — важливо!', `
    <p>Усі записи зберігаються <b>лише в цьому телефоні</b>, нікуди не надсилаються. Якщо телефон загубиться чи зламається, без копії вони зникнуть.</p>
    <p><b>Раз на 1–2 тижні:</b> натисніть <b>💾 Зберегти копію</b> на головному екрані (або Ще → Резервна копія) → «Зберегти у Файли» → iCloud Drive. Під кнопкою видно, коли копію зберігали востаннє; якщо давно — червоним.</p>
    <p>Кожна копія — окремий файл з датою в назві (<i>finansy-2026-12-02.json</i>). Старі файли програма видалити не може — айфон не дає їй доступу до папок. Іноді видаляйте їх самі в застосунку «Файли», залишаючи кілька останніх.</p>
    <p><b>Відновити</b> (наприклад, на новому телефоні): Ще → Резервна копія → <b>Завантажити з копії</b> → оберіть найсвіжіший файл <i>finansy-…json</i>.</p>
    <p>Так само можна перенести дані на комп’ютер: відкрийте програму в браузері комп’ютера й завантажте туди файл копії. Пам’ятайте, що після цього записи на телефоні й на комп’ютері живуть окремо.</p>`],
  ['🔄', 'Оновлення програми', `
    <p>Програма відкривається одразу з пам’яті телефона й не чекає інтернету — навіть якщо зв’язок поганий. Нові версії самі не завантажуються. Щоб оновити програму: <b>Ще → Перевірити оновлення</b> (або Ще → Про програму). Якщо є нова версія, програма запитає, чи завантажити її, і перезапуститься. Номер вашої версії видно там же. Записи під час оновлення не губляться.</p>
    <p>Без інтернету програма теж працює.</p>`],
  ['❓', 'Часті запитання', `
    <p><b>Цифри не збігаються з банком.</b> Перевірте «Початковий залишок» рахунку і чи не забута якась операція. Якщо розбіжність залишилася, відкрийте рахунок і натисніть «Звірити залишок». Введіть усю наявну суму, перевірте різницю й натисніть «Вирівняти залишок». Якщо згодом знайдете причину, виправте цю операцію, щоб не врахувати різницю двічі.</p>
    <p><b>Мені повернули гроші за покупку.</b> Найпростіше знайти ту покупку й зменшити суму (або видалити її). Або записати дохід «Інші доходи».</p>
    <p><b>Оплатив однією покупкою продукти й ліки.</b> Запишіть дві операції: одну в «Продукти», іншу в «Медицину».</p>
    <p><b>Немає потрібної категорії.</b> Ще → Категорії → «+ Додати».</p>`],
];

HELP.en = [
  ['👋', 'How the app works', `
    <p>The app records where your money comes from and where it goes. There are three main ideas:</p>
    <ul>
      <li><b>Accounts</b> — where your money is: bank cards, cash, savings accounts (e.g. “Emergency fund”).</li>
      <li><b>Transactions</b> — an expense, income, or a transfer between your accounts.</li>
      <li><b>Goals</b> — what you are saving for and how much you have so far.</li>
    </ul>
    <p>At the bottom of the screen there are five buttons: <b>Home</b>, <b>Transactions</b>, the big <b>“+”</b> (record a transaction), <b>Reports</b> and <b>More</b> (settings).</p>`],
  ['🚀', 'First steps', `
    <ol>
      <li><b>More → Accounts.</b> Rename “Main card” after your bank and add other cards and savings accounts if you have them. You can delete accounts you don’t need.</li>
      <li>Tap each account and enter in “Starting balance” how much money it has now. You can check it in your banking app.</li>
      <li><b>More → Categories.</b> Adjust the list: rename, add your own, delete the ones you don’t need.</li>
      <li><b>More → Recurring payments.</b> Add regular transfers to savings and regular bills: rent, internet, phone.</li>
      <li><b>More → Savings goals.</b> Set how much you want to save in your emergency fund. Add your own goals — a holiday, renovation, new phone.</li>
      <li>After that, just record every expense and income with the <b>“+”</b> button.</li>
    </ol>`],
  ['➕', 'Record an expense or income', `
    <ol>
      <li>Tap the big blue <b>“+”</b> at the bottom.</li>
      <li>At the top choose <b>Expense</b> or <b>Income</b>.</li>
      <li>Enter the amount. Use a dot for cents: <i>45.90</i>.</li>
      <li>Tap a category, e.g. “Groceries” or “Salary”.</li>
      <li>Check the account: which card you paid with or where the money arrived. The app remembers the last account you used.</li>
      <li>If needed, change the date and add a note (“Tesco”, “medicine for my son”).</li>
      <li>Tap <b>Done</b>.</li>
    </ol>
    <div class="ex"><b>Example.</b> Salary arrived: Income → amount → “Salary” → account “Main card”.</div>
    <div class="ex"><b>Example.</b> Paid in cash for a side job: Income → amount → “Side income” → account “Cash”.</div>
    <p>If you have several employers, it’s handy to create a separate income source for each: More → Categories → Income → “+ Add”.</p>`],
  ['🔁', 'Transfer between your accounts', `
    <p>A transfer is when money simply moves from one of your accounts to another. It is <b>neither an expense nor income</b>, so it doesn’t appear in spending reports.</p>
    <p>Tap <b>“+” → Transfer</b>, enter the amount, choose “From” and “To”.</p>
    <div class="ex"><b>Withdrew cash at an ATM:</b> Transfer from “Main card” to “Cash”.</div>
    <div class="ex"><b>Put money in the emergency fund:</b> Transfer from “Main card” to “Emergency fund”.</div>
    <div class="ex"><b>Had to take from the emergency fund:</b> Transfer from “Emergency fund” to “Main card”, then a normal expense.</div>`],
  ['💰', '“Safe to spend” on the home screen', `
    <p>The big number is how much money is <b>really free</b> until the end of the month:</p>
    <p class="ex">money on cards and in cash<br>− recurring payments still due this month<br>= <b>safe to spend</b></p>
    <p>Below it is a rough amount <b>per day</b> until the end of the month. Further down, in small print — how much is in savings and how much you have in total.</p>
    <p>Tap the card to see the breakdown: which accounts are counted and which payments are coming up.</p>
    <p>Savings accounts are not included. Salary that hasn’t arrived yet isn’t added either: the app only counts money you already have.</p>
    <p>If some card or cash holds money you don’t want to count as free, open that account (More → Accounts) and turn on <b>“Exclude from Safe to spend”</b>.</p>`],
  ['🗓️', 'Recurring payments', `
    <p>A recurring payment is a transaction that repeats every month on the same day. The app <b>records it automatically</b> on that day — you just need to open the app on that day or later.</p>
    <p><b>More → Recurring payments → “+ Add recurring payment”</b>: choose the type, amount, account and day of the month.</p>
    <div class="ex"><b>Emergency fund:</b> Transfer, 500 zł, from “Main card” to “Emergency fund”, on day 10.</div>
    <div class="ex"><b>Rent:</b> Expense, 2000 zł, “Housing & utilities”, from “Main card”, on day 5.</div>
    <p>If the amount was different in some month, find that record in “Transactions” and correct it. If the bank stopped making the transfer, open the recurring payment and switch it off.</p>
    <p>The app picks the nearest date itself, but you can change it in the “Next date” field.</p>`],
  ['🎯', 'Goals and savings', `
    <p>A goal shows how much has been collected on the <b>accounts linked to it</b> and how much is left to reach the target.</p>
    <p>You can link several accounts to one goal. For example, if your emergency fund is partly in a bank savings account and partly in cash, create two accounts and tick both in the goal settings.</p>
    <p><b>New goal</b>, e.g. a laptop: More → Savings goals → “+ New goal”. Enter a name and amount. The “Create a separate savings pot” tick creates an account with the same name.</p>
    <p>How to save for a goal: make a <b>transfer</b> to its pot — from a card if you have a separate bank account, or from cash if you save in cash.</p>
    <p>When you have bought what you saved for: transfer the money from the pot to your card, record the purchase as a normal expense, and you can delete the goal.</p>`],
  ['💱', 'Currencies and exchange', `
    <p>Each account has its own currency. For example, you can create an account “Euro stash” with currency EUR and type “Savings”.</p>
    <ul>
      <li><b>New currency account:</b> More → Accounts → “+ Add account” → choose “Currency”.</li>
      <li><b>Main currency</b> (More → Currency &amp; rates) — “Safe to spend”, “Total”, goals and reports are shown in it. Balances of other-currency accounts are converted at the current rate; next to the account you see “≈ how much that is”.</li>
      <li><b>Rates</b> come from the National Bank of Poland and update automatically when you are online. You can also enter your own rate.</li>
    </ul>
    <p><b>Currency exchange</b> is a transfer between accounts in different currencies. Tap “+” → <b>Transfer</b>, choose “From” and “To”. Two fields appear: <b>“Paid”</b> and <b>“Received”</b>.</p>
    <div class="ex"><b>Bought 100 € for 440 zł:</b> Transfer from “Cash” to “Euro stash”: paid 440, received 100.</div>
    <p>If you leave “Received” empty, the app calculates it at the current rate.</p>
    <p><b>Spending in a foreign currency</b> (e.g. on a trip) — record it from the currency account; reports convert it to your main currency.</p>
    <p>Because rates change, “Total” and goals with currency accounts move a little from day to day. That’s normal.</p>`],
  ['📊', 'Reports', `
    <p>At the bottom — <b>Reports</b>. At the top there is a <b>Month / Year</b> switch; use the ‹ › arrows to move between periods.</p>
    <ul>
      <li>Income, expenses and the difference for the period.</li>
      <li>How much was moved to savings.</li>
      <li>Expenses by category — from largest to smallest, with percentages.</li>
      <li>Income by source: salary, side income and others.</li>
      <li>In “Year” mode — a table by month.</li>
    </ul>
    <p>Tap a category, e.g. “Health”, to see all its transactions for that period.</p>`],
  ['✏️', 'Edit or delete a record', `
    <p>Open <b>Transactions</b>, find the record (use the ‹ › arrows to go to another month) and tap it. Change what you need and tap <b>Done</b>. At the bottom of the window there is a <b>“Delete transaction”</b> button.</p>`],
  ['🏷️', 'Accounts and categories', `
    <ul>
      <li><b>Add</b> an account or category — in “More”, with the “+ Add” button.</li>
      <li><b>Rename</b> it or change its icon — tap it. Pick an icon from the set below the “Icon” field, or type your own — any symbol or emoji from the keyboard.</li>
      <li>Accounts or categories that already have records can’t be deleted, so your history stays intact. You can <b>hide</b> an account and rename a category.</li>
    </ul>`],
  ['🌐', 'App language', `
    <p>The app speaks four languages: English, Ukrainian, Russian and Polish. To change it: <b>More → Language · Язык</b>.</p>
    <p>On first launch the language follows your phone’s language. The names of your accounts and categories are not translated — you named them yourself, and you can rename them.</p>`],
  ['💾', 'Backup — important!', `
    <p>All records are stored <b>only on this phone</b> and are never sent anywhere. If the phone is lost or broken, they are gone without a backup.</p>
    <p><b>Every 1–2 weeks:</b> tap <b>💾 Save backup</b> on the home screen (or More → Backup) → “Save to Files” → iCloud Drive. Below the button you can see when the last backup was saved; if it was long ago, it turns red.</p>
    <p>Each backup is a separate file with the date in its name (<i>finansy-2026-12-02.json</i>). The app can’t delete old files — the iPhone doesn’t give it access to your folders. Delete them yourself from time to time in the Files app, keeping the last few.</p>
    <p><b>Restore</b> (e.g. on a new phone): More → Backup → <b>Restore from backup</b> → choose the newest file <i>finansy-…json</i>.</p>
    <p>You can also move your data to a computer: open the app in the computer’s browser and load the backup file there. Remember that after that, the phone and computer keep separate records.</p>`],
  ['🔄', 'App updates', `
    <p>The app opens instantly from your phone’s memory and doesn’t wait for the internet — even on a poor connection. New versions are not downloaded automatically. To update the app: <b>More → Check for updates</b> (or More → About). If there is a new version, the app asks whether to download it and restarts. Your version number is shown there too. Your records are never lost during an update.</p>
    <p>The app also works offline.</p>`],
  ['❓', 'FAQ', `
    <p><b>The numbers don’t match my bank.</b> Check the account’s “Starting balance” and whether a transaction is missing. If the balance still differs, open the account and tap “Reconcile balance”. Enter the full amount you have now, check the difference and tap “Adjust balance”. If you find the cause later, edit that transaction to avoid counting the difference twice.</p>
    <p><b>I got a refund.</b> The easiest way is to find that purchase and reduce the amount (or delete it). Or record it as “Other income”.</p>
    <p><b>I paid for groceries and medicine in one purchase.</b> Record two transactions: one in “Groceries”, the other in “Health”.</p>
    <p><b>The category I need is missing.</b> More → Categories → “+ Add”.</p>`],
];

HELP.pl = [
  ['👋', 'Jak działa aplikacja', `
    <p>Aplikacja zapisuje, skąd przychodzą pieniądze i na co wychodzą. Są w niej trzy główne pojęcia:</p>
    <ul>
      <li><b>Konta</b> — gdzie są pieniądze: karty bankowe, gotówka, konta oszczędnościowe (np. „Poduszka finansowa”).</li>
      <li><b>Operacje</b> — wydatek, przychód albo przelew między Twoimi kontami.</li>
      <li><b>Cele</b> — na co oszczędzasz i ile już masz.</li>
    </ul>
    <p>Na dole ekranu jest pięć przycisków: <b>Główna</b>, <b>Operacje</b>, duży <b>„+”</b> (zapisz operację), <b>Raporty</b> i <b>Więcej</b> (ustawienia).</p>`],
  ['🚀', 'Pierwsze kroki', `
    <ol>
      <li><b>Więcej → Konta.</b> Zmień nazwę „Karty głównej” na nazwę swojego banku, dodaj inne karty i konta oszczędnościowe, jeśli je masz. Niepotrzebne konta można usunąć.</li>
      <li>Dotknij każdego konta i wpisz w „Saldo początkowe”, ile jest na nim teraz pieniędzy. Można sprawdzić w aplikacji banku.</li>
      <li><b>Więcej → Kategorie.</b> Dopasuj listę do siebie: zmień nazwy, dodaj własne, usuń zbędne.</li>
      <li><b>Więcej → Płatności cykliczne.</b> Dodaj regularne przelewy na oszczędności i stałe opłaty: czynsz, internet, telefon.</li>
      <li><b>Więcej → Cele oszczędnościowe.</b> Wpisz, ile chcesz odłożyć na poduszkę finansową. Dodaj własne cele — urlop, remont, nowy telefon.</li>
      <li>Potem po prostu zapisuj każdy wydatek i wpływ przyciskiem <b>„+”</b>.</li>
    </ol>`],
  ['➕', 'Zapisz wydatek lub przychód', `
    <ol>
      <li>Dotknij dużego niebieskiego <b>„+”</b> na dole.</li>
      <li>Na górze wybierz <b>Wydatek</b> albo <b>Przychód</b>.</li>
      <li>Wpisz kwotę. Grosze — po przecinku: <i>45,90</i>.</li>
      <li>Dotknij kategorii, np. „Zakupy spożywcze” albo „Wynagrodzenie”.</li>
      <li>Sprawdź konto: którą kartą płacono albo dokąd wpłynęły pieniądze. Aplikacja pamięta ostatnio wybrane konto.</li>
      <li>W razie potrzeby zmień datę i dodaj notatkę („Biedronka”, „leki dla syna”).</li>
      <li>Dotknij <b>Gotowe</b>.</li>
    </ol>
    <div class="ex"><b>Przykład.</b> Wpłynęło wynagrodzenie: Przychód → kwota → „Wynagrodzenie” → konto „Karta główna”.</div>
    <div class="ex"><b>Przykład.</b> Zapłacono gotówką za dodatkową pracę: Przychód → kwota → „Dodatkowa praca” → konto „Gotówka”.</div>
    <p>Jeśli masz kilku pracodawców, wygodnie jest utworzyć dla każdego osobne źródło przychodu: Więcej → Kategorie → Przychody → „+ Dodaj”.</p>`],
  ['🔁', 'Przelew między własnymi kontami', `
    <p>Przelew to sytuacja, gdy pieniądze po prostu przechodzą z jednego Twojego konta na inne. To <b>ani wydatek, ani przychód</b>, więc nie pojawia się w raportach wydatków.</p>
    <p>Dotknij <b>„+” → Przelew</b>, wpisz kwotę, wybierz „Skąd” i „Dokąd”.</p>
    <div class="ex"><b>Wypłata z bankomatu:</b> Przelew z „Karta główna” na „Gotówka”.</div>
    <div class="ex"><b>Odłożenie na poduszkę:</b> Przelew z „Karta główna” na „Poduszka finansowa”.</div>
    <div class="ex"><b>Trzeba było wziąć z poduszki:</b> Przelew z „Poduszka finansowa” na „Karta główna”, potem zwykły wydatek.</div>`],
  ['💰', '„Do wydania” na ekranie głównym', `
    <p>Duża liczba to kwota, która jest <b>naprawdę wolna</b> do końca miesiąca:</p>
    <p class="ex">pieniądze na kartach i w gotówce<br>− płatności cykliczne, które jeszcze będą w tym miesiącu<br>= <b>do wydania</b></p>
    <p>Pod nią — orientacyjna kwota <b>na dzień</b> do końca miesiąca. Niżej drobnym drukiem — ile jest w oszczędnościach i ile pieniędzy razem.</p>
    <p>Dotknij karty, aby zobaczyć szczegóły: które konta są liczone i jakie płatności są przed Tobą.</p>
    <p>Konta oszczędnościowe nie są tu wliczane. Wynagrodzenie, które jeszcze nie wpłynęło, też nie jest dodawane: aplikacja liczy tylko pieniądze, które już masz.</p>
    <p>Jeśli na jakiejś karcie lub w gotówce leżą pieniądze, których nie chcesz liczyć jako wolnych, otwórz to konto (Więcej → Konta) i włącz <b>„Nie wliczaj do Do wydania”</b>.</p>`],
  ['🗓️', 'Płatności cykliczne', `
    <p>Płatność cykliczna to operacja, która powtarza się co miesiąc tego samego dnia. Aplikacja <b>sama ją zapisuje</b> we właściwym dniu — wystarczy otworzyć aplikację tego dnia lub później.</p>
    <p><b>Więcej → Płatności cykliczne → „+ Dodaj płatność cykliczną”</b>: wybierz typ, kwotę, konto i dzień miesiąca.</p>
    <div class="ex"><b>Poduszka:</b> Przelew, 500 zł, z „Karta główna” na „Poduszka finansowa”, 10. dnia miesiąca.</div>
    <div class="ex"><b>Czynsz:</b> Wydatek, 2000 zł, „Mieszkanie i opłaty”, z „Karta główna”, 5. dnia miesiąca.</div>
    <p>Jeśli w którymś miesiącu kwota była inna, znajdź ten zapis w „Operacjach” i popraw kwotę. Jeśli bank przestał robić przelew, otwórz płatność cykliczną i ją wyłącz.</p>
    <p>Aplikacja sama wybiera najbliższą datę, ale można ją zmienić w polu „Następny raz”.</p>`],
  ['🎯', 'Cele i oszczędności', `
    <p>Cel pokazuje, ile zebrano na <b>przypisanych do niego kontach</b> i ile brakuje do potrzebnej kwoty.</p>
    <p>Do jednego celu można przypisać kilka kont. Na przykład, jeśli poduszka leży częściowo na bankowym koncie oszczędnościowym, a częściowo w gotówce — utwórz dwa konta i zaznacz oba w ustawieniach celu.</p>
    <p><b>Nowy cel</b>, np. komputer: Więcej → Cele oszczędnościowe → „+ Nowy cel”. Wpisz nazwę i kwotę. Pole „Utwórz dla celu osobną skarbonkę” utworzy konto o tej samej nazwie.</p>
    <p>Jak odkładać na cel: rób <b>przelew</b> do jego skarbonki — z karty, jeśli masz w banku osobne konto, albo z gotówki, jeśli oszczędzasz w gotówce.</p>
    <p>Gdy kupisz to, na co oszczędzałeś: przelej pieniądze ze skarbonki na kartę, zapisz zakup jako zwykły wydatek, a cel możesz usunąć.</p>`],
  ['💱', 'Waluty i wymiana', `
    <p>Każde konto ma własną walutę. Można na przykład utworzyć konto „Zapas — euro” z walutą EUR i typem „Oszczędności”.</p>
    <ul>
      <li><b>Nowe konto walutowe:</b> Więcej → Konta → „+ Dodaj konto” → wybierz „Waluta”.</li>
      <li><b>Waluta główna</b> (Więcej → Waluta i kursy) — w niej pokazywane są „Do wydania”, „Razem”, cele i raporty. Salda kont walutowych są przeliczane po kursie; obok konta widać „≈ ile to jest”.</li>
      <li><b>Kursy</b> pochodzą z Narodowego Banku Polskiego i aktualizują się same, gdy jest internet. Można też wpisać własny kurs.</li>
    </ul>
    <p><b>Wymiana waluty</b> to przelew między kontami w różnych walutach. Dotknij „+” → <b>Przelew</b>, wybierz „Skąd” i „Dokąd”. Pojawią się dwa pola: <b>„Oddałem”</b> i <b>„Otrzymałem”</b>.</p>
    <div class="ex"><b>Kupiłem 100 € za 440 zł:</b> Przelew z „Gotówka” na „Zapas — euro”: oddałem 440, otrzymałem 100.</div>
    <p>Jeśli pole „Otrzymałem” zostawisz puste, aplikacja przeliczy je po bieżącym kursie.</p>
    <p><b>Wydatek w walucie</b> (np. w podróży) zapisuj z konta walutowego — w raportach zostanie przeliczony na walutę główną.</p>
    <p>Ponieważ kurs się zmienia, „Razem” i cele z kontami walutowymi trochę „pływają” z dnia na dzień. To normalne.</p>`],
  ['📊', 'Raporty', `
    <p>Na dole — <b>Raporty</b>. Na górze jest przełącznik <b>Miesiąc / Rok</b>, strzałkami ‹ › przełączasz okresy.</p>
    <ul>
      <li>Przychody, wydatki i różnica za okres.</li>
      <li>Ile odłożono na oszczędności.</li>
      <li>Wydatki według kategorii — od największej do najmniejszej, z procentami.</li>
      <li>Przychody według źródeł: wynagrodzenie, dodatkowa praca i inne.</li>
      <li>W trybie „Rok” — tabela według miesięcy.</li>
    </ul>
    <p>Dotknij kategorii, np. „Zdrowie”, aby zobaczyć wszystkie jej operacje w tym okresie.</p>`],
  ['✏️', 'Popraw lub usuń zapis', `
    <p>Otwórz <b>Operacje</b>, znajdź zapis (strzałkami ‹ › przejdziesz do innego miesiąca) i dotknij go. Zmień, co trzeba, i dotknij <b>Gotowe</b>. Na dole okna jest przycisk <b>„Usuń operację”</b>.</p>`],
  ['🏷️', 'Konta i kategorie', `
    <ul>
      <li><b>Dodać</b> konto lub kategorię — w „Więcej”, przyciskiem „+ Dodaj”.</li>
      <li><b>Zmienić nazwę</b> lub ikonę — dotknij go. Ikonę wybierasz z zestawu pod polem „Ikona”. Można też wpisać własną — dowolny znak lub emoji z klawiatury.</li>
      <li>Konta lub kategorii, które mają już zapisy, nie można usunąć, żeby nie zepsuć historii. Konto można <b>ukryć</b>, a kategorii zmienić nazwę.</li>
    </ul>`],
  ['🌐', 'Język aplikacji', `
    <p>Aplikacja mówi w czterech językach: polskim, ukraińskim, rosyjskim i angielskim. Zmiana języka: <b>Więcej → Język · Language</b>.</p>
    <p>Przy pierwszym uruchomieniu język jest wybierany według języka telefonu. Nazwy Twoich kont i kategorii nie są tłumaczone — nadałeś je sam i możesz je zmienić.</p>`],
  ['💾', 'Kopia zapasowa — ważne!', `
    <p>Wszystkie zapisy są przechowywane <b>tylko w tym telefonie</b> i nigdzie nie są wysyłane. Jeśli telefon zginie lub się zepsuje, bez kopii przepadną.</p>
    <p><b>Co 1–2 tygodnie:</b> dotknij <b>💾 Zapisz kopię</b> na ekranie głównym (albo Więcej → Kopia zapasowa) → „Zachowaj w Plikach” → iCloud Drive. Pod przyciskiem widać, kiedy ostatnio zapisano kopię; jeśli dawno — na czerwono.</p>
    <p>Każda kopia to osobny plik z datą w nazwie (<i>finansy-2026-12-02.json</i>). Aplikacja nie może usuwać starych plików — iPhone nie daje jej dostępu do folderów. Usuwaj je od czasu do czasu sam w aplikacji Pliki, zostawiając kilka ostatnich.</p>
    <p><b>Przywracanie</b> (np. na nowym telefonie): Więcej → Kopia zapasowa → <b>Wczytaj z kopii</b> → wybierz najnowszy plik <i>finansy-…json</i>.</p>
    <p>W ten sam sposób można przenieść dane na komputer: otwórz aplikację w przeglądarce komputera i wczytaj tam plik kopii. Pamiętaj, że potem zapisy w telefonie i na komputerze są prowadzone osobno.</p>`],
  ['🔄', 'Aktualizacje aplikacji', `
    <p>Aplikacja otwiera się od razu z pamięci telefonu i nie czeka na internet — nawet przy słabym zasięgu. Nowe wersje nie pobierają się same. Aby zaktualizować aplikację: <b>Więcej → Sprawdź aktualizacje</b> (albo Więcej → O aplikacji). Jeśli jest nowa wersja, aplikacja zapyta, czy ją pobrać, i uruchomi się ponownie. Numer Twojej wersji widać tam samo. Zapisy przy aktualizacji nie giną.</p>
    <p>Bez internetu aplikacja też działa.</p>`],
  ['❓', 'Częste pytania', `
    <p><b>Liczby nie zgadzają się z bankiem.</b> Sprawdź „Saldo początkowe” konta i czy nie brakuje jakiejś operacji. Jeśli saldo nadal się różni, otwórz konto i wybierz „Uzgodnij saldo”. Wpisz całą dostępną kwotę, sprawdź różnicę i wybierz „Wyrównaj saldo”. Jeśli później znajdziesz przyczynę, popraw tę operację, aby nie liczyć różnicy dwa razy.</p>
    <p><b>Dostałem zwrot pieniędzy za zakup.</b> Najprościej znaleźć ten zakup i zmniejszyć kwotę (albo go usunąć). Albo zapisać przychód „Inne przychody”.</p>
    <p><b>W jednym zakupie zapłaciłem za jedzenie i leki.</b> Zapisz dwie operacje: jedną w „Zakupy spożywcze”, drugą w „Zdrowie”.</p>
    <p><b>Brakuje potrzebnej kategorii.</b> Więcej → Kategorie → „+ Dodaj”.</p>`],
];

/* ---------- «К оплате»: счета и квитанции на потом ---------- */
Object.assign(I18N.ru, {
  bills: 'К оплате', mBillsHint: 'квитанции и счета, которые нужно оплатить', billsCount: n => `неоплаченных счетов: ${n}`,
  noBills: 'Нет счетов к оплате', addBill: '+ Счёт к оплате', billLink: '🧾 Счёт к оплате — заплатить позже',
  billsNote: 'Сфотографируйте квитанцию и впишите сумму и срок — счёт будет здесь, пока вы его не оплатите. Неоплаченные счета со сроком в этом месяце (и без срока) заранее вычитаются из «Можно тратить».',
  billT: 'Счёт к оплате', newBillT: 'Новый счёт', payBillT: 'Оплата счёта',
  billName: 'Кому / за что', billPh: 'например, Газ за ноябрь', payBy: 'Оплатить до', payFrom: 'С какого счёта',
  iban: 'Номер счёта', copy: 'Копировать', copied: 'Скопировано', copyFail: 'Не удалось скопировать',
  takePhoto: 'Сфотографировать квитанцию', retake: 'Переснять', rmPhoto: 'Убрать фото', confirmRmPhoto: 'Удалить фото квитанции у этой операции?',
  photoFail: 'Не удалось открыть фото', photoSaveFail: 'Не удалось сохранить фото — возможно, мало места в телефоне.',
  paidBtn: 'Оплачено', delBill: 'Удалить счёт', confirmDelBill: 'Удалить этот счёт к оплате вместе с фото?',
  keepPhoto: 'Расход записан, счёт убран из списка «К оплате».\n\nОставить фото квитанции у этого расхода?\nOK — оставить, Отмена — удалить фото.',
  billPaid: 'Оплачено ✓', noDue: 'без срока', dueToday: 'оплатить сегодня',
  overdue: s => `просрочен · срок был ${s}`, dueBy: s => `до ${s}`, receipt: 'Квитанция',
  billFormNote: 'Сумму и категорию можно вписать и позже. Нажмите на фото, чтобы открыть его на весь экран.',
});
Object.assign(I18N.uk, {
  bills: 'До оплати', mBillsHint: 'квитанції та рахунки, які треба оплатити', billsCount: n => `неоплачених рахунків: ${n}`,
  noBills: 'Немає рахунків до оплати', addBill: '+ Рахунок до оплати', billLink: '🧾 Рахунок до оплати — заплатити пізніше',
  billsNote: 'Сфотографуйте квитанцію і впишіть суму та термін — рахунок буде тут, доки ви його не оплатите. Неоплачені рахунки з терміном у цьому місяці (і без терміну) заздалегідь віднімаються від «Можна витрачати».',
  billT: 'Рахунок до оплати', newBillT: 'Новий рахунок', payBillT: 'Оплата рахунку',
  billName: 'Кому / за що', billPh: 'наприклад, Газ за листопад', payBy: 'Оплатити до', payFrom: 'З якого рахунку',
  iban: 'Номер рахунку', copy: 'Копіювати', copied: 'Скопійовано', copyFail: 'Не вдалося скопіювати',
  takePhoto: 'Сфотографувати квитанцію', retake: 'Перезняти', rmPhoto: 'Прибрати фото', confirmRmPhoto: 'Видалити фото квитанції в цієї операції?',
  photoFail: 'Не вдалося відкрити фото', photoSaveFail: 'Не вдалося зберегти фото — можливо, мало місця в телефоні.',
  paidBtn: 'Оплачено', delBill: 'Видалити рахунок', confirmDelBill: 'Видалити цей рахунок до оплати разом із фото?',
  keepPhoto: 'Витрату записано, рахунок прибрано зі списку «До оплати».\n\nЗалишити фото квитанції в цієї витрати?\nOK — залишити, Скасувати — видалити фото.',
  billPaid: 'Оплачено ✓', noDue: 'без терміну', dueToday: 'оплатити сьогодні',
  overdue: s => `прострочено · термін був ${s}`, dueBy: s => `до ${s}`, receipt: 'Квитанція',
  billFormNote: 'Суму й категорію можна вписати й пізніше. Натисніть на фото, щоб відкрити його на весь екран.',
});
Object.assign(I18N.en, {
  bills: 'To pay', mBillsHint: 'bills and invoices you need to pay', billsCount: n => `unpaid bills: ${n}`,
  noBills: 'No bills to pay', addBill: '+ Bill to pay', billLink: '🧾 Bill to pay — pay later',
  billsNote: 'Take a photo of the bill and enter the amount and due date — it stays here until you pay it. Unpaid bills due this month (or with no due date) are subtracted from “Safe to spend” in advance.',
  billT: 'Bill to pay', newBillT: 'New bill', payBillT: 'Pay bill',
  billName: 'To whom / what for', billPh: 'e.g. Gas for November', payBy: 'Pay by', payFrom: 'Pay from',
  iban: 'Account number', copy: 'Copy', copied: 'Copied', copyFail: 'Could not copy',
  takePhoto: 'Take a photo of the bill', retake: 'Retake', rmPhoto: 'Remove photo', confirmRmPhoto: 'Delete the receipt photo from this transaction?',
  photoFail: 'Could not open the photo', photoSaveFail: 'Could not save the photo — the phone may be low on space.',
  paidBtn: 'Paid', delBill: 'Delete bill', confirmDelBill: 'Delete this bill together with its photo?',
  keepPhoto: 'The expense is recorded and the bill is removed from “To pay”.\n\nKeep the bill photo with this expense?\nOK — keep, Cancel — delete the photo.',
  billPaid: 'Paid ✓', noDue: 'no due date', dueToday: 'due today',
  overdue: s => `overdue · was due ${s}`, dueBy: s => `due ${s}`, receipt: 'Receipt',
  billFormNote: 'You can fill in the amount and category later. Tap the photo to open it full screen.',
});
Object.assign(I18N.pl, {
  bills: 'Do zapłaty', mBillsHint: 'rachunki i faktury do opłacenia', billsCount: n => `nieopłacone rachunki: ${n}`,
  noBills: 'Brak rachunków do zapłaty', addBill: '+ Rachunek do zapłaty', billLink: '🧾 Rachunek do zapłaty — zapłacić później',
  billsNote: 'Zrób zdjęcie rachunku i wpisz kwotę oraz termin — rachunek będzie tu, dopóki go nie opłacisz. Nieopłacone rachunki z terminem w tym miesiącu (i bez terminu) są z góry odejmowane od „Do wydania”.',
  billT: 'Rachunek do zapłaty', newBillT: 'Nowy rachunek', payBillT: 'Opłata rachunku',
  billName: 'Komu / za co', billPh: 'np. Gaz za listopad', payBy: 'Zapłacić do', payFrom: 'Z którego konta',
  iban: 'Numer konta', copy: 'Kopiuj', copied: 'Skopiowano', copyFail: 'Nie udało się skopiować',
  takePhoto: 'Zrób zdjęcie rachunku', retake: 'Zrób ponownie', rmPhoto: 'Usuń zdjęcie', confirmRmPhoto: 'Usunąć zdjęcie rachunku z tej operacji?',
  photoFail: 'Nie udało się otworzyć zdjęcia', photoSaveFail: 'Nie udało się zapisać zdjęcia — być może w telefonie brakuje miejsca.',
  paidBtn: 'Zapłacone', delBill: 'Usuń rachunek', confirmDelBill: 'Usunąć ten rachunek razem ze zdjęciem?',
  keepPhoto: 'Wydatek zapisany, rachunek usunięty z listy „Do zapłaty”.\n\nZachować zdjęcie rachunku przy tym wydatku?\nOK — zachować, Anuluj — usunąć zdjęcie.',
  billPaid: 'Zapłacone ✓', noDue: 'bez terminu', dueToday: 'zapłacić dziś',
  overdue: s => `po terminie · termin był ${s}`, dueBy: s => `do ${s}`, receipt: 'Rachunek',
  billFormNote: 'Kwotę i kategorię można wpisać później. Dotknij zdjęcia, aby otworzyć je na cały ekran.',
});

/* Раздел справки про «К оплате» — после раздела про «Можно тратить» */
{
  const sec = {
    ru: ['🧾', 'К оплате: квитанции на потом', `
    <p>Пришёл счёт, но платить пока рано? Нажмите <b>«+»</b> → внизу окна <b>«Счёт к оплате»</b>. Или: Ещё → К оплате → «+ Счёт к оплате».</p>
    <ul>
      <li><b>📷 Сфотографировать квитанцию.</b> Фото уменьшается, чтобы не занимать много места, но текст остаётся читаемым. Нажмите на фото — оно откроется на весь экран, ещё нажатие — увеличится.</li>
      <li>Впишите <b>сумму</b>, <b>срок</b> и, если нужно, <b>номер счёта</b>. Номер потом копируется кнопкой «Копировать» и вставляется в приложение банка.</li>
    </ul>
    <p>Неоплаченные счета видны на главном экране, просроченные и сегодняшние — красным. Счета со сроком в этом месяце (и без срока) заранее вычитаются из <b>«Можно тратить»</b>.</p>
    <p>Заплатили — откройте счёт и нажмите <b>«Оплачено»</b>. Откроется готовый расход: проверьте и нажмите «Готово». Фото квитанции можно оставить у этого расхода или удалить.</p>
    <p><b>Совет:</b> если на квитанции есть QR-код для оплаты, откройте фото на весь экран и наведите на него сканер в приложении банка.</p>
    <p>Фото входят в резервную копию, поэтому копия с фото весит больше. Ненужные фото лучше удалять.</p>`],
    uk: ['🧾', 'До оплати: квитанції на потім', `
    <p>Прийшов рахунок, але платити ще рано? Натисніть <b>«+»</b> → унизу вікна <b>«Рахунок до оплати»</b>. Або: Ще → До оплати → «+ Рахунок до оплати».</p>
    <ul>
      <li><b>📷 Сфотографувати квитанцію.</b> Фото зменшується, щоб не займати багато місця, але текст лишається читабельним. Натисніть на фото — воно відкриється на весь екран, ще одне натискання — збільшиться.</li>
      <li>Впишіть <b>суму</b>, <b>термін</b> і, якщо треба, <b>номер рахунку</b>. Номер потім копіюється кнопкою «Копіювати» і вставляється в застосунок банку.</li>
    </ul>
    <p>Неоплачені рахунки видно на головному екрані, прострочені й сьогоднішні — червоним. Рахунки з терміном у цьому місяці (і без терміну) заздалегідь віднімаються від <b>«Можна витрачати»</b>.</p>
    <p>Заплатили — відкрийте рахунок і натисніть <b>«Оплачено»</b>. Відкриється готова витрата: перевірте й натисніть «Готово». Фото квитанції можна залишити в цієї витрати або видалити.</p>
    <p><b>Порада:</b> якщо на квитанції є QR-код для оплати, відкрийте фото на весь екран і наведіть на нього сканер у застосунку банку.</p>
    <p>Фото входять до резервної копії, тож копія з фото важить більше. Непотрібні фото краще видаляти.</p>`],
    en: ['🧾', 'To pay: bills for later', `
    <p>Got a bill but it’s not time to pay yet? Tap <b>“+”</b> → at the bottom of the window <b>“Bill to pay”</b>. Or: More → To pay → “+ Bill to pay”.</p>
    <ul>
      <li><b>📷 Take a photo of the bill.</b> The photo is made smaller so it doesn’t take much space, but the text stays readable. Tap the photo to open it full screen, tap again to zoom in.</li>
      <li>Enter the <b>amount</b>, the <b>due date</b> and, if needed, the <b>account number</b>. You can later copy the number with the “Copy” button and paste it into your banking app.</li>
    </ul>
    <p>Unpaid bills are shown on the home screen; overdue ones and those due today are in red. Bills due this month (or with no due date) are subtracted from <b>“Safe to spend”</b> in advance.</p>
    <p>Once paid, open the bill and tap <b>“Paid”</b>. A ready-made expense opens: check it and tap “Done”. You can keep the bill photo with this expense or delete it.</p>
    <p><b>Tip:</b> if the bill has a payment QR code, open the photo full screen and point your banking app’s scanner at it.</p>
    <p>Photos are included in the backup, so a backup with photos is larger. It’s best to delete photos you no longer need.</p>`],
    pl: ['🧾', 'Do zapłaty: rachunki na później', `
    <p>Przyszedł rachunek, ale jeszcze za wcześnie, by płacić? Dotknij <b>„+”</b> → na dole okna <b>„Rachunek do zapłaty”</b>. Albo: Więcej → Do zapłaty → „+ Rachunek do zapłaty”.</p>
    <ul>
      <li><b>📷 Zrób zdjęcie rachunku.</b> Zdjęcie jest zmniejszane, aby nie zajmowało dużo miejsca, ale tekst pozostaje czytelny. Dotknij zdjęcia — otworzy się na cały ekran, kolejne dotknięcie je powiększy.</li>
      <li>Wpisz <b>kwotę</b>, <b>termin</b> i w razie potrzeby <b>numer konta</b>. Numer można potem skopiować przyciskiem „Kopiuj” i wkleić w aplikacji banku.</li>
    </ul>
    <p>Nieopłacone rachunki widać na ekranie głównym, te po terminie i na dziś — na czerwono. Rachunki z terminem w tym miesiącu (i bez terminu) są z góry odejmowane od <b>„Do wydania”</b>.</p>
    <p>Po zapłacie otwórz rachunek i dotknij <b>„Zapłacone”</b>. Otworzy się gotowy wydatek: sprawdź go i dotknij „Gotowe”. Zdjęcie rachunku można zachować przy tym wydatku albo usunąć.</p>
    <p><b>Wskazówka:</b> jeśli na rachunku jest kod QR do płatności, otwórz zdjęcie na cały ekran i zeskanuj je aplikacją banku.</p>
    <p>Zdjęcia trafiają do kopii zapasowej, więc kopia ze zdjęciami jest większa. Niepotrzebne zdjęcia najlepiej usuwać.</p>`],
  };
  for (const l in sec) {
    const i = HELP[l].findIndex(s => s[0] === '💰');
    HELP[l].splice(i < 0 ? HELP[l].length : i + 1, 0, sec[l]);
  }
}

/* Кнопка копии на главном экране */
Object.assign(I18N.ru, { lastCopy: s => `копия: ${s}`, noCopyYet: 'копия ещё не сохранялась' });
Object.assign(I18N.uk, { lastCopy: s => `копія: ${s}`, noCopyYet: 'копію ще не зберігали' });
Object.assign(I18N.en, { lastCopy: s => `last backup: ${s}`, noCopyYet: 'no backup saved yet' });
Object.assign(I18N.pl, { lastCopy: s => `kopia: ${s}`, noCopyYet: 'kopia jeszcze nie była zapisana' });
Object.assign(I18N.ru, { version: 'Версия' });
Object.assign(I18N.uk, { version: 'Версія' });
Object.assign(I18N.en, { version: 'Version' });
Object.assign(I18N.pl, { version: 'Wersja' });

/* «О программе» */
Object.assign(I18N.ru, { mAbout: 'О программе', aboutName: 'Мои финансы', author: 'Автор', writeTg: 'Написать автору в Телеграм', writeMail: 'Написать автору на почту',
  aboutText: 'Простая программа для учёта личных финансов. Бесплатная, без рекламы и подписок. Все записи хранятся только на вашем телефоне и никуда не отправляются.',
  madeWith: 'Программа создана вместе с Claude — ИИ-помощником компании Anthropic.' });
Object.assign(I18N.uk, { mAbout: 'Про програму', aboutName: 'Мої фінанси', author: 'Автор', writeTg: 'Написати автору в Телеграм', writeMail: 'Написати автору на пошту',
  aboutText: 'Проста програма для обліку особистих фінансів. Безкоштовна, без реклами й підписок. Усі записи зберігаються лише на вашому телефоні й нікуди не надсилаються.',
  madeWith: 'Програму створено разом із Claude — ШІ-помічником компанії Anthropic.' });
Object.assign(I18N.en, { mAbout: 'About', aboutName: 'My Finance', author: 'Author', writeTg: 'Message the author on Telegram', writeMail: 'Email the author',
  aboutText: 'A simple app for tracking your personal finances. Free, with no ads or subscriptions. All your records stay on your phone and are never sent anywhere.',
  madeWith: 'This app was built together with Claude, an AI assistant by Anthropic.' });
Object.assign(I18N.pl, { mAbout: 'O aplikacji', aboutName: 'Moje finanse', author: 'Autor', writeTg: 'Napisz do autora na Telegramie', writeMail: 'Napisz do autora e-mail',
  aboutText: 'Prosta aplikacja do prowadzenia budżetu osobistego. Darmowa, bez reklam i subskrypcji. Wszystkie zapisy są przechowywane tylko w Twoim telefonie i nigdzie nie są wysyłane.',
  madeWith: 'Aplikacja powstała we współpracy z Claude — asystentem AI firmy Anthropic.' });
Object.assign(I18N.ru, { authorChannel: 'Канал автора в Телеграм' });
Object.assign(I18N.uk, { authorChannel: 'Канал автора в Телеграм' });
Object.assign(I18N.en, { authorChannel: 'Author’s Telegram channel' });
Object.assign(I18N.pl, { authorChannel: 'Kanał autora na Telegramie' });

/* Обновление по кнопке */
Object.assign(I18N.ru, { updCheck: 'Проверить обновления', updChecking: 'Проверяю обновления…', updLatest: 'У вас последняя версия',
  updAvailable: v => `Есть новая версия ${v}.\n\nСкачать и перезапустить программу? Ваши записи не пострадают.`, updLoading: 'Скачиваю обновление…',
  updFail: 'Не удалось связаться с сайтом. Проверьте интернет и попробуйте позже.', updDone: v => `Программа обновлена до версии ${v}` });
Object.assign(I18N.uk, { updCheck: 'Перевірити оновлення', updChecking: 'Перевіряю оновлення…', updLatest: 'У вас остання версія',
  updAvailable: v => `Є нова версія ${v}.\n\nЗавантажити й перезапустити програму? Ваші записи не постраждають.`, updLoading: 'Завантажую оновлення…',
  updFail: 'Не вдалося зв’язатися із сайтом. Перевірте інтернет і спробуйте пізніше.', updDone: v => `Програму оновлено до версії ${v}` });
Object.assign(I18N.en, { updCheck: 'Check for updates', updChecking: 'Checking for updates…', updLatest: 'You have the latest version',
  updAvailable: v => `Version ${v} is available.\n\nDownload it and restart the app? Your records will not be affected.`, updLoading: 'Downloading the update…',
  updFail: 'Could not reach the website. Check your internet connection and try again later.', updDone: v => `The app has been updated to version ${v}` });
Object.assign(I18N.pl, { updCheck: 'Sprawdź aktualizacje', updChecking: 'Sprawdzam aktualizacje…', updLatest: 'Masz najnowszą wersję',
  updAvailable: v => `Dostępna jest nowa wersja ${v}.\n\nPobrać ją i uruchomić aplikację ponownie? Twoje zapisy nie ucierpią.`, updLoading: 'Pobieram aktualizację…',
  updFail: 'Nie udało się połączyć ze stroną. Sprawdź internet i spróbuj później.', updDone: v => `Aplikacja zaktualizowana do wersji ${v}` });

/* Операции по одному счёту */
Object.assign(I18N.ru, { accOps: 'Операции по счёту', accIn: 'Пришло за месяц', accOut: 'Ушло за месяц', balanceNow: 'Остаток сейчас' });
Object.assign(I18N.uk, { accOps: 'Операції за рахунком', accIn: 'Надійшло за місяць', accOut: 'Витрачено за місяць', balanceNow: 'Залишок зараз' });
Object.assign(I18N.en, { accOps: 'Account transactions', accIn: 'In this month', accOut: 'Out this month', balanceNow: 'Current balance' });
Object.assign(I18N.pl, { accOps: 'Operacje na koncie', accIn: 'Wpływy w miesiącu', accOut: 'Wydatki w miesiącu', balanceNow: 'Saldo teraz' });
{
  const more = {
    ru: '<p><b>Операции одного счёта</b> — например, если сумма на карте не сходится с банком: нажмите на этот счёт (на главном или в Ещё → Счета) → <b>«Операции по счёту»</b>. Видно всё, что пришло на счёт и ушло с него за месяц, и остаток сейчас. Стрелки ‹ › переключают месяц, крестик ✕ возвращает к обычному списку.</p>',
    uk: '<p><b>Операції одного рахунку</b> — наприклад, якщо сума на картці не сходиться з банком: натисніть на цей рахунок (на головному або в Ще → Рахунки) → <b>«Операції за рахунком»</b>. Видно все надходження й витрати рахунку за місяць і залишок зараз. Стрілки ‹ › перемикають місяць, хрестик ✕ повертає до звичайного списку.</p>',
    en: '<p><b>One account’s transactions</b> — for example, when a card balance doesn’t match the bank: tap that account (on the home screen or in More → Accounts) → <b>“Account transactions”</b>. You see everything that came in and went out this month, and the current balance. The ‹ › arrows switch months, the ✕ returns to the full list.</p>',
    pl: '<p><b>Operacje jednego konta</b> — np. gdy saldo karty nie zgadza się z bankiem: dotknij tego konta (na ekranie głównym lub w Więcej → Konta) → <b>„Operacje na koncie”</b>. Widać wszystkie wpływy i wydatki konta w miesiącu oraz saldo teraz. Strzałki ‹ › zmieniają miesiąc, krzyżyk ✕ wraca do pełnej listy.</p>',
  };
  for (const l in more) { const sec = HELP[l].find(x => x[0] === '✏️'); if (sec) sec[2] += more[l]; }
}

/* Порядок счетов, категорий и целей */
Object.assign(I18N.ru, { reorder: 'Изменить порядок', reorderDone: 'Готово', reorderHint: 'Перетащите строку за значок ≡ вверх или вниз. Новый порядок будет и на главном экране, и в списках выбора.' });
Object.assign(I18N.uk, { reorder: 'Змінити порядок', reorderDone: 'Готово', reorderHint: 'Перетягніть рядок за значок ≡ вгору або вниз. Новий порядок буде і на головному екрані, і в списках вибору.' });
Object.assign(I18N.en, { reorder: 'Reorder', reorderDone: 'Done', reorderHint: 'Drag a row by the ≡ handle up or down. The new order is used on the home screen and in all pickers.' });
Object.assign(I18N.pl, { reorder: 'Zmień kolejność', reorderDone: 'Gotowe', reorderHint: 'Przeciągnij wiersz za znaczek ≡ w górę lub w dół. Nowa kolejność będzie na ekranie głównym i na listach wyboru.' });
{
  const more = {
    ru: '<p><b>Порядок строк</b> (например, чтобы «Путешествия» стояли последними): Ещё → Счета → <b>«↕ Изменить порядок»</b>, перетащите строку за значок ≡ и нажмите «Готово». Так же меняется порядок категорий и целей.</p>',
    uk: '<p><b>Порядок рядків</b> (наприклад, щоб «Подорожі» стояли останніми): Ще → Рахунки → <b>«↕ Змінити порядок»</b>, перетягніть рядок за значок ≡ і натисніть «Готово». Так само змінюється порядок категорій і цілей.</p>',
    en: '<p><b>Row order</b> (for example, to put “Travel” last): More → Accounts → <b>“↕ Reorder”</b>, drag a row by the ≡ handle and tap “Done”. Categories and goals are reordered the same way.</p>',
    pl: '<p><b>Kolejność wierszy</b> (np. aby „Podróże” były na końcu): Więcej → Konta → <b>„↕ Zmień kolejność”</b>, przeciągnij wiersz za znaczek ≡ i dotknij „Gotowe”. Tak samo zmienia się kolejność kategorii i celów.</p>',
  };
  for (const l in more) { const sec = HELP[l].find(x => x[0] === '🏷️'); if (sec) sec[2] += more[l]; }
}

/* Итог за день в списке операций */
{
  const more = {
    ru: '<p>Справа от каждой даты — <b>итог за день</b>: сколько пришло (+) и сколько потрачено (−). В «Операциях по счёту» итог считается по этому счёту, вместе с переводами, — его удобно сверять с банковским приложением день за днём.</p>',
    uk: '<p>Праворуч від кожної дати — <b>підсумок за день</b>: скільки надійшло (+) і скільки витрачено (−). В «Операціях за рахунком» підсумок рахується за цим рахунком, разом із переказами, — його зручно звіряти з банківським застосунком день за днем.</p>',
    en: '<p>Next to each date is the <b>day total</b>: money in (+) and money out (−). In “Account operations” the total is for that account, transfers included, so you can check it against your banking app day by day.</p>',
    pl: '<p>Obok każdej daty jest <b>suma dnia</b>: ile wpłynęło (+) i ile wydano (−). W „Operacjach na koncie” suma liczy się dla tego konta, razem z przelewami — łatwo porównać ją z aplikacją banku dzień po dniu.</p>',
  };
  for (const l in more) { const sec = HELP[l].find(x => x[0] === '✏️'); if (sec) sec[2] += more[l]; }
}

/* Оплата в другой валюте в одной операции */
Object.assign(I18N.ru, { payOther: 'Оплата в другой валюте', payOtherOff: 'Без другой валюты', paidAmt: 'Сумма покупки', chargedAmt: c => `Списано со счёта, ${c}`,
  payRate: (a, b) => `Курс НБП: 1 ${a} ≈ ${b}.`, payNote: 'Пока банк не показал точную сумму — оставьте поле пустым: программа посчитает по курсу и пометит сумму знаком ≈. Потом откройте операцию и впишите сумму из банка.',
  payNoRate: 'Курс этой валюты неизвестен — впишите, сколько списано со счёта.', enterPaid: 'Впишите сумму покупки', enterCharged: 'Курс неизвестен — впишите, сколько списано' });
Object.assign(I18N.uk, { payOther: 'Оплата в іншій валюті', payOtherOff: 'Без іншої валюти', paidAmt: 'Сума покупки', chargedAmt: c => `Списано з рахунку, ${c}`,
  payRate: (a, b) => `Курс НБП: 1 ${a} ≈ ${b}.`, payNote: 'Поки банк не показав точну суму — залиште поле порожнім: програма порахує за курсом і позначить суму знаком ≈. Потім відкрийте операцію і впишіть суму з банку.',
  payNoRate: 'Курс цієї валюти невідомий — впишіть, скільки списано з рахунку.', enterPaid: 'Впишіть суму покупки', enterCharged: 'Курс невідомий — впишіть, скільки списано' });
Object.assign(I18N.en, { payOther: 'Paid in another currency', payOtherOff: 'No other currency', paidAmt: 'Purchase amount', chargedAmt: c => `Charged to account, ${c}`,
  payRate: (a, b) => `NBP rate: 1 ${a} ≈ ${b}.`, payNote: 'Until the bank shows the exact amount, leave this empty: the app will use the rate and mark the amount with ≈. Later, open the operation and enter the amount from the bank.',
  payNoRate: 'The rate for this currency is unknown — enter how much was charged.', enterPaid: 'Enter the purchase amount', enterCharged: 'Rate unknown — enter the charged amount' });
Object.assign(I18N.pl, { payOther: 'Płatność w innej walucie', payOtherOff: 'Bez innej waluty', paidAmt: 'Kwota zakupu', chargedAmt: c => `Pobrano z konta, ${c}`,
  payRate: (a, b) => `Kurs NBP: 1 ${a} ≈ ${b}.`, payNote: 'Dopóki bank nie pokaże dokładnej kwoty — zostaw pole puste: aplikacja policzy po kursie i oznaczy kwotę znakiem ≈. Potem otwórz operację i wpisz kwotę z banku.',
  payNoRate: 'Kurs tej waluty jest nieznany — wpisz, ile pobrano z konta.', enterPaid: 'Wpisz kwotę zakupu', enterCharged: 'Kurs nieznany — wpisz pobraną kwotę' });
{
  const more = {
    ru: '<p><b>Покупка в другой валюте</b> (например, 5,30 $ с карты в злотых): в новой операции нажмите <b>«💱 Оплата в другой валюте»</b>, впишите 5,30 и выберите $. Если банк ещё не показал сумму в злотых, поле «Списано со счёта» оставьте пустым: программа посчитает по курсу НБП и поставит знак ≈. Когда банк спишет точную сумму, откройте операцию и впишите её — знак ≈ исчезнет.</p>',
    uk: '<p><b>Покупка в іншій валюті</b> (наприклад, 5,30 $ з картки в злотих): у новій операції натисніть <b>«💱 Оплата в іншій валюті»</b>, впишіть 5,30 і виберіть $. Якщо банк ще не показав суму в злотих, поле «Списано з рахунку» залиште порожнім: програма порахує за курсом НБП і поставить знак ≈. Коли банк спише точну суму, відкрийте операцію і впишіть її — знак ≈ зникне.</p>',
    en: '<p><b>Purchase in another currency</b> (e.g. $5.30 from a PLN card): in a new operation tap <b>“💱 Paid in another currency”</b>, enter 5.30 and choose $. If the bank has not shown the PLN amount yet, leave “Charged to account” empty: the app uses the NBP rate and marks it with ≈. When the bank charges the exact amount, open the operation and enter it — the ≈ disappears.</p>',
    pl: '<p><b>Zakup w innej walucie</b> (np. 5,30 $ z karty w złotych): w nowej operacji dotknij <b>„💱 Płatność w innej walucie”</b>, wpisz 5,30 i wybierz $. Jeśli bank nie pokazał jeszcze kwoty w złotych, pole „Pobrano z konta” zostaw puste: aplikacja policzy po kursie NBP i oznaczy kwotę znakiem ≈. Gdy bank pobierze dokładną kwotę, otwórz operację i wpisz ją — znak ≈ zniknie.</p>',
  };
  for (const l in more) { const sec = HELP[l].find(x => x[0] === '✏️'); if (sec) sec[2] += more[l]; }
}

Object.assign(I18N.ru, {
  "reconcile": "Сверить остаток",
  "recorded": "По программе",
  "actual": "Фактически",
  "adjust": "Выровнять остаток",
  "matches": "Остатки совпадают",
  "adjust_expense": "Неучтённые расходы",
  "adjust_income": "Неучтённые поступления",
  "reconcileHint": "Введите фактический остаток, включая ноль. После подтверждения разница попадёт в отчёты как расход или доход за сегодня. Начальный остаток сохранится."
});

Object.assign(I18N.uk, {
  "reconcile": "Звірити залишок",
  "recorded": "За даними програми",
  "actual": "Фактично",
  "adjust": "Вирівняти залишок",
  "matches": "Залишки збігаються",
  "adjust_expense": "Невраховані витрати",
  "adjust_income": "Невраховані надходження",
  "reconcileHint": "Введіть фактичний залишок, навіть якщо це нуль. Після підтвердження різниця потрапить у звіти як витрата або дохід за сьогодні. Початковий залишок збережеться."
});

Object.assign(I18N.en, {
  "reconcile": "Reconcile balance",
  "recorded": "Recorded balance",
  "actual": "Actual balance",
  "adjust": "Adjust balance",
  "matches": "Balances match",
  "adjust_expense": "Unrecorded expenses",
  "adjust_income": "Unrecorded income",
  "reconcileHint": "Enter the actual balance, even if it is zero. Once confirmed, the difference appears in reports as an expense or income today. Your starting balance stays unchanged."
});

Object.assign(I18N.pl, {
  "reconcile": "Uzgodnij saldo",
  "recorded": "Saldo w aplikacji",
  "actual": "Rzeczywiste saldo",
  "adjust": "Wyrównaj saldo",
  "matches": "Salda są zgodne",
  "adjust_expense": "Nieuwzględnione wydatki",
  "adjust_income": "Nieuwzględnione wpływy",
  "reconcileHint": "Wpisz rzeczywiste saldo, nawet jeśli wynosi zero. Po potwierdzeniu różnica pojawi się w raportach jako dzisiejszy wydatek lub przychód. Saldo początkowe pozostanie bez zmian."
});
