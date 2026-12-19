import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ai as t,Mi as n,ji as r,ki as i}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{Ft as a}from"./chunk-C3GUITPO-D03fdxoB.js";import{An as o,Fn as s,Ki as c,Ta as l,et as u,mi as d,ni as f,qa as p,vr as m,ya as h}from"./index-C9Nott8Z.js";var g=e();function _(){return(0,g.jsxs)(f,{kind:`component`,route:`/components/tabs`,description:`Вкладки переключают панели на одном экране. Свяжи каждую кнопку с панелью по общему значению value.`,usage:(0,g.jsx)(p,{use:[`Покажи обзор инцидента, хронологию и разбор по очереди, сохранив контекст инцидента.`],avoid:[{text:`Режим отображения тех же данных.`,instead:{href:`/components/toggle-group`,label:`ToggleGroup`}},{text:`Второстепенные панели под записью.`,instead:{href:`/components/disclosure-button-group`,label:`DisclosureButtonGroup`}},{text:`Переход между страницами.`,instead:{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`}}]}),example:(0,g.jsx)(s,{layout:`block`,code:`import { Body, Tabs, TabsContent, TabsList, TabsTrigger } from "@chucky23/design-system/react"

<Tabs defaultValue="overview">
  <TabsList aria-label="Инцидент">
    <TabsTrigger value="overview">Обзор</TabsTrigger>
    <TabsTrigger value="timeline">Хронология</TabsTrigger>
    <TabsTrigger value="postmortem">Разбор</TabsTrigger>
  </TabsList>
  <TabsContent value="overview"><Body>Поиск снова работает. Сбой затронул 12 проектов.</Body></TabsContent>
  <TabsContent value="timeline"><Body>В 10:15 поиск перестал отвечать. В 10:42 команда восстановила индекс.</Body></TabsContent>
  <TabsContent value="postmortem"><Body>Индекс переполнился. Команда добавила оповещение о нехватке места.</Body></TabsContent>
</Tabs>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

// В render представления с полем active: String.
let view = cx.entity();
let tabs = DsTabs::new("incident")
    .with_tab(DsTabItem::new("overview", "Обзор"))
    .with_tab(DsTabItem::new("timeline", "Хронология"))
    .with_tab(DsTabItem::new("postmortem", "Разбор"))
    .with_content(DsTabsContent::new("overview", "Поиск снова работает. Сбой затронул 12 проектов."))
    .with_content(DsTabsContent::new("timeline", "В 10:15 поиск перестал отвечать. В 10:42 команда восстановила индекс."))
    .with_content(DsTabsContent::new("postmortem", "Индекс переполнился. Команда добавила оповещение о нехватке места."))
    .active(self.active.clone())
    .on_change(move |value, _, cx| {
        view.update(cx, |this, cx| {
            this.active = value.to_owned();
            cx.notify();
        });
    });`,children:(0,g.jsxs)(i,{defaultValue:`overview`,children:[(0,g.jsxs)(r,{"aria-label":`Инцидент`,children:[(0,g.jsx)(n,{value:`overview`,children:`Обзор`}),(0,g.jsx)(n,{value:`timeline`,children:`Хронология`}),(0,g.jsx)(n,{value:`postmortem`,children:`Разбор`})]}),(0,g.jsx)(t,{value:`overview`,children:(0,g.jsx)(a,{children:`Поиск снова работает. Сбой затронул 12 проектов.`})}),(0,g.jsx)(t,{value:`timeline`,children:(0,g.jsx)(a,{children:`В 10:15 поиск перестал отвечать. В 10:42 команда восстановила индекс.`})}),(0,g.jsx)(t,{value:`postmortem`,children:(0,g.jsx)(a,{children:`Индекс переполнился. Команда добавила оповещение о нехватке места.`})})]})}),imports:(0,g.jsx)(m,{from:`@chucky23/design-system/react`,names:[`Tabs`,`TabsList`,`TabsTrigger`,`TabsContent`,`EditorTabs`,`TabOverflowMenu`,`reorderEditorTabs`]}),api:(0,g.jsx)(u,{items:[{name:`Tabs`,props:[{name:`defaultValue`,type:`TabsProps['value']`,defaultValue:`0`,description:`Начальный выбор. Укажи значение доступной вкладки.`},{name:`value`,type:`TabsProps['value']`,description:`Активная вкладка в управляемом режиме. Работает вместе с onValueChange.`},{name:`onValueChange`,type:`TabsProps['onValueChange']`,description:`Вызывается при смене вкладки.`},{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Направление списка вкладок.`},{name:`placement`,type:`"top" | "bottom" | "left"`,defaultValue:`"top"`,description:`Расположение полосы вкладок относительно панели. Вариант left включает вертикальную навигацию стрелками.`},{name:`onTabContextAction`,type:`(detail: TabContextActionDetail) => void`,description:`Правый щелчок по доступной вкладке без смены активной вкладки. Передаёт value в виде строки и координаты x и y относительно окна.`}]},{name:`TabsList`,props:[{name:`aria-label`,type:`string`,description:`Назови группу вкладок или свяжи её с заголовком через aria-labelledby.`},{name:`activateOnFocus`,type:`boolean`,defaultValue:`true`,description:`Открывать панель при переходе стрелками. Отключи, если загрузка занимает время.`},{name:`loopFocus`,type:`boolean`,defaultValue:`true`,description:`Переходить с последней кнопки на первую и обратно.`},{name:`variant`,type:`"default" | "line"`,defaultValue:`"default"`,description:`В теме Anikin оба варианта выделяют активную вкладку заливкой без краевой линии. Вариант line добавляет рамку под списком.`}]},{name:`TabsTrigger`,props:[{name:`value`,type:`TabsProps['value']`,required:!0,description:`Уникальное значение вкладки в группе.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Исключает вкладку из выбора и навигации стрелками.`}]},{name:`TabsContent`,props:[{name:`value`,type:`TabsProps['value']`,required:!0,description:`Значение соответствующей кнопки.`},{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Оставляет скрытую панель в DOM, чтобы сохранить локальное состояние.`}]},{name:`TabsIndicator`,props:[{name:`className`,type:`string`,description:`Скрытый индикатор оставлен для совместимости. Выбор показывает заливка кнопки.`}]},{name:`EditorTabItem`,props:[{name:`id`,type:`string`,required:!0,description:`Уникальный идентификатор файла.`},{name:`label`,type:`string`,required:!0,description:`Имя файла в полосе и меню.`},{name:`pinned`,type:`boolean`,defaultValue:`false`,description:`Закрепляет вкладку в начале и запрещает закрытие.`},{name:`dirty`,type:`boolean`,defaultValue:`false`,description:`Показывает точку рядом с именем файла. За сохранение отвечает приложение.`},{name:`preview`,type:`boolean`,defaultValue:`false`,description:`Выделяет курсивом имя файла в режиме предпросмотра.`},{name:`closable`,type:`boolean`,defaultValue:`true`,description:`Разрешает закрытие при наличии onClose.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Отключает действия с файлом.`}]},{name:`EditorTabs`,props:[{name:`tabs`,type:`readonly EditorTabItem[]`,required:!0,description:`Открытые вкладки редактора со статусами dirty, preview и pinned.`},{name:`activeId`,type:`string`,description:`Идентификатор активной вкладки.`},{name:`onActivate`,type:`(id: string) => void`,description:`Выбор вкладки по щелчку, стрелкам или из меню переполнения.`},{name:`onClose`,type:`(id: string) => void`,description:`Закрытие незакреплённой вкладки.`},{name:`onTogglePin`,type:`(id: string) => void`,description:`Закрепление и открепление вкладки.`},{name:`onReorder`,type:`(tabs: EditorTabItem[]) => void`,description:`Перестановка вкладок с помощью reorderEditorTabs и Alt+←/Alt+→.`},{name:`ariaLabel`,type:`string`,defaultValue:`Вкладки редактора`,description:`Доступное имя списка файлов.`},{name:`showOverflowMenu`,type:`boolean`,defaultValue:`true`,description:`При false все файлы доступны прокруткой, даже если задан maxVisible.`},{name:`maxVisible`,type:`number`,description:`Число мест в полосе, включая активную вкладку. Без лимита меню доступно для любого непустого списка.`}]},{name:`TabOverflowMenu`,props:[{name:`className`,type:`string`,description:`Класс для размещения кнопки меню.`},{name:`ariaLabel`,type:`string`,defaultValue:`Все вкладки`,description:`Доступное имя кнопки и меню.`},{name:`tabs`,type:`readonly EditorTabItem[]`,required:!0,description:`Полный список вкладок для выбора при переполнении.`},{name:`activeId`,type:`string`,description:`Текущая активная вкладка.`},{name:`onActivate`,type:`(id: string) => void`,description:`Выбор файла с возвратом фокуса на кнопку меню.`},{name:`onClose`,type:`(id: string) => void`,description:`Закрытие вкладки прямо из меню.`}]},{name:`reorderEditorTabs`,props:[{name:`tabs`,type:`readonly EditorTabItem[]`,required:!0,description:`Функция возвращает новый массив EditorTabItem[] и не изменяет исходный.`},{name:`fromId`,type:`string`,required:!0,description:`Идентификатор переносимой вкладки.`},{name:`toId`,type:`string`,required:!0,description:`Идентификатор целевой вкладки с удержанием закреплённых слева.`}]}]}),related:(0,g.jsx)(d,{links:[{href:`/components/breadcrumb`,label:`Breadcrumb`,description:`Показывает место страницы в иерархии.`},{href:`/components/toggle-group`,label:`ToggleGroup`,description:`Переключает режим просмотра без панелей.`},{href:`/screens/shell-bars`,label:`Панели оболочки`,description:`Вкладки открытых документов — WorkspaceTabs.`}]}),children:[(0,g.jsx)(c,{id:`line`,label:`Линия под списком и ручной выбор`,description:`Рамка отделяет список от панели. Попробуй выбрать вкладку стрелкой и нажать Enter. В этом примере фокус и выбор разделены.`,children:(0,g.jsx)(s,{layout:`block`,code:`import { Body, Tabs, TabsContent, TabsList, TabsTrigger } from "@chucky23/design-system/react"

<Tabs defaultValue="preview">
  <TabsList variant="line" aria-label="Представление" activateOnFocus={false}>
    <TabsTrigger value="preview">Образец</TabsTrigger>
    <TabsTrigger value="code">Код</TabsTrigger>
  </TabsList>
  <TabsContent value="preview"><Body>Компонент в рабочем виде.</Body></TabsContent>
  <TabsContent value="code"><Body>Исходный код образца.</Body></TabsContent>
</Tabs>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

// В render представления с полем active: String.
let view = cx.entity();
let tabs = DsTabs::new("preview")
    .variant(DsTabsVariant::Underline)
    .with_tab(DsTabItem::new("preview", "Образец"))
    .with_tab(DsTabItem::new("code", "Код"))
    .with_content(DsTabsContent::new("preview", "Компонент в рабочем виде."))
    .with_content(DsTabsContent::new("code", "Исходный код образца."))
    .active(self.active.clone())
    .on_change(move |value, _, cx| {
        view.update(cx, |this, cx| {
            this.active = value.to_owned();
            cx.notify();
        });
    });`,children:(0,g.jsxs)(i,{defaultValue:`preview`,children:[(0,g.jsxs)(r,{variant:`line`,"aria-label":`Представление`,activateOnFocus:!1,children:[(0,g.jsx)(n,{value:`preview`,children:`Образец`}),(0,g.jsx)(n,{value:`code`,children:`Код`})]}),(0,g.jsx)(t,{value:`preview`,children:(0,g.jsx)(a,{children:`Компонент в рабочем виде.`})}),(0,g.jsx)(t,{value:`code`,children:(0,g.jsx)(a,{children:`Исходный код образца.`})})]})})}),(0,g.jsx)(c,{id:`vertical`,label:`Вертикальные вкладки`,description:`Поставь список слева, если в панели настроек осталось место для содержимого. Стрелки вверх и вниз переключают разделы.`,children:(0,g.jsx)(s,{layout:`block`,code:`import { Body, Tabs, TabsContent, TabsList, TabsTrigger } from "@chucky23/design-system/react"

<Tabs defaultValue="general" orientation="vertical">
  <TabsList aria-label="Настройки проекта">
    <TabsTrigger value="general">Общие</TabsTrigger>
    <TabsTrigger value="access">Доступ</TabsTrigger>
  </TabsList>
  <TabsContent value="general"><Body>Проект «Атлас» хранит карты городов.</Body></TabsContent>
  <TabsContent value="access"><Body>Редактировать карты могут 6 участников.</Body></TabsContent>
</Tabs>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

// В render представления с полем active: String.
let view = cx.entity();
let tabs = DsTabs::new("settings")
    .placement(DsTabsPlacement::Left)
    .with_tab(DsTabItem::new("general", "Общие"))
    .with_tab(DsTabItem::new("access", "Доступ"))
    .with_content(DsTabsContent::new("general", "Проект «Атлас» хранит карты городов."))
    .with_content(DsTabsContent::new("access", "Редактировать карты могут 6 участников."))
    .active(self.active.clone())
    .on_change(move |value, _, cx| {
        view.update(cx, |this, cx| {
            this.active = value.to_owned();
            cx.notify();
        });
    });`,children:(0,g.jsxs)(i,{defaultValue:`general`,orientation:`vertical`,children:[(0,g.jsxs)(r,{"aria-label":`Настройки проекта`,children:[(0,g.jsx)(n,{value:`general`,children:`Общие`}),(0,g.jsx)(n,{value:`access`,children:`Доступ`})]}),(0,g.jsx)(t,{value:`general`,children:(0,g.jsx)(a,{children:`Проект «Атлас» хранит карты городов.`})}),(0,g.jsx)(t,{value:`access`,children:(0,g.jsx)(a,{children:`Редактировать карты могут 6 участников.`})})]})})}),(0,g.jsx)(c,{id:`bottom`,label:`Вкладки под панелью`,description:`Поставь список под результатами запуска. При нехватке места прокрути полосу или перейди к последней вкладке клавишей End.`,children:(0,g.jsx)(s,{layout:`block`,code:`import { Body, Tabs, TabsContent, TabsList, TabsTrigger } from "@chucky23/design-system/react"

<Tabs defaultValue="log" placement="bottom">
  <TabsList aria-label="Результаты сборки">
    <TabsTrigger value="log">Журнал сборки проекта</TabsTrigger>
    <TabsTrigger value="warnings">Предупреждения компилятора</TabsTrigger>
  </TabsList>
  <TabsContent value="log"><Body>Сборка завершена за 12 секунд.</Body></TabsContent>
  <TabsContent value="warnings"><Body>В файле main.rs остался неиспользуемый импорт.</Body></TabsContent>
</Tabs>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

// В render представления с полем active: String.
let view = cx.entity();
let tabs = DsTabs::new("build")
    .placement(DsTabsPlacement::Bottom)
    .with_tab(DsTabItem::new("log", "Журнал сборки проекта"))
    .with_tab(DsTabItem::new("warnings", "Предупреждения компилятора"))
    .with_content(DsTabsContent::new("log", "Сборка завершена за 12 секунд."))
    .with_content(DsTabsContent::new("warnings", "В файле main.rs остался неиспользуемый импорт."))
    .active(self.active.clone())
    .on_change(move |value, _, cx| {
        view.update(cx, |this, cx| {
            this.active = value.to_owned();
            cx.notify();
        });
    });`,children:(0,g.jsxs)(i,{defaultValue:`log`,placement:`bottom`,children:[(0,g.jsxs)(r,{"aria-label":`Результаты сборки`,children:[(0,g.jsx)(n,{value:`log`,children:`Журнал сборки проекта`}),(0,g.jsx)(n,{value:`warnings`,children:`Предупреждения компилятора`})]}),(0,g.jsx)(t,{value:`log`,children:(0,g.jsx)(a,{children:`Сборка завершена за 12 секунд.`})}),(0,g.jsx)(t,{value:`warnings`,children:(0,g.jsx)(a,{children:`В файле main.rs остался неиспользуемый импорт.`})})]})})}),(0,g.jsx)(c,{id:`placement-context`,label:`Размещение и контекстное действие`,description:`Нажми ↓ в разделе A. Фокус перейдёт сразу к разделу C. Щёлкни правой кнопкой по A, чтобы увидеть его идентификатор и координаты без смены панели.`,children:(0,g.jsx)(s,{layout:`block`,code:`import { useState } from "react"
import { Badge, Tabs, TabsContent, TabsList, TabsTrigger, type TabContextActionDetail } from "@chucky23/design-system/react"

export function ReportTabs() {
  const [active, setActive] = useState("a")
  const [contextLog, setContextLog] = useState("нет")

  const handleContext = (detail: TabContextActionDetail) => {
    setContextLog(\`\${detail.value}@\${Math.round(detail.x)},\${Math.round(detail.y)}\`)
  }

  return (
    <div className="flex flex-col gap-3">
      <Tabs
        placement="left"
        value={active}
        onValueChange={(next) => setActive(String(next))}
        onTabContextAction={handleContext}
      >
        <TabsList aria-label="Разделы отчёта">
          <TabsTrigger value="a">Раздел A</TabsTrigger>
          <TabsTrigger value="b" disabled>
            Раздел B
          </TabsTrigger>
          <TabsTrigger value="c">Раздел C</TabsTrigger>
        </TabsList>
        <TabsContent value="a">За неделю пришло 18 обращений.</TabsContent>
        <TabsContent value="c">Команда закрыла 15 обращений.</TabsContent>
      </Tabs>
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline">
          Активна: {active}
        </Badge>
        <Badge variant="outline">
          Контекст: {contextLog}
        </Badge>
      </div>
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

// В render представления с полем active: String.
let view = cx.entity();
let tabs = DsTabs::new("report")
    .placement(DsTabsPlacement::Left)
    .with_tab(DsTabItem::new("a", "Раздел A"))
    .with_tab(DsTabItem::new("b", "Раздел B").disabled(true))
    .with_tab(DsTabItem::new("c", "Раздел C"))
    .with_content(DsTabsContent::new("a", "За неделю пришло 18 обращений."))
    .with_content(DsTabsContent::new("c", "Команда закрыла 15 обращений."))
    .on_tab_context(|value, point, _, _| println!("{value} @ {point:?}"))
    .active(self.active.clone())
    .on_change(move |value, _, cx| {
        view.update(cx, |this, cx| {
            this.active = value.to_owned();
            cx.notify();
        });
    });`,children:(0,g.jsx)(l,{})})}),(0,g.jsx)(c,{id:`editor-tabs`,label:`Вкладки редактора и переполнение`,description:`В полосе видны три файла. Открой «Все вкладки» и выбери tokens.json. Он займёт последнее видимое место. Точка отмечает несохранённые изменения, курсив обозначает предпросмотр.`,children:(0,g.jsx)(s,{layout:`block`,code:`import { useState } from "react"
import { Badge, Button, EditorTabs, type EditorTabItem } from "@chucky23/design-system/react"

const initialFiles: EditorTabItem[] = [
  { id: "main", label: "main.rs", pinned: true },
  { id: "tabs", label: "tabs.tsx", dirty: true },
  { id: "readme", label: "README.md", preview: true },
  { id: "tokens", label: "tokens.json" },
]

export function FileTabs() {
  const [tabs, setTabs] = useState(initialFiles)
  const [activeId, setActiveId] = useState("tabs")

  const handleClose = (id: string) => {
    const next = tabs.filter((tab) => tab.id !== id)
    if (activeId === id) {
      const index = tabs.findIndex((tab) => tab.id === id)
      setActiveId(next[index]?.id ?? next[index - 1]?.id ?? "")
    }
    setTabs(next)
  }

  const handleTogglePin = (id: string) => {
    const next = tabs.map((tab) => tab.id === id ? { ...tab, pinned: !tab.pinned } : tab)
    setTabs([...next.filter((tab) => tab.pinned), ...next.filter((tab) => !tab.pinned)])
  }

  return (
    <div className="flex min-w-0 flex-col gap-2">
      {tabs.length > 0 && (
        <EditorTabs
          tabs={tabs}
          activeId={activeId}
          maxVisible={3}
          onActivate={setActiveId}
          onClose={handleClose}
          onTogglePin={handleTogglePin}
          onReorder={setTabs}
        />
      )}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline">
          {tabs.length ? \`Файл: \${tabs.find((tab) => tab.id === activeId)?.label}\` : "Нет открытых файлов"}
        </Badge>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setTabs(initialFiles)
            setActiveId("tabs")
          }}
        >
          Восстановить вкладки
        </Button>
      </div>
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

// В render представления с полями active: String и overflow_open: bool.
let selection = cx.entity();
let menu = cx.entity();
let editor = DsEditorTabs::new("doc-editor-tabs")
    .tabs([
        DsEditorTab::new("main", "main.rs").pinned(true),
        DsEditorTab::new("tabs", "tabs.tsx").dirty(true),
        DsEditorTab::new("readme", "README.md").preview(true),
        DsEditorTab::new("tokens", "tokens.json"),
    ])
    .active(self.active.clone())
    .max_visible(3)
    .overflow_open(self.overflow_open)
    .on_overflow_open_change(move |open, _, cx| {
        menu.update(cx, |this, cx| {
            this.overflow_open = open;
            cx.notify();
        });
    })
    .on_activate(move |id, _, cx| {
        selection.update(cx, |this, cx| {
            this.active = id;
            this.overflow_open = false;
            cx.notify();
        });
    });`,children:(0,g.jsx)(o,{})})}),(0,g.jsx)(c,{id:`keyboard`,label:`Клавиатура в React`,children:(0,g.jsx)(h,{label:`Управление вкладками`,columns:[{label:`Клавиши`,kind:`name`,width:`32%`},{label:`Действие`,kind:`muted`}],rows:[[`← и → или ↑ и ↓`,`Перейти к соседней доступной вкладке по направлению списка.`],[`Home и End`,`Перейти к первой или последней доступной вкладке.`],[`Enter или пробел`,`Открыть панель при ручном выборе.`],[`Alt + ← или Alt + →`,`Переместить файл в пределах своей группы закрепления при заданном onReorder.`],[`Delete`,`Закрыть файл, если это разрешено и задан onClose.`],[`↑ и ↓ в меню`,`Перейти к другому файлу. Нажми Enter для выбора или Escape для отмены.`]]})}),(0,g.jsxs)(c,{id:`gpui`,label:`Управление в GPUI`,children:[(0,g.jsx)(a,{children:`Храни выбранный идентификатор в поле active представления. При создании задай ему значение первой доступной вкладки, а в примере с файлами выбери «tabs». В on_change обнови его и вызови cx.notify(). Передай новое значение в active при следующей отрисовке. Вариант Underline подчёркивает выбор, а line в React отделяет весь список от панели.`}),(0,g.jsx)(a,{children:`В примере DsEditorTabs показаны выбор файла и управление меню. Для закрытия, закрепления и перестановки храни список файлов в представлении и обновляй его в on_close, on_toggle_pin и on_reorder. Встроенное меню можно использовать отдельно как DsTabOverflowMenu.`})]})]})}export{_ as default};