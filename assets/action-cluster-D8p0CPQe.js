import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{ci as r}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{Fn as i,Ki as a,Mo as o,No as s,Po as c,Vs as l,et as u,mi as d,ni as f,qa as p,vr as m,ya as h}from"./index-C9Nott8Z.js";var g=e(t(),1),_=n(),v=[[`Слоты и выравнивание`,`actions, trailingMeta, align (start, end, between), flow (source, primary-end)`,`ParentElement (.child), .trailing_meta, .trailing_meta_element, .align(DsActionClusterAlign), .flow(DsActionClusterFlow)`],[`Зазор между кнопками`,`8\xA0px (gap-2), перенос по ширине контейнера (flex-wrap)`,`4\xA0px (spacing.xs) или 2\xA0px при .compact(true) для тулбаров; одна строка без переноса`],[`Вторичная подпись`,`12\xA0px (text-xs), --muted-foreground, tabular-nums, перенос строк (wrap-anywhere)`,`11\xA0px (font_size_meta), muted_foreground, табличные цифры (tnum), одна строка с усечением «…» и подсказкой DsEllipsisTooltip при .id(...)`],[`Оформление рамкой`,`Без собственной рамки`,`.bordered(true) добавляет рамку 1\xA0px (--border), фон surface и концентрическое скругление 6\xA0px (radius.toast)`],[`Порядок команд (flow)`,`CSS flex-row-reverse: первая кнопка в JSX остаётся первой для Tab`,`Порядок дочерних элементов меняется визуально и в обходе Tab`],[`Доступность и фокус`,`role="group", tabIndex={-1}, перехват фокуса после завершения loading-кнопки`,`Role::Group в AccessKit при указании .id(...) или .accessibility_label(...)`]],y={progress:{status:`progress`,label:`На проверке`,meta:`Последняя синхронизация с удалённым репозиторием завершена без конфликтов в 14:28`},approved:{status:`closed`,label:`Принято`,meta:`Ревью согласовано в 14:31, ветка готова к слиянию в main без конфликтов`},returned:{status:`blocked`,label:`На доработке`,meta:`Возвращено автору в 14:32: требуется уточнить перенос в узком контейнере`}};function b(){let[e,t]=(0,g.useState)(`Черновик сохранён в 10:42`),[n,b]=(0,g.useState)(`Черновик сохранён в 10:42`),[x,S]=(0,g.useState)(2),[C,w]=(0,g.useState)(2),[T,E]=(0,g.useState)(`Поля заполнены`),[D,O]=(0,g.useState)(12),[k,A]=(0,g.useState)(`progress`),[j,M]=(0,g.useState)(!1),[N,P]=(0,g.useState)(!1),F=(0,g.useRef)(null),I=y[k];return(0,g.useEffect)(()=>()=>{F.current!==null&&window.clearTimeout(F.current)},[]),(0,_.jsxs)(f,{kind:`component`,route:`/recipes/action-cluster`,description:`Группа связанных команд с общим шагом 8\xA0px и вторичной подписью. Бери её под формой, в блоке решения или в шаге мастера, где рядом с кнопками нужна строка состояния или счётчик.`,example:(0,_.jsx)(i,{layout:`block`,code:`<ActionClusterRecipe
  aria-label="Действия черновика"
  actions={
    <>
      <Button>Сохранить</Button>
      <Button tone="neutral" variant="ghost">Отменить</Button>
    </>
  }
  trailingMeta="Черновик сохранён в 10:42"
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::ParentElement as _;

let cluster = DsActionCluster::new()
    .id("draft-actions")
    .accessibility_label("Действия черновика")
    .child(
        DsButton::new("save")
            .label("Сохранить")
            .variant(DsButtonVariant::Solid)
            .tone(DsButtonTone::Primary),
    )
    .child(
        DsButton::new("cancel")
            .label("Отменить")
            .variant(DsButtonVariant::Ghost),
    )
    .trailing_meta("Черновик сохранён в 10:42");`,children:(0,_.jsx)(o,{"aria-label":`Действия черновика`,actions:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(r,{onClick:()=>t(`Сохранено в 10:43`),children:`Сохранить`}),(0,_.jsx)(r,{tone:`neutral`,variant:`ghost`,onClick:()=>t(`Черновик сохранён в 10:42`),children:`Отменить`})]}),trailingMeta:e})}),imports:(0,_.jsx)(m,{code:`import { Button } from "@chucky23/design-system/react"
import { ActionClusterRecipe } from "@chucky23/design-system/recipes/action-cluster"`}),usage:(0,_.jsx)(p,{placement:[{screen:{href:`/screens/document`,label:`Документ`},slot:`decision.actions`},{screen:{href:`/screens/settings`,label:`Конструктор настроек`},slot:`sections[].content`},{screen:{href:`/recipes/entity-row`,label:`EntityRowRecipe`},slot:`trailing`}],use:[`Кнопки под формой или в карточке решения с временем сохранения черновика.`,`Команды ревью: «Принять» и «Вернуть на доработку» с переносом на узкой ширине.`,`Шаги мастера: «Назад» и «Далее» по краям или «Назад» слева и «Шаг 2 из 3» справа.`],avoid:[{text:`Действия всей страницы рядом с заголовком.`,instead:{href:`/screens/shell`,label:`WorkspacePage`}},{text:`Состыкованные контролы без промежутка с общими скруглениями.`,instead:{href:`/components/button-group`,label:`ButtonGroup`}},{text:`Фиксированная или плавающая полоса действий у нижнего края области.`,instead:{href:`/components/action-bars`,label:`ActionBar`}},{text:`Ряд признаков без команд: статус, срок, счётчики.`,instead:{href:`/recipes/meta-cluster`,label:`MetaClusterRecipe`}},{text:`Панель с названием и фильтрами над списком.`,instead:{href:`/recipes/toolbar`,label:`ToolbarRecipe`}}]}),api:(0,_.jsx)(u,{items:[{name:`ActionClusterRecipe`,props:[{name:`actions`,type:`ReactNode`,required:!0,description:`Команды группы. Между соседними действиями выдерживается зазор 8\xA0px с переносом по ширине контейнера.`},{name:`trailingMeta`,type:`ReactNode`,description:`Вторичная подпись, счётчик InlineMetaRecipe или MetaClusterRecipe (12\xA0px, --muted-foreground, tabular-nums). При align="end" встаёт к левому краю, оставляя кнопки справа. Пустая строка, false, null, undefined, пустые массивы и пустые фрагменты скрывают слот.`},{name:`align`,type:`"start" | "end" | "between"`,defaultValue:`"start"`,description:`start — команды слева, подпись справа. end — команды справа, подпись слева. between — без подписи разводит команды по краям на всю ширину, с подписью ведёт себя как start.`},{name:`flow`,type:`"source" | "primary-end"`,defaultValue:`"source"`,description:`source сохраняет порядок из JSX. primary-end ставит первую команду в правый край (flex-row-reverse), сохраняя её первой в обходе Tab.`},{name:`aria-label`,type:`string`,description:`Доступное имя группы команд для скринридеров. На корневом элементе стоит role="group".`},{name:`role`,type:`string`,defaultValue:`"group"`,description:`ARIA-роль контейнера. Можно переопределить, например на toolbar.`},{name:`tabIndex`,type:`number`,defaultValue:`-1`,description:`Принимает программный фокус, если единственная кнопка группы после loading стала disabled.`},{name:`className`,type:`string`,description:`Классы раскладки снаружи: отступы и ширина. Цветовые классы вызывают предупреждение в режиме разработки.`},{name:`style`,type:`SafeStyle`,description:`Встроенные стили без цветовых CSS-свойств.`},{name:`ref`,type:`Ref<HTMLDivElement>`,description:`Ссылка на корневой элемент группы.`}]}]}),related:(0,_.jsx)(d,{links:[{href:`/components/button`,label:`Button`,description:`Команды внутри группы.`},{href:`/components/button-group`,label:`ButtonGroup`,description:`Состыкованные контролы без промежутка.`},{href:`/components/action-bars`,label:`ActionBar`,description:`Закреплённая или плавающая полоса действий.`},{href:`/recipes/toolbar`,label:`ToolbarRecipe`,description:`Панель команд и фильтров над содержимым.`},{href:`/recipes/meta-cluster`,label:`MetaClusterRecipe`,description:`Ряд вторичных признаков для trailingMeta.`}]}),children:[(0,_.jsxs)(a,{id:`align`,label:`Выравнивание`,description:`Под формой команды прижимают вправо, оставляя статус слева. В мастере шагов кнопки разводят по краям. Переключатель «360\xA0px» проверяет перенос в узком контейнере.`,children:[(0,_.jsx)(i,{layout:`block`,title:`Подвал формы с подписью (align="end")`,code:`<ActionClusterRecipe
  align="end"
  aria-label="Публикация документа"
  actions={
    <>
      <Button tone="neutral" variant="ghost">Отменить</Button>
      <Button>Опубликовать</Button>
    </>
  }
  trailingMeta="Черновик сохранён в 10:42"
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::ParentElement as _;

let footer = DsActionCluster::new()
    .id("publish-actions")
    .accessibility_label("Публикация документа")
    .align(DsActionClusterAlign::End)
    .child(DsButton::new("cancel").label("Отменить").variant(DsButtonVariant::Ghost))
    .child(
        DsButton::new("publish")
            .label("Опубликовать")
            .variant(DsButtonVariant::Solid)
            .tone(DsButtonTone::Primary),
    )
    .trailing_meta("Черновик сохранён в 10:42");`,children:(0,_.jsx)(o,{align:`end`,"aria-label":`Публикация документа`,actions:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(r,{tone:`neutral`,variant:`ghost`,onClick:()=>b(`Правки сброшены`),children:`Отменить`}),(0,_.jsx)(r,{onClick:()=>b(`Опубликовано в 10:44`),children:`Опубликовать`})]}),trailingMeta:n})}),(0,_.jsx)(i,{layout:`block`,title:`Шаг мастера с подписью (align="between")`,code:`<ActionClusterRecipe
  align="between"
  aria-label="Навигация мастера"
  actions={
    <>
      <Button tone="neutral" variant="outline">Назад</Button>
      <Button>Далее</Button>
    </>
  }
  trailingMeta="Шаг 2 из 3"
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::ParentElement as _;

let step_bar = DsActionCluster::new()
    .id("wizard-step")
    .accessibility_label("Навигация мастера")
    .align(DsActionClusterAlign::Between)
    .child(DsButton::new("back").label("Назад").variant(DsButtonVariant::Outline))
    .child(
        DsButton::new("next")
            .label("Далее")
            .variant(DsButtonVariant::Solid)
            .tone(DsButtonTone::Primary),
    )
    .trailing_meta("Шаг 2 из 3");`,children:(0,_.jsx)(o,{align:`between`,"aria-label":`Навигация мастера`,actions:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(r,{tone:`neutral`,variant:`outline`,disabled:x===1,onClick:()=>S(e=>Math.max(1,e-1)),children:`Назад`}),(0,_.jsx)(r,{disabled:x===3,onClick:()=>S(e=>Math.min(3,e+1)),children:`Далее`})]}),trailingMeta:`Шаг ${x} из 3`})}),(0,_.jsx)(i,{layout:`block`,title:`Две команды по краям без подписи (align="between")`,code:`<ActionClusterRecipe
  align="between"
  aria-label="Переход между шагами"
  actions={
    <>
      <Button tone="neutral" variant="outline">Назад</Button>
      <Button>Продолжить</Button>
    </>
  }
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::ParentElement as _;

let spread = DsActionCluster::new()
    .id("step-edges")
    .accessibility_label("Переход между шагами")
    .align(DsActionClusterAlign::Between)
    .child(DsButton::new("back").label("Назад").variant(DsButtonVariant::Outline))
    .child(
        DsButton::new("continue")
            .label("Продолжить")
            .variant(DsButtonVariant::Solid)
            .tone(DsButtonTone::Primary),
    );`,children:(0,_.jsx)(o,{align:`between`,"aria-label":`Переход между шагами`,actions:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(r,{tone:`neutral`,variant:`outline`,disabled:C===1,onClick:()=>w(e=>Math.max(1,e-1)),children:`Назад`}),(0,_.jsx)(r,{disabled:C===3,onClick:()=>w(e=>Math.min(3,e+1)),children:`Продолжить`})]})})})]}),(0,_.jsx)(a,{id:`primary-end`,label:`Главная команда справа`,description:`В диалогах и формах главная кнопка стоит у правого края, но при flow="primary-end" остаётся первой для клавиатуры и скринридера.`,children:(0,_.jsx)(i,{layout:`block`,code:`<ActionClusterRecipe
  align="end"
  flow="primary-end"
  aria-label="Создание задачи"
  actions={
    <>
      <Button>Создать задачу</Button>
      <Button tone="neutral" variant="ghost">Отменить</Button>
    </>
  }
  trailingMeta="Поля заполнены"
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::ParentElement as _;

let create = DsActionCluster::new()
    .id("create-task-actions")
    .accessibility_label("Создание задачи")
    .align(DsActionClusterAlign::End)
    .flow(DsActionClusterFlow::PrimaryEnd)
    .child(
        DsButton::new("create")
            .label("Создать задачу")
            .variant(DsButtonVariant::Solid)
            .tone(DsButtonTone::Primary),
    )
    .child(DsButton::new("cancel").label("Отменить").variant(DsButtonVariant::Ghost))
    .trailing_meta("Поля заполнены");`,children:(0,_.jsx)(o,{align:`end`,flow:`primary-end`,"aria-label":`Создание задачи`,actions:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(r,{onClick:()=>E(`Задача создана: TM-0148`),children:`Создать задачу`}),(0,_.jsx)(r,{tone:`neutral`,variant:`ghost`,onClick:()=>E(`Поля заполнены`),children:`Отменить`})]}),trailingMeta:T})})}),(0,_.jsxs)(a,{id:`meta`,label:`Счётчики и длинная подпись`,description:`Слот trailingMeta набирает текст 12\xA0px цветом --muted-foreground с tabular-nums и переносится без переполнения в узком контейнере.`,children:[(0,_.jsx)(i,{layout:`block`,title:`Счётчик InlineMetaRecipe`,code:`import { Button } from "@chucky23/design-system/react"
import { ActionClusterRecipe, InlineMetaRecipe } from "@chucky23/design-system/recipes"

<ActionClusterRecipe
  aria-label="Выгрузка задач"
  actions={<Button tone="neutral" variant="outline">Экспортировать</Button>}
  trailingMeta={<InlineMetaRecipe value={12} label="задач в выгрузке" />}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::ParentElement as _;

let export_row = DsActionCluster::new()
    .id("export-tasks")
    .accessibility_label("Выгрузка задач")
    .child(
        DsButton::new("export")
            .label("Экспортировать")
            .variant(DsButtonVariant::Outline),
    )
    .trailing_meta("12 задач в выгрузке");`,children:(0,_.jsx)(o,{"aria-label":`Выгрузка задач`,actions:(0,_.jsx)(r,{tone:`neutral`,variant:`outline`,onClick:()=>O(e=>e===12?15:12),children:`Экспортировать`}),trailingMeta:(0,_.jsx)(c,{value:D,label:`задач в выгрузке`})})}),(0,_.jsx)(i,{layout:`block`,title:`Составная подпись и длинная русская строка`,code:`import { Button, StatusTag } from "@chucky23/design-system/react"
import { ActionClusterRecipe, MetaClusterRecipe } from "@chucky23/design-system/recipes"

<ActionClusterRecipe
  aria-label="Согласование релиза"
  actions={
    <>
      <Button>Принять ревью</Button>
      <Button tone="neutral" variant="outline">Вернуть на доработку</Button>
    </>
  }
  trailingMeta={
    <MetaClusterRecipe>
      <StatusTag status="progress" label="На проверке" />
      {"Последняя синхронизация с удалённым репозиторием завершена без конфликтов в 14:28"}
    </MetaClusterRecipe>
  }
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, ParentElement as _, Styled as _};

let review = DsActionCluster::new()
    .id("release-review")
    .accessibility_label("Согласование релиза")
    .child(
        DsButton::new("approve")
            .label("Принять ревью")
            .variant(DsButtonVariant::Solid)
            .tone(DsButtonTone::Primary),
    )
    .child(
        DsButton::new("request-changes")
            .label("Вернуть на доработку")
            .variant(DsButtonVariant::Outline),
    )
    .trailing_meta_element(
        div()
            .flex()
            .min_w_0()
            .items_center()
            .gap_2()
            .child(DsStatusTag::new("На проверке").status(DsWorkflowStatus::Progress))
            .child(
                div().min_w_0().child(DsEllipsisTooltip::new(
                    "release-review-meta",
                    "Последняя синхронизация с удалённым репозиторием завершена без конфликтов в 14:28",
                )),
            ),
    );`,children:(0,_.jsx)(o,{"aria-label":`Согласование релиза`,actions:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(r,{onClick:()=>A(e=>e===`approved`?`progress`:`approved`),children:`Принять ревью`}),(0,_.jsx)(r,{tone:`neutral`,variant:`outline`,onClick:()=>A(e=>e===`returned`?`progress`:`returned`),children:`Вернуть на доработку`})]}),trailingMeta:(0,_.jsxs)(s,{children:[(0,_.jsx)(l,{status:I.status,label:I.label}),I.meta]})})})]}),(0,_.jsx)(a,{id:`pending-focus`,label:`Фокус после операции`,description:`Когда кнопка после loading становится disabled (например, «Сохранить» на чистой форме), фокус переходит на соседнюю доступную кнопку группы, а без неё — на сам ActionClusterRecipe (role="group", tabIndex={-1}). Активируй «Сохранить» с клавиатуры (Enter), чтобы проверить перенос фокуса.`,children:(0,_.jsx)(i,{layout:`block`,fragment:!0,title:`Сохранение с блокировкой кнопки`,code:`<ActionClusterRecipe
  aria-label="Запись параметров"
  actions={
    <>
      <Button loading={saving} disabled={saved} onClick={handleSave}>
        Сохранить
      </Button>
      <Button tone="neutral" variant="ghost" disabled={!saved && !saving} onClick={handleReset}>
        Сбросить
      </Button>
    </>
  }
  trailingMeta={saving ? "Сохраняю изменения" : saved ? "Изменения записаны" : "Есть несохранённые правки"}
/>`,children:(0,_.jsx)(o,{"aria-label":`Запись параметров`,actions:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(r,{loading:j,disabled:N,onClick:()=>{j||N||(M(!0),F.current=window.setTimeout(()=>{M(!1),P(!0),F.current=null},600))},children:`Сохранить`}),(0,_.jsx)(r,{tone:`neutral`,variant:`ghost`,disabled:!N&&!j,onClick:()=>{F.current!==null&&(window.clearTimeout(F.current),F.current=null),M(!1),P(!1)},children:`Сбросить`})]}),trailingMeta:j?`Сохраняю изменения`:N?`Изменения записаны`:`Есть несохранённые правки`})})}),(0,_.jsx)(a,{id:`gpui`,label:`Особенности React и GPUI`,description:`В нативном GPUI кластер реализует DsActionCluster из anikin_lab_gpui::prelude. Базовая композиция совпадает, ниже — платформенные отличия.`,children:(0,_.jsx)(h,{label:`Сравнение ActionClusterRecipe и DsActionCluster`,columns:[{label:`Аспект`,kind:`name`,width:`24%`},{label:`React (ActionClusterRecipe)`,kind:`muted`},{label:`GPUI (DsActionCluster)`,kind:`muted`}],rows:v})})]})}export{b as default};