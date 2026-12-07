import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ht as t,Kt as n,Ut as r,Vt as i,Wt as a,qt as o}from"./chunk-VFRHXHE6-cYrPxxPK.js";import{$ as s,An as c,Ra as l,Ri as u,Yr as d,ca as f,fr as p,oi as m,rt as h,st as g}from"./index-AeIHd5Ef.js";var _=e();function v(){return(0,_.jsxs)(d,{kind:`component`,route:`/components/breadcrumb`,description:`Показывает путь от корня до текущей страницы, чтобы читатель вернулся на уровень выше. Бери его на странице вне страничной оболочки.`,usage:(0,_.jsx)(l,{use:[`Путь к странице вне страничной оболочки.`],avoid:[{text:`Крошки страницы приложения: их показывает WorkspacePage.`,instead:{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`}},{text:`Переключение разделов одного уровня.`,instead:{href:`/components/tabs`,label:`Tabs`}}]}),example:(0,_.jsx)(c,{layout:`stack`,code:`<Breadcrumb aria-label="Путь инцидента">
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
    });`,children:(0,_.jsx)(i,{"aria-label":`Путь инцидента`,children:(0,_.jsxs)(a,{children:[(0,_.jsx)(t,{children:(0,_.jsx)(r,{href:`#`,children:`Обзор`})}),(0,_.jsx)(o,{}),(0,_.jsx)(t,{children:(0,_.jsx)(r,{href:`#`,children:`Инциденты`})}),(0,_.jsx)(o,{}),(0,_.jsx)(t,{children:(0,_.jsx)(n,{children:`INC-4012`})})]})})}),imports:(0,_.jsx)(p,{from:`@chucky23/design-system/react`,names:[`Breadcrumb`,`BreadcrumbList`,`BreadcrumbItem`,`BreadcrumbLink`,`BreadcrumbPage`,`BreadcrumbSeparator`,`BreadcrumbEllipsis`,`BreadcrumbOverflowMenu`,`Steps`,`Wizard`,`findNextEnabledStep`,`BackForwardNavigation`,`createNavigationHistory`,`useNavigationHistory`]}),api:(0,_.jsx)(s,{items:[{name:`Breadcrumb`,props:[{name:`aria-label`,type:`string`,description:`Имя навигации для скринридера.`}]},{name:`BreadcrumbList`,props:[{name:`children`,type:`BreadcrumbItem`,description:`Звенья и разделители между ними.`}]},{name:`BreadcrumbItem`,props:[{name:`children`,type:`ReactNode`,description:`Одно звено: BreadcrumbLink, BreadcrumbPage или BreadcrumbEllipsis.`}]},{name:`BreadcrumbLink`,props:[{name:`href`,type:`string`,description:`Адрес звена. Для роутера передай свой элемент через render.`}]},{name:`BreadcrumbPage`,props:[{name:`children`,type:`ReactNode`,description:`Текущая страница: не ссылка, aria-current="page".`}]},{name:`BreadcrumbSeparator`,props:[{name:`children`,type:`ReactNode`,defaultValue:`ChevronRight`,description:`Значок между звеньями.`}]},{name:`BreadcrumbEllipsis`,props:[{name:`children`,type:`ReactNode`,defaultValue:`…`,description:`Скрытые звенья длинного пути.`}]},{name:`BreadcrumbOverflowMenu`,props:[{name:`items`,type:`readonly BreadcrumbMenuItem[]`,required:!0,description:`Скрытые промежуточные или соседние звенья пути.`},{name:`onSelect`,type:`(item: BreadcrumbMenuItem) => void`,description:`Выбор уровня из меню с возвратом фокуса на триггер.`}]},{name:`Steps`,props:[{name:`steps`,type:`readonly StepItem[]`,required:!0,description:`Упорядоченные шаги со статусами completed, current, pending и disabled.`},{name:`currentIndex`,type:`number`,required:!0,description:`Индекс текущего шага.`},{name:`onStepChange`,type:`(nextIndex: number) => void`,description:`Переход по шагам с клавиатуры с пропуском отключённых через findNextEnabledStep.`}]},{name:`Wizard`,props:[{name:`steps`,type:`readonly StepItem[]`,required:!0,description:`Шаги мастера с содержимым content.`},{name:`currentIndex`,type:`number`,description:`Управляемый индекс текущего шага.`},{name:`onStepChange`,type:`(nextIndex: number) => void`,description:`Смена шага по кнопкам Назад и Далее.`},{name:`canProceed`,type:`(fromIndex: number, toIndex: number) => boolean`,description:`Проверка готовности перехода к следующему шагу.`},{name:`onTransitionBlocked`,type:`(fromIndex: number, toIndex: number) => void`,description:`Вызывается, когда canProceed запрещает переход.`},{name:`onComplete`,type:`() => void`,description:`Завершение на последнем шаге.`}]},{name:`BackForwardNavigation`,props:[{name:`canGoBack`,type:`boolean`,required:!0,description:`Доступность перехода назад в стеке истории useNavigationHistory или createNavigationHistory.`},{name:`canGoForward`,type:`boolean`,required:!0,description:`Доступность перехода вперёд.`},{name:`onBack`,type:`() => void`,required:!0,description:`Шаг назад.`},{name:`onForward`,type:`() => void`,required:!0,description:`Шаг вперёд.`}]}]}),related:(0,_.jsx)(m,{links:[{href:`/components/tabs`,label:`Tabs`,description:`Переключает контексты внутри страницы.`},{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`,description:`Крошки страницы задаёт проп breadcrumbs у WorkspacePage.`}]}),children:[(0,_.jsx)(u,{id:`current`,label:`Две ступени`,description:`Когда страница лежит на втором уровне: родитель и текущая страница.`,children:(0,_.jsx)(c,{layout:`stack`,code:`<Breadcrumb aria-label="Путь сервиса">
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/services">Сервисы</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>api-gateway</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,children:(0,_.jsx)(i,{"aria-label":`Путь сервиса`,children:(0,_.jsxs)(a,{children:[(0,_.jsx)(t,{children:(0,_.jsx)(r,{href:`#`,children:`Сервисы`})}),(0,_.jsx)(o,{}),(0,_.jsx)(t,{children:(0,_.jsx)(n,{children:`api-gateway`})})]})})})}),(0,_.jsx)(u,{id:`ellipsis`,label:`Длинный путь и меню переполнения`,description:`Когда путь не помещается в строку: BreadcrumbOverflowMenu раскрывает скрытые уровни с клавиатурной навигацией и возвратом фокуса.`,children:(0,_.jsx)(c,{fragment:!0,layout:`stack`,code:`<Breadcrumb aria-label="Путь задачи">
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Обзор</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbOverflowMenu
        items={[
          { id: "workspace", label: "Платформа" },
          { id: "epic", label: "Миграция платформы" },
        ]}
        onSelect={setSelected}
      />
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Перенос авторизации</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,children:(0,_.jsx)(g,{})})}),(0,_.jsx)(u,{id:`steps-wizard`,label:`Шаги и мастер`,description:`Steps отображает пройденные, текущий и отключённый шаги, а Wizard блокирует переход Далее, пока условие canProceed не выполнено.`,children:(0,_.jsx)(c,{fragment:!0,layout:`block`,code:`<Wizard
  steps={steps}
  canProceed={(from) => from !== 0 || confirmed}
  onComplete={() => setFinished(true)}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let wizard = DsWizard::new("release-wizard")
    .steps(vec![
        DsStepItem::new("scope", "Контур"),
        DsStepItem::new("audit", "Аудит").disabled(true),
        DsStepItem::new("confirm", "Выпуск"),
    ])
    .current_index(0)
    .can_proceed(|_from, _to| true);`,children:(0,_.jsx)(f,{})})}),(0,_.jsx)(u,{id:`back-forward`,label:`История Назад и Вперёд`,description:`useNavigationHistory ведёт стек посещений и сбрасывает будущую ветку при новом переходе, а BackForwardNavigation отключает кнопки на границах.`,children:(0,_.jsx)(c,{fragment:!0,layout:`block`,code:`const navHistory = useNavigationHistory("Обзор")

<BackForwardNavigation
  canGoBack={navHistory.canGoBack}
  canGoForward={navHistory.canGoForward}
  onBack={navHistory.back}
  onForward={navHistory.forward}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let mut history = DsNavigationHistory::new("Обзор");
history.push("Инциденты");
let nav = DsBackForwardNavigation::new("doc-history")
    .can_go_back(history.can_go_back())
    .can_go_forward(history.can_go_forward());`,children:(0,_.jsx)(h,{})})})]})}export{v as default};