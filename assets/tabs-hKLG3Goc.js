import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{co as t,lo as n,so as r,uo as i}from"./chunk-TOQQD6WL-Dgp9weOj.js";import{f as a}from"./chunk-AB677L3A-hpTVJeKv.js";import{Ct as o,Ht as s,N as c,Pt as l,gn as u,lt as d,tr as f}from"./index-CZRb4J_a.js";var p=e();function m(){return(0,p.jsxs)(l,{kind:`component`,route:`/components/tabs`,description:`Вкладки переключают панели внутри экрана: обзор, история, настройки. Видна панель активной вкладки.`,usage:(0,p.jsx)(f,{use:[`Несколько панелей одного экрана, из которых видна одна: обзор, история, настройки.`],avoid:[{text:`Режим отображения тех же данных.`,instead:{href:`/components/toggle-group`,label:`ToggleGroup`}},{text:`Второстепенные панели под записью.`,instead:{href:`/components/disclosure-button-group`,label:`DisclosureButtonGroup`}},{text:`Переход между страницами: навигация оболочки.`,instead:{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`}}]}),example:(0,p.jsx)(d,{layout:`block`,code:`<Tabs defaultValue="overview">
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
    });`,children:(0,p.jsxs)(r,{defaultValue:`overview`,children:[(0,p.jsxs)(n,{children:[(0,p.jsx)(i,{value:`overview`,children:`Обзор`}),(0,p.jsx)(i,{value:`timeline`,children:`Хронология`}),(0,p.jsx)(i,{value:`postmortem`,children:`Разбор`})]}),(0,p.jsx)(t,{value:`overview`,children:(0,p.jsx)(a,{children:`Серьёзность, затронутые сервисы и текущий статус.`})}),(0,p.jsx)(t,{value:`timeline`,children:(0,p.jsx)(a,{children:`События от обнаружения до решения.`})}),(0,p.jsx)(t,{value:`postmortem`,children:(0,p.jsx)(a,{children:`Причина, действия и меры предотвращения.`})})]})}),imports:(0,p.jsx)(o,{from:`@chucky23/design-system/react`,names:[`Tabs`,`TabsList`,`TabsTrigger`,`TabsContent`]}),api:(0,p.jsx)(c,{items:[{name:`Tabs`,props:[{name:`defaultValue`,type:`string`,description:`Вкладка, открытая при первом показе.`},{name:`value`,type:`string`,description:`Активная вкладка в управляемом режиме. Работает вместе с onValueChange.`},{name:`onValueChange`,type:`(value, eventDetails) => void`,description:`Вызывается при смене вкладки.`},{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Направление списка вкладок.`}]},{name:`TabsList`,props:[{name:`variant`,type:`"default" | "line"`,defaultValue:`"default"`,description:`В теме Anikin оба варианта выделяют активную вкладку заливкой. Вариант line добавляет рамку под списком. TabsList создаёт TabsIndicator для line, тема скрывает его.`}]},{name:`TabsTrigger`,props:[{name:`value`,type:`string`,required:!0,description:`Связывает кнопку с панелью TabsContent.`}]},{name:`TabsContent`,props:[{name:`value`,type:`string`,required:!0,description:`Панель, которую открывает TabsTrigger с тем же value.`}]}]}),related:(0,p.jsx)(s,{links:[{href:`/components/breadcrumb`,label:`Breadcrumb`,description:`Показывает место страницы в иерархии.`},{href:`/components/toggle-group`,label:`ToggleGroup`,description:`Переключает режим просмотра без панелей.`},{href:`/screens/shell-bars`,label:`Панели оболочки`,description:`Вкладки открытых документов — WorkspaceTabs.`}]}),children:[(0,p.jsx)(u,{id:`line`,label:`Вариант line`,description:`Когда вкладки стоят над блоком внутри страницы, например образец и код. Тонкая рамка проходит под всем списком.`,children:(0,p.jsx)(d,{layout:`block`,code:`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@chucky23/design-system/react"

<Tabs defaultValue="preview">
  <TabsList variant="line">
    <TabsTrigger value="preview">Образец</TabsTrigger>
    <TabsTrigger value="code">Код</TabsTrigger>
  </TabsList>
  <TabsContent value="preview">Компонент в рабочем виде.</TabsContent>
  <TabsContent value="code">Исходный код образца.</TabsContent>
</Tabs>`,children:(0,p.jsxs)(r,{defaultValue:`preview`,children:[(0,p.jsxs)(n,{variant:`line`,children:[(0,p.jsx)(i,{value:`preview`,children:`Образец`}),(0,p.jsx)(i,{value:`code`,children:`Код`})]}),(0,p.jsx)(t,{value:`preview`,children:(0,p.jsx)(a,{children:`Компонент в рабочем виде.`})}),(0,p.jsx)(t,{value:`code`,children:(0,p.jsx)(a,{children:`Исходный код образца.`})})]})})}),(0,p.jsx)(u,{id:`vertical`,label:`Вертикальные вкладки`,description:`Когда разделов много или их названия длинные, например страница настроек проекта.`,children:(0,p.jsx)(d,{layout:`block`,code:`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@chucky23/design-system/react"

<Tabs defaultValue="general" orientation="vertical">
  <TabsList>
    <TabsTrigger value="general">Общие</TabsTrigger>
    <TabsTrigger value="access">Доступ</TabsTrigger>
  </TabsList>
  <TabsContent value="general">Название и описание проекта.</TabsContent>
  <TabsContent value="access">Участники и роли.</TabsContent>
</Tabs>`,children:(0,p.jsxs)(r,{defaultValue:`general`,orientation:`vertical`,children:[(0,p.jsxs)(n,{children:[(0,p.jsx)(i,{value:`general`,children:`Общие`}),(0,p.jsx)(i,{value:`access`,children:`Доступ`})]}),(0,p.jsx)(t,{value:`general`,children:(0,p.jsx)(a,{children:`Название и описание проекта.`})}),(0,p.jsx)(t,{value:`access`,children:(0,p.jsx)(a,{children:`Участники и роли.`})})]})})})]})}export{m as default};