import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Gt as r,Jt as i,Kt as a,Wt as o,Xt as s,Zt as c,gt as l,qt as u,qv as d}from"./chunk-CXMEKEBD-CYCBH3h7.js";import{Fn as f,Wa as p,Wi as m,_r as h,ct as g,ei as _,et as v,fi as y,it as b,ma as x,ua as S}from"./index-zicqrgCX.js";var C=e(t(),1),w=n(),T=[{id:`source`,title:`Источник`,description:`Подключение репозитория`},{id:`build`,title:`Сборка`,description:`Проверка типов и тестов`},{id:`audit`,title:`Аудит`,disabled:!0},{id:`publish`,title:`Публикация`,description:`Выкладка пакета`}];function E(){let[e,t]=(0,C.useState)(1),[n,E]=(0,C.useState)(1);return(0,w.jsxs)(_,{kind:`component`,route:`/components/breadcrumb`,description:`Навигация по иерархии, этапам и истории: путь Breadcrumb с меню скрытых уровней BreadcrumbOverflowMenu, индикатор шагов Steps, мастер Wizard и кнопки BackForwardNavigation.`,usage:(0,w.jsx)(p,{use:[`Breadcrumb — путь к странице вне страничной оболочки, когда нужно вернуться на один или несколько уровней выше.`,`BreadcrumbOverflowMenu — сворачивание длинной цепочки с раскрытием скрытых уровней с клавиатуры.`,`Steps и Wizard — последовательные этапы со статусами completed, current, pending, disabled и проверкой перехода canProceed.`,`BackForwardNavigation и useNavigationHistory — компактные кнопки «Назад» и «Вперёд» по стеку посещений с отключением на границах.`],avoid:[{text:`Крошки страницы приложения: их показывает WorkspacePage.`,instead:{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`}},{text:`Переключение разделов одного уровня.`,instead:{href:`/components/tabs`,label:`Tabs`}},{text:`Многошаговая форма с готовой шапкой «Шаг N из M» и единым флагом ready.`,instead:{href:`/components/wizard-form`,label:`WizardForm`}},{text:`История с раскрывающимся списком всех посещений.`,instead:{href:`/components/navigation-controls`,label:`HistoryNavigation`}},{text:`Файловый путь с переключением в текстовое поле ввода.`,instead:{href:`/components/file-upload`,label:`FileBreadcrumb и PathBar`}}]}),example:(0,w.jsx)(f,{layout:`stack`,code:`<Breadcrumb aria-label="Путь инцидента">
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Обзор</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbLink href="/incidents">Инциденты</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>INC-4012</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let trail = DsBreadcrumb::new("incident-path")
    .item(DsBreadcrumbItem::new("overview", "Обзор"))
    .item(DsBreadcrumbItem::new("incidents", "Инциденты"))
    .item(DsBreadcrumbItem::current("inc-4012", "INC-4012"))
    .max_visible(4)
    .on_select(|id, _window, _cx| {
        let _ = id;
    });`,children:(0,w.jsx)(o,{"aria-label":`Путь инцидента`,children:(0,w.jsxs)(i,{children:[(0,w.jsx)(a,{children:(0,w.jsx)(u,{href:`#overview`,onClick:e=>e.preventDefault(),children:`Обзор`})}),(0,w.jsx)(c,{}),(0,w.jsx)(a,{children:(0,w.jsx)(u,{href:`#incidents`,onClick:e=>e.preventDefault(),children:`Инциденты`})}),(0,w.jsx)(c,{}),(0,w.jsx)(a,{children:(0,w.jsx)(s,{children:`INC-4012`})})]})})}),imports:(0,w.jsx)(h,{from:`@chucky23/design-system/react`,names:[`Breadcrumb`,`BreadcrumbList`,`BreadcrumbItem`,`BreadcrumbLink`,`BreadcrumbPage`,`BreadcrumbSeparator`,`BreadcrumbEllipsis`,`BreadcrumbOverflowMenu`,`Steps`,`Wizard`,`findNextEnabledStep`,`BackForwardNavigation`,`createNavigationHistory`,`useNavigationHistory`]}),api:(0,w.jsx)(v,{items:[{name:`Breadcrumb`,props:[{name:`aria-label`,type:`string`,defaultValue:`"Путь"`,description:`Доступное имя навигации для скринридера.`},{name:`className`,type:`string`,description:`Место компонента в раскладке.`}]},{name:`BreadcrumbList`,props:[{name:`children`,type:`ReactNode`,description:`Элементы BreadcrumbItem и разделители BreadcrumbSeparator.`},{name:`className`,type:`string`,description:`Дополнительные классы раскладки списка.`}]},{name:`BreadcrumbItem`,props:[{name:`children`,type:`ReactNode`,description:`Одно звено: BreadcrumbLink, BreadcrumbPage, BreadcrumbEllipsis или BreadcrumbOverflowMenu.`}]},{name:`BreadcrumbLink`,props:[{name:`href`,type:`string`,description:`Адрес родительского звена.`},{name:`render`,type:`ReactElement`,description:`Пользовательский элемент для интеграции с роутером вместо стандартной ссылки <a>.`}]},{name:`BreadcrumbPage`,props:[{name:`children`,type:`ReactNode`,description:`Подпись текущей страницы: выделена основным цветом и весом 500, с aria-current="page".`}]},{name:`BreadcrumbSeparator`,props:[{name:`children`,type:`ReactNode`,defaultValue:`ChevronRight (12 px)`,description:`Свой разделитель между звеньями, например слэш «/».`}]},{name:`BreadcrumbEllipsis`,props:[{name:`className`,type:`string`,description:`Статический маркер скрытых звеньев с доступной подписью «Ещё» для скринридера.`}]},{name:`BreadcrumbOverflowMenu`,props:[{name:`items`,type:`readonly BreadcrumbMenuItem[]`,required:!0,description:`Скрытые промежуточные или соседние уровни ({ id, label, href?, disabled? }).`},{name:`onSelect`,type:`(item: BreadcrumbMenuItem) => void`,description:`Вызывается при выборе уровня с возвратом фокуса на кнопку триггера.`},{name:`ariaLabel`,type:`string`,defaultValue:`"Скрытые уровни пути"`,description:`Доступное имя кнопки раскрытия и всплывающего меню.`},{name:`className`,type:`string`,description:`Класс раскладки триггера.`}]},{name:`Steps`,props:[{name:`steps`,type:`readonly StepItem[]`,required:!0,description:`Упорядоченные шаги ({ id, title, description?, disabled?, completed?, content? }).`},{name:`currentIndex`,type:`number`,required:!0,description:`Индекс текущего шага (0..steps.length - 1).`},{name:`onStepChange`,type:`(nextIndex: number) => void`,description:`Переключение шага кликом или стрелками с пропуском отключённых. Без обработчика шаги рисуются как статический индикатор.`},{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Раскладка списка шагов в ряд или колонку.`},{name:`ariaLabel`,type:`string`,defaultValue:`"Шаги"`,description:`Доступное имя навигации шагов.`}]},{name:`findNextEnabledStep`,props:[{name:`steps`,type:`readonly StepItem[]`,required:!0,description:`Список шагов для поиска следующего доступного индекса.`},{name:`fromIndex`,type:`number`,required:!0,description:`Стартовый индекс поиска.`},{name:`direction`,type:`1 | -1`,required:!0,description:`Направление обхода: 1 вперёд, -1 назад. Возвращает индекс или null.`}]},{name:`Wizard`,props:[{name:`steps`,type:`readonly StepItem[]`,required:!0,description:`Шаги мастера с содержимым content.`},{name:`currentIndex`,type:`number`,description:`Управляемый индекс текущего шага.`},{name:`defaultIndex`,type:`number`,defaultValue:`0`,description:`Начальный шаг в неуправляемом режиме; если шаг отключён, выбирается первый доступный.`},{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Ориентация индикатора шагов внутри мастера.`},{name:`onStepChange`,type:`(nextIndex: number) => void`,description:`Смена шага по кнопкам «Назад», «Далее» или клику по индикатору.`},{name:`canProceed`,type:`(fromIndex: number, toIndex: number) => boolean`,description:`Проверка готовности перехода вперёд и завершения на последнем шаге.`},{name:`onTransitionBlocked`,type:`(fromIndex: number, toIndex: number) => void`,description:`Вызывается, когда canProceed возвращает false.`},{name:`onComplete`,type:`() => void`,description:`Завершение мастера по кнопке «Готово» на последнем доступном шаге.`},{name:`backLabel`,type:`string`,defaultValue:`"Назад"`,description:`Подпись кнопки возврата.`},{name:`nextLabel`,type:`string`,defaultValue:`"Далее"`,description:`Подпись кнопки перехода к следующему шагу.`},{name:`finishLabel`,type:`string`,defaultValue:`"Готово"`,description:`Подпись главной кнопки на последнем шаге.`},{name:`ariaLabel`,type:`string`,defaultValue:`"Мастер настройки"`,description:`Доступное имя навигации шагов.`}]},{name:`BackForwardNavigation`,props:[{name:`canGoBack`,type:`boolean`,required:!0,description:`Доступность перехода назад; при false кнопка отключена.`},{name:`canGoForward`,type:`boolean`,required:!0,description:`Доступность перехода вперёд; при false кнопка отключена.`},{name:`onBack`,type:`() => void`,description:`Обработчик шага назад.`},{name:`onForward`,type:`() => void`,description:`Обработчик шага вперёд.`},{name:`currentLabel`,type:`string`,description:`Подпись текущего экрана рядом с кнопками; длинная строка усекается многоточием.`},{name:`size`,type:`"xs" | "sm" | "md"`,defaultValue:`"sm"`,description:`Размер кнопок по шкале 20, 24 или 28 px.`},{name:`variant`,type:`"outline" | "ghost"`,defaultValue:`"outline"`,description:`Оформление: состыкованная рамка или тихие кнопки для хрома окна.`},{name:`backLabel`,type:`string`,defaultValue:`"Назад"`,description:`Доступное имя кнопки назад.`},{name:`forwardLabel`,type:`string`,defaultValue:`"Вперёд"`,description:`Доступное имя кнопки вперёд.`},{name:`ariaLabel`,type:`string`,defaultValue:`"История переходов"`,description:`Доступное имя навигации.`}]},{name:`useNavigationHistory / createNavigationHistory`,props:[{name:`initialEntry`,type:`T`,required:!0,description:`Начальная запись стека. Возвращают entries, index, current, canGoBack, canGoForward и методы push, back, forward, go.`}]}]}),related:(0,w.jsx)(y,{links:[{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`,description:`Крошки страницы приложения задаёт проп breadcrumbs у WorkspacePage.`},{href:`/components/tabs`,label:`Tabs`,description:`Переключает разделы одного уровня внутри экрана.`},{href:`/components/wizard-form`,label:`WizardForm`,description:`Пошаговая форма с готовой шапкой и проверкой готовности ready.`},{href:`/components/navigation-controls`,label:`HistoryNavigation`,description:`Навигация назад и вперёд с раскрывающимся списком посещений.`},{href:`/components/pagination`,label:`Pagination`,description:`Постраничная навигация по реестру и таблицам.`}]}),children:[(0,w.jsx)(m,{id:`current`,label:`Две ступени и разделитель`,description:`Короткий путь из родителя и текущей страницы. Разделитель можно заменить на слэш или свой символ через children у BreadcrumbSeparator.`,children:(0,w.jsx)(f,{layout:`stack`,code:`<Breadcrumb aria-label="Путь сервиса">
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/services">Сервисы</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>api-gateway</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>

<Breadcrumb aria-label="Путь конфигурации">
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/clusters">Кластеры</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator>/</BreadcrumbSeparator>
    <BreadcrumbItem><BreadcrumbLink href="/clusters/eu-west">eu-west</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator>/</BreadcrumbSeparator>
    <BreadcrumbItem><BreadcrumbPage>ingress.yaml</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,children:(0,w.jsxs)(S,{gap:`sm`,children:[(0,w.jsx)(o,{"aria-label":`Путь сервиса`,children:(0,w.jsxs)(i,{children:[(0,w.jsx)(a,{children:(0,w.jsx)(u,{href:`#services`,onClick:e=>e.preventDefault(),children:`Сервисы`})}),(0,w.jsx)(c,{}),(0,w.jsx)(a,{children:(0,w.jsx)(s,{children:`api-gateway`})})]})}),(0,w.jsx)(o,{"aria-label":`Путь конфигурации`,children:(0,w.jsxs)(i,{children:[(0,w.jsx)(a,{children:(0,w.jsx)(u,{href:`#clusters`,onClick:e=>e.preventDefault(),children:`Кластеры`})}),(0,w.jsx)(c,{children:`/`}),(0,w.jsx)(a,{children:(0,w.jsx)(u,{href:`#eu-west`,onClick:e=>e.preventDefault(),children:`eu-west`})}),(0,w.jsx)(c,{children:`/`}),(0,w.jsx)(a,{children:(0,w.jsx)(s,{children:`ingress.yaml`})})]})})]})})}),(0,w.jsxs)(m,{id:`ellipsis`,label:`Скрытые уровни`,description:`Когда путь не помещается в строку: BreadcrumbOverflowMenu раскрывает скрытые уровни с клавиатуры (стрелки, Home, End, Escape) и возвращает фокус на кнопку. Для статического сокращения подходит BreadcrumbEllipsis.`,children:[(0,w.jsx)(f,{fragment:!0,layout:`stack`,title:`Меню переполнения`,code:`<Breadcrumb aria-label="Путь задачи">
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Обзор</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbOverflowMenu
        items={[
          { id: "org", label: "Организация" },
          { id: "platform", label: "Платформа" },
        ]}
        onSelect={(item) => setPicked(item.label)}
      />
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Перенос авторизации</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let trail = DsBreadcrumb::new("deep-path")
    .item(DsBreadcrumbItem::new("root", "Обзор"))
    .item(DsBreadcrumbItem::new("org", "Организация"))
    .item(DsBreadcrumbItem::new("platform", "Платформа"))
    .item(DsBreadcrumbItem::current("auth", "Перенос авторизации"))
    .max_visible(2)
    .on_select(|id, _window, _cx| {
        let _ = id;
    });`,children:(0,w.jsx)(g,{})}),(0,w.jsx)(f,{layout:`block`,title:`Статическое сокращение и длинные названия`,code:`<Breadcrumb aria-label="Сокращённый путь">
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Проекты</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Регламент обработки инцидентов высокой критичности</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,children:(0,w.jsx)(o,{"aria-label":`Сокращённый путь`,children:(0,w.jsxs)(i,{children:[(0,w.jsx)(a,{children:(0,w.jsx)(u,{href:`#projects`,onClick:e=>e.preventDefault(),children:`Проекты`})}),(0,w.jsx)(c,{}),(0,w.jsx)(a,{children:(0,w.jsx)(r,{})}),(0,w.jsx)(c,{}),(0,w.jsx)(a,{children:(0,w.jsx)(s,{children:`Регламент обработки инцидентов высокой критичности`})})]})})})]}),(0,w.jsxs)(m,{id:`steps`,label:`Индикатор шагов`,description:`Steps показывает пройденные, текущий, предстоящие и отключённые этапы. Стрелки, Home и End переводят фокус между доступными шагами, пропуская disabled.`,children:[(0,w.jsx)(f,{fragment:!0,layout:`block`,title:`Горизонтальная раскладка`,code:`const steps: StepItem[] = [
  { id: "source", title: "Источник", description: "Подключение репозитория" },
  { id: "build", title: "Сборка", description: "Проверка типов и тестов" },
  { id: "audit", title: "Аудит", disabled: true },
  { id: "publish", title: "Публикация", description: "Выкладка пакета" },
]

<Steps steps={steps} currentIndex={current} onStepChange={setCurrent} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let steps = DsSteps::new("release-steps")
    .steps([
        DsStepItem::new("source", "Источник").description("Подключение репозитория"),
        DsStepItem::new("build", "Сборка").description("Проверка типов и тестов"),
        DsStepItem::new("audit", "Аудит").disabled(true),
        DsStepItem::new("publish", "Публикация").description("Выкладка пакета"),
    ])
    .current_index(1)
    .on_step_change(|next, _window, _cx| {
        let _ = next;
    });`,children:(0,w.jsx)(d,{steps:T,currentIndex:e,onStepChange:t,ariaLabel:`Этапы выпуска`})}),(0,w.jsx)(f,{fragment:!0,layout:`block`,title:`Вертикальная раскладка и режим только чтения`,code:`<Steps steps={steps} currentIndex={1} orientation="vertical" onStepChange={setCurrent} />
<Steps steps={steps} currentIndex={1} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let vertical = DsSteps::new("vertical-steps")
    .orientation(DsStepsOrientation::Vertical)
    .steps([
        DsStepItem::new("source", "Источник"),
        DsStepItem::new("build", "Сборка"),
    ])
    .current_index(1);`,children:(0,w.jsxs)(S,{gap:`md`,children:[(0,w.jsx)(d,{steps:T,currentIndex:n,orientation:`vertical`,onStepChange:E,ariaLabel:`Вертикальные этапы выпуска`}),(0,w.jsx)(d,{steps:[{id:`r1`,title:`Черновик`},{id:`r2`,title:`Проверка`},{id:`r3`,title:`Готово`}],currentIndex:1,ariaLabel:`Статус без переключения`})]})})]}),(0,w.jsx)(m,{id:`steps-wizard`,label:`Шаги и мастер`,description:`Wizard объединяет Steps, рабочую область текущего этапа и кнопки «Назад», «Далее» и «Готово». Проверка canProceed блокирует переход вперёд, пока шаг не готов.`,children:(0,w.jsx)(f,{fragment:!0,layout:`block`,code:`// Компоненты приложения: ReadyToggle
const steps: StepItem[] = [
  { id: "source", title: "Источник", description: "Подтверди готовность", content: <ReadyToggle /> },
  { id: "audit", title: "Аудит", disabled: true },
  { id: "finish", title: "Завершение", description: "Проверка результата", content: <span>Готово к применению конфигурации.</span> },
]

<Wizard
  steps={steps}
  canProceed={(from) => from !== 0 || ready}
  onTransitionBlocked={() => setBlockedCount((c) => c + 1)}
  onComplete={() => setCompleted(true)}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let wizard = DsWizard::new("release-wizard")
    .steps([
        DsStepItem::new("scope", "Источник").description("Подтверди готовность"),
        DsStepItem::new("audit", "Аудит").disabled(true),
        DsStepItem::new("confirm", "Завершение").description("Проверка результата"),
    ])
    .current_index(0)
    .can_proceed(|from, _to| from != 0 || ready)
    .on_complete(|_window, _cx| {});`,children:(0,w.jsx)(x,{})})}),(0,w.jsxs)(m,{id:`back-forward`,label:`История переходов`,description:`useNavigationHistory ведёт стек посещений и отсекает ветку «вперёд» при новом переходе. BackForwardNavigation отключает кнопки на границах и доступен в вариантах outline и ghost.`,children:[(0,w.jsx)(f,{fragment:!0,layout:`block`,title:`Интерактивный стек истории`,code:`const navHistory = useNavigationHistory("Обзор")

<BackForwardNavigation
  canGoBack={navHistory.canGoBack}
  canGoForward={navHistory.canGoForward}
  onBack={navHistory.back}
  onForward={navHistory.forward}
  currentLabel={navHistory.current}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let mut history = DsNavigationHistory::new("Обзор");
history.push("Инциденты");
let nav = DsBackForwardNavigation::new("doc-history")
    .can_go_back(history.can_go_back())
    .can_go_forward(history.can_go_forward())
    .current_label(history.current().to_string());`,children:(0,w.jsx)(b,{})}),(0,w.jsx)(f,{layout:`block`,title:`Варианты и размеры для хрома`,code:`<BackForwardNavigation canGoBack canGoForward variant="outline" size="sm" currentLabel="Инциденты" />
<BackForwardNavigation canGoBack canGoForward={false} variant="ghost" size="xs" currentLabel="Настройки уведомлений" />`,children:(0,w.jsxs)(S,{gap:`sm`,children:[(0,w.jsx)(l,{canGoBack:!0,canGoForward:!0,variant:`outline`,size:`sm`,currentLabel:`Инциденты`,ariaLabel:`История в панели`}),(0,w.jsx)(l,{canGoBack:!0,canGoForward:!1,variant:`ghost`,size:`xs`,currentLabel:`Настройки уведомлений`,ariaLabel:`История в заголовке окна`})]})})]})]})}export{E as default};