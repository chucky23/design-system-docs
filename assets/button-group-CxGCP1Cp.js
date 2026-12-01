import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Ft as r,Gn as i,Ir as a,Ki as o,Lr as s,Na as c,Ya as l,la as u,so as d,va as f}from"./chunk-PZGEDZXQ-CRNDQzG1.js";import{an as p,nv as m,on as h,sn as g}from"./chunk-PFQMYMZI-DLteYh4V.js";import{Dn as _,Gr as v,Pa as y,Pi as b,Q as x,cr as S,ea as C,ma as w,ni as T,si as E}from"./index-Duso4UOL.js";var D=e(t(),1),O=n(),k=[{value:`all`,label:`Везде`},{value:`tasks`,label:`Задачи`},{value:`docs`,label:`Документы`}];function A(){let[e,t]=(0,D.useState)(`all`),[n,A]=(0,D.useState)(100),[j,M]=(0,D.useState)(!1),[N,P]=(0,D.useState)(!1),[F,I]=(0,D.useState)(`Нажми основную кнопку или открой меню вариантов.`);return(0,O.jsxs)(v,{kind:`component`,route:`/components/button-group`,description:`Стыкует разнородные контролы — кнопки, IconButton, поля Input, Select, текстовые надставки и разделители — в единую полосу с общими скруглениями 4 px и без двойных рамок.`,usage:(0,O.jsx)(y,{use:[`Составная команда: основная кнопка плюс кнопка раскрытия меню вариантов (split button).`,`Поле ввода с состыкованным выбором области поиска, префиксом или кнопкой запуска.`,`Компактный блок шагового изменения значения или вертикальный стек инструментов на холсте.`],avoid:[{text:`Выбор одного или нескольких режимов из равноправного набора.`,instead:{href:`/components/toggle-group`,label:`ToggleGroup`}},{text:`Независимые действия панели с промежутком между кнопками.`,instead:{href:`/recipes/action-cluster`,label:`ActionClusterRecipe`}}]}),example:(0,O.jsx)(_,{resizablePreview:!0,code:`<ButtonGroup aria-label="Действия сохранения">
  <Button tone="neutral" variant="outline">Сохранить</Button>
  <ButtonGroupSeparator />
  <IconButton label="Варианты сохранения" variant="outline">
    <ChevronDownIcon />
  </IconButton>
</ButtonGroup>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::ParentElement as _;

let group = DsButtonGroup::new()
    .id("save-actions")
    .orientation(DsButtonGroupOrientation::Horizontal)
    .accessibility_label("Действия сохранения")
    .child(DsButton::new("save").label("Сохранить").variant(DsButtonVariant::Outline))
    .child(DsButtonGroupSeparator::new())
    .child(
        DsIconButton::new("save-more", IconName::ChevronDown)
            .variant(DsButtonVariant::Outline)
            .accessibility_label("Варианты сохранения"),
    );`,children:(0,O.jsxs)(p,{"aria-label":`Действия сохранения`,children:[(0,O.jsx)(a,{tone:`neutral`,variant:`outline`,children:`Сохранить`}),(0,O.jsx)(h,{}),(0,O.jsx)(s,{label:`Варианты сохранения`,variant:`outline`,children:(0,O.jsx)(u,{})})]})}),imports:(0,O.jsx)(S,{code:`import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  IconButton,
  Input,
  Select,
} from "@chucky23/design-system/react"
import { AddIcon, ChevronDownIcon, CopyIcon, FilterIcon, MinusIcon, SearchIcon } from "@chucky23/design-system/icons"`}),api:(0,O.jsx)(x,{items:[{name:`ButtonGroup`,props:[{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Направление стыковки соседних контролов.`},{name:`role`,type:`string`,defaultValue:`"group"`,description:`ARIA-роль контейнера. Для доступного имени добавь aria-label.`}]},{name:`ButtonGroupSeparator`,props:[{name:`orientation`,type:`"horizontal" | "vertical"`,description:`Явная ориентация линии 1 px; по умолчанию перпендикулярна ориентации группы.`}]},{name:`ButtonGroupText`,props:[{name:`size`,type:`"sm" | "default" | "md"`,defaultValue:`"default"`,description:`Высота текстового сегмента по шкале контролов: 20, 24 или 28 px.`}]}]}),related:(0,O.jsx)(T,{links:[{href:`/components/button`,label:`Button`,description:`Кнопки и IconButton, входящие в группу.`},{href:`/components/toggle-group`,label:`ToggleGroup`,description:`Сегментированный выбор активного режима.`},{href:`/components/input`,label:`Input`,description:`Однострочное поле ввода.`},{href:`/components/select`,label:`Select`,description:`Выбор варианта из списка.`}]}),children:[(0,O.jsx)(b,{id:`mixed`,label:`Стыковка с Input, Select и текстовой надставкой`,description:`Соседние элементы теряют внутренние скругления и перекрывают общую рамку без удвоения; активный элемент при фокусе или наведении поднимается выше соседей.`,children:(0,O.jsx)(_,{layout:`block`,resizablePreview:!0,code:`import { useState } from "react"

function SearchGroup() {
  const [scope, setScope] = useState("all")
  return (
    <>
      <ButtonGroup aria-label="Поиск с областью">
        <Select
          ariaLabel="Область поиска"
          value={scope}
          onValueChange={setScope}
          options={[
            { value: "all", label: "Везде" },
            { value: "tasks", label: "Задачи" },
            { value: "docs", label: "Документы" },
          ]}
        />
        <Input className="w-60!" placeholder="Найти по ключу или названию" aria-label="Запрос" />
        <IconButton label="Искать" variant="outline"><SearchIcon /></IconButton>
        <IconButton label="Фильтры" variant="outline"><FilterIcon /></IconButton>
      </ButtonGroup>

      <ButtonGroup aria-label="Адрес сервера">
        <ButtonGroupText>https://</ButtonGroupText>
        <Input defaultValue="docs.anikin.lab" aria-label="Домен" mono />
        <IconButton label="Скопировать адрес" variant="outline"><CopyIcon /></IconButton>
      </ButtonGroup>
    </>
  )
}`,children:(0,O.jsxs)(C,{gap:`sm`,className:`items-center p-4`,children:[(0,O.jsxs)(p,{"aria-label":`Поиск с областью`,children:[(0,O.jsx)(r,{ariaLabel:`Область поиска`,value:e,onValueChange:t,options:k}),(0,O.jsx)(i,{className:`w-60!`,placeholder:`Найти по ключу или названию`,"aria-label":`Запрос`}),(0,O.jsx)(s,{label:`Искать`,variant:`outline`,children:(0,O.jsx)(d,{})}),(0,O.jsx)(s,{label:`Фильтры`,variant:`outline`,children:(0,O.jsx)(c,{})})]}),(0,O.jsxs)(p,{"aria-label":`Адрес сервера`,children:[(0,O.jsx)(g,{children:`https://`}),(0,O.jsx)(i,{defaultValue:`docs.anikin.lab`,"aria-label":`Домен`,mono:!0}),(0,O.jsx)(s,{label:`Скопировать адрес`,variant:`outline`,children:(0,O.jsx)(f,{})})]})]})})}),(0,O.jsx)(b,{id:`vertical`,label:`Вертикальная ориентация`,description:`Подходит для плавающих инструментов масштаба на холсте: orientation='vertical' стыкует контролы по вертикали и поворачивает ButtonGroupSeparator горизонтально.`,children:(0,O.jsx)(_,{code:`import { useState } from "react"

function ZoomStack() {
  const [zoom, setZoom] = useState(100)
  return (
    <ButtonGroup orientation="vertical" aria-label="Масштаб холста">
      <IconButton label="Увеличить" variant="outline" onClick={() => setZoom((z) => Math.min(200, z + 10))}>
        <AddIcon />
      </IconButton>
      <ButtonGroupText>{zoom}%</ButtonGroupText>
      <IconButton label="Уменьшить" variant="outline" onClick={() => setZoom((z) => Math.max(50, z - 10))}>
        <MinusIcon />
      </IconButton>
    </ButtonGroup>
  )
}`,children:(0,O.jsxs)(p,{orientation:`vertical`,"aria-label":`Масштаб холста`,children:[(0,O.jsx)(s,{label:`Увеличить`,variant:`outline`,onClick:()=>A(e=>Math.min(200,e+10)),children:(0,O.jsx)(o,{})}),(0,O.jsxs)(g,{children:[n,`%`]}),(0,O.jsx)(s,{label:`Уменьшить`,variant:`outline`,onClick:()=>A(e=>Math.max(50,e-10)),children:(0,O.jsx)(l,{})})]})})}),(0,O.jsx)(b,{id:`split-button`,label:`Составная кнопка с меню: SplitButton`,description:`Независимое основное действие и раскрываемое меню вариантов с раздельными disabled / menuDisabled, стабильной шириной при loading и возвратом фокуса по Escape.`,children:(0,O.jsx)(_,{fragment:!0,code:`import { SplitButton } from "@chucky23/design-system/react"

<SplitButton
  label="Сохранить"
  shortcut="Meta+S"
  onClick={save}
  items={[
    { id: "copy", label: "Сохранить как копию", onSelect: saveCopy },
    { id: "export", label: "Экспортировать PDF", onSelect: exportPdf },
  ]}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsMenu, DsMenuItem, DsSplitButton};

let menu = DsMenu::new("save-menu")
    .item(DsMenuItem::new("copy", "Сохранить как копию"))
    .item(DsMenuItem::new("export", "Экспортировать PDF"));

let split = DsSplitButton::new("save-split", "Сохранить", menu)
    .shortcut("secondary-s")
    .on_click(|_, _, _| {});`,children:(0,O.jsxs)(C,{gap:`sm`,className:`items-center p-4`,children:[(0,O.jsx)(m,{label:`Сохранить`,loading:j,disabled:N,onClick:()=>I(`Выполнено основное действие: Сохранить`),items:[{id:`copy`,label:`Сохранить как копию`,onSelect:()=>I(`Выбрано в меню: Сохранить как копию`)},{id:`export`,label:`Экспортировать PDF`,onSelect:()=>I(`Выбрано в меню: Экспортировать PDF`)}]}),(0,O.jsxs)(E,{align:`center`,children:[(0,O.jsx)(a,{size:`xs`,tone:`neutral`,variant:`outline`,onClick:()=>M(e=>!e),children:j?`Снять loading`:`Включить loading`}),(0,O.jsx)(a,{size:`xs`,tone:`neutral`,variant:`outline`,onClick:()=>P(e=>!e),children:N?`Включить основную`:`Отключить основную`})]}),(0,O.jsx)(w,{as:`span`,tone:`muted`,"data-testid":`split-button-log`,children:F})]})})})]})}export{A as default};