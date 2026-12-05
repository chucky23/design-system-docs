import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{_i as t,gi as n,hi as r,vi as i}from"./chunk-PLRC2EL5-BGONCHmR.js";import{Mt as a}from"./chunk-S67SVWVX-COYlsTQH.js";import{$ as o,Cn as s,Ia as c,Ii as l,On as u,ha as d,ii as f,qr as p,ur as m}from"./index-Bc6cUhRK.js";var h=e();function g(){return(0,h.jsxs)(p,{kind:`component`,route:`/components/tabs`,description:`Вкладки переключают панели внутри экрана: обзор, история, настройки. Видна панель активной вкладки.`,usage:(0,h.jsx)(c,{use:[`Несколько панелей одного экрана, из которых видна одна: обзор, история, настройки.`],avoid:[{text:`Режим отображения тех же данных.`,instead:{href:`/components/toggle-group`,label:`ToggleGroup`}},{text:`Второстепенные панели под записью.`,instead:{href:`/components/disclosure-button-group`,label:`DisclosureButtonGroup`}},{text:`Переход между страницами: навигация оболочки.`,instead:{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`}}]}),example:(0,h.jsx)(u,{layout:`block`,code:`<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Обзор</TabsTrigger>
    <TabsTrigger value="timeline">Хронология</TabsTrigger>
    <TabsTrigger value="postmortem">Разбор</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Серьёзность, затронутые сервисы и текущий статус.</TabsContent>
  <TabsContent value="timeline">События от обнаружения до решения.</TabsContent>
  <TabsContent value="postmortem">Причина, действия и меры предотвращения.</TabsContent>
</Tabs>`,gpuiCode:`use anikin_lab_gpui::design_system::{DsTabItem, DsTabs, DsTabsVariant};

let tabs = DsTabs::new("incident-tabs")
    .variant(DsTabsVariant::Fill)
    .with_tab(DsTabItem::new("overview", "Обзор"))
    .with_tab(DsTabItem::new("timeline", "Хронология"))
    .with_tab(DsTabItem::new("postmortem", "Разбор"))
    .active("overview")
    .on_change(|value, _window, _cx| {
        let _ = value;
    });`,children:(0,h.jsxs)(r,{defaultValue:`overview`,children:[(0,h.jsxs)(t,{children:[(0,h.jsx)(i,{value:`overview`,children:`Обзор`}),(0,h.jsx)(i,{value:`timeline`,children:`Хронология`}),(0,h.jsx)(i,{value:`postmortem`,children:`Разбор`})]}),(0,h.jsx)(n,{value:`overview`,children:(0,h.jsx)(a,{children:`Серьёзность, затронутые сервисы и текущий статус.`})}),(0,h.jsx)(n,{value:`timeline`,children:(0,h.jsx)(a,{children:`События от обнаружения до решения.`})}),(0,h.jsx)(n,{value:`postmortem`,children:(0,h.jsx)(a,{children:`Причина, действия и меры предотвращения.`})})]})}),imports:(0,h.jsx)(m,{from:`@chucky23/design-system/react`,names:[`Tabs`,`TabsList`,`TabsTrigger`,`TabsContent`,`EditorTabs`,`TabOverflowMenu`,`reorderEditorTabs`]}),api:(0,h.jsx)(o,{items:[{name:`Tabs`,props:[{name:`defaultValue`,type:`string`,description:`Вкладка, открытая при первом показе.`},{name:`value`,type:`string`,description:`Активная вкладка в управляемом режиме. Работает вместе с onValueChange.`},{name:`onValueChange`,type:`(value, eventDetails) => void`,description:`Вызывается при смене вкладки.`},{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Направление списка вкладок.`},{name:`placement`,type:`"top" | "bottom" | "left"`,defaultValue:`"top"`,description:`Расположение полосы вкладок относительно панели. Вариант left включает вертикальную навигацию стрелками.`},{name:`onTabContextAction`,type:`(detail: TabContextActionDetail) => void`,description:`Правый щелчок по доступной вкладке без смены активной вкладки. Отключённая вкладка молчит.`}]},{name:`TabsList`,props:[{name:`variant`,type:`"default" | "line"`,defaultValue:`"default"`,description:`В теме Anikin оба варианта выделяют активную вкладку заливкой. Вариант line добавляет рамку под списком. TabsList создаёт TabsIndicator для line, тема скрывает его.`}]},{name:`TabsTrigger`,props:[{name:`value`,type:`string`,required:!0,description:`Связывает кнопку с панелью TabsContent.`}]},{name:`TabsContent`,props:[{name:`value`,type:`string`,required:!0,description:`Панель, которую открывает TabsTrigger с тем же value.`}]},{name:`EditorTabs`,props:[{name:`tabs`,type:`readonly EditorTabItem[]`,required:!0,description:`Открытые вкладки редактора со статусами dirty, preview и pinned.`},{name:`activeId`,type:`string`,description:`Идентификатор активной вкладки.`},{name:`onActivate`,type:`(id: string) => void`,description:`Выбор вкладки по щелчку, стрелкам или из меню переполнения.`},{name:`onClose`,type:`(id: string) => void`,description:`Закрытие незакреплённой вкладки.`},{name:`onTogglePin`,type:`(id: string) => void`,description:`Закрепление и открепление вкладки.`},{name:`onReorder`,type:`(tabs: EditorTabItem[]) => void`,description:`Перестановка вкладок с помощью reorderEditorTabs и Alt+←/Alt+→.`},{name:`maxVisible`,type:`number`,description:`Лимит видимых вкладок перед показом TabOverflowMenu.`}]},{name:`TabOverflowMenu`,props:[{name:`tabs`,type:`readonly EditorTabItem[]`,required:!0,description:`Полный список вкладок для выбора при переполнении.`},{name:`activeId`,type:`string`,description:`Текущая активная вкладка.`},{name:`onActivate`,type:`(id: string) => void`,description:`Активация вкладки с возвратом фокуса на триггер.`},{name:`onClose`,type:`(id: string) => void`,description:`Закрытие вкладки прямо из меню.`}]},{name:`reorderEditorTabs`,props:[{name:`tabs`,type:`readonly EditorTabItem[]`,required:!0,description:`Исходный массив вкладок.`},{name:`fromId`,type:`string`,required:!0,description:`Идентификатор переносимой вкладки.`},{name:`toId`,type:`string`,required:!0,description:`Идентификатор целевой вкладки с удержанием закреплённых слева.`}]}]}),related:(0,h.jsx)(f,{links:[{href:`/components/breadcrumb`,label:`Breadcrumb`,description:`Показывает место страницы в иерархии.`},{href:`/components/toggle-group`,label:`ToggleGroup`,description:`Переключает режим просмотра без панелей.`},{href:`/screens/shell-bars`,label:`Панели оболочки`,description:`Вкладки открытых документов — WorkspaceTabs.`}]}),children:[(0,h.jsx)(l,{id:`line`,label:`Вариант line`,description:`Когда вкладки стоят над блоком внутри страницы, например образец и код. Тонкая рамка проходит под всем списком.`,children:(0,h.jsx)(u,{layout:`block`,code:`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@chucky23/design-system/react"

<Tabs defaultValue="preview">
  <TabsList variant="line">
    <TabsTrigger value="preview">Образец</TabsTrigger>
    <TabsTrigger value="code">Код</TabsTrigger>
  </TabsList>
  <TabsContent value="preview">Компонент в рабочем виде.</TabsContent>
  <TabsContent value="code">Исходный код образца.</TabsContent>
</Tabs>`,children:(0,h.jsxs)(r,{defaultValue:`preview`,children:[(0,h.jsxs)(t,{variant:`line`,children:[(0,h.jsx)(i,{value:`preview`,children:`Образец`}),(0,h.jsx)(i,{value:`code`,children:`Код`})]}),(0,h.jsx)(n,{value:`preview`,children:(0,h.jsx)(a,{children:`Компонент в рабочем виде.`})}),(0,h.jsx)(n,{value:`code`,children:(0,h.jsx)(a,{children:`Исходный код образца.`})})]})})}),(0,h.jsx)(l,{id:`vertical`,label:`Вертикальные вкладки`,description:`Когда разделов много или их названия длинные, например страница настроек проекта.`,children:(0,h.jsx)(u,{layout:`block`,code:`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@chucky23/design-system/react"

<Tabs defaultValue="general" orientation="vertical">
  <TabsList>
    <TabsTrigger value="general">Общие</TabsTrigger>
    <TabsTrigger value="access">Доступ</TabsTrigger>
  </TabsList>
  <TabsContent value="general">Название и описание проекта.</TabsContent>
  <TabsContent value="access">Участники и роли.</TabsContent>
</Tabs>`,children:(0,h.jsxs)(r,{defaultValue:`general`,orientation:`vertical`,children:[(0,h.jsxs)(t,{children:[(0,h.jsx)(i,{value:`general`,children:`Общие`}),(0,h.jsx)(i,{value:`access`,children:`Доступ`})]}),(0,h.jsx)(n,{value:`general`,children:(0,h.jsx)(a,{children:`Название и описание проекта.`})}),(0,h.jsx)(n,{value:`access`,children:(0,h.jsx)(a,{children:`Участники и роли.`})})]})})}),(0,h.jsx)(l,{id:`placement-context`,label:`Размещение и контекстное действие`,description:`Размещение left переключает список на вертикальные стрелки с пропуском отключённых вкладок, а правый щелчок передаёт контекстное действие без смены активной вкладки.`,children:(0,h.jsx)(u,{fragment:!0,layout:`block`,code:`<Tabs value={value} onValueChange={setValue} placement="left" onTabContextAction={(detail) => setLastContext(detail)}>
  <TabsList>
    <TabsTrigger value="a">Вкладка A</TabsTrigger>
    <TabsTrigger value="b" disabled>Вкладка B</TabsTrigger>
    <TabsTrigger value="c">Вкладка C</TabsTrigger>
  </TabsList>
  <TabsContent value="a">Панель A</TabsContent>
  <TabsContent value="c">Панель C</TabsContent>
</Tabs>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let tabs = DsTabs::new("left-tabs")
    .placement(DsTabsPlacement::Left)
    .with_tab(DsTabItem::new("a", "Вкладка A"))
    .with_tab(DsTabItem::new("b", "Вкладка B").disabled(true))
    .with_tab(DsTabItem::new("c", "Вкладка C"))
    .active("a")
    .on_tab_context(|value, point, _window, _cx| {
        let _ = (value, point);
    });`,children:(0,h.jsx)(d,{})})}),(0,h.jsx)(l,{id:`editor-tabs`,label:`Вкладки редактора и переполнение`,description:`EditorTabs поддерживает закрытие, закрепление, перестановку и статусы dirty и preview, а TabOverflowMenu открывает полный список при нехватке ширины.`,children:(0,h.jsx)(u,{fragment:!0,layout:`block`,code:`<EditorTabs
  tabs={tabs}
  activeId={activeId}
  maxVisible={3}
  onActivate={setActiveId}
  onClose={handleClose}
  onTogglePin={handlePin}
  onReorder={setTabs}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let editor = DsEditorTabs::new("doc-editor-tabs")
    .tabs(vec![
        DsEditorTab::new("spec", "spec.md").pinned(true),
        DsEditorTab::new("tokens", "tokens.json").dirty(true),
        DsEditorTab::new("preview", "README.md").preview(true),
    ])
    .active("tokens")
    .max_visible(2);`,children:(0,h.jsx)(s,{})})})]})}export{g as default};