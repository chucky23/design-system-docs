import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Ft as r,Ka as i,Sa as a,Xr as o,Yr as s,a as c,aa as l,co as u,ir as d,ja as f,m as p,r as m,t as h,xo as g}from"./chunk-PZGEDZXQ-q0OQ8wnO.js";import{an as _,nv as v,on as y,sn as b}from"./chunk-AOYWLETM-D1gMLydD.js";import{$ as x,Fa as S,Fi as C,Kr as w,On as T,ci as E,ha as D,lr as O,ri as k,ta as A}from"./index-Dfj1zuQd.js";var j=e(t(),1),M=n(),N=[{value:`all`,label:`Везде`},{value:`tasks`,label:`Задачи`},{value:`docs`,label:`Документы`}];function P(){let[e,t]=(0,j.useState)(`all`),[n,P]=(0,j.useState)(100),[F,I]=(0,j.useState)(!1),[L,R]=(0,j.useState)(!1),[z,B]=(0,j.useState)(`Нажми основную кнопку или открой меню вариантов.`);return(0,M.jsxs)(w,{kind:`component`,route:`/components/button-group`,description:`Стыкует разнородные контролы — кнопки, IconButton, поля Input, Select, текстовые надставки и разделители — в единую полосу с общими скруглениями 4 px и без двойных рамок.`,usage:(0,M.jsx)(S,{use:[`Составная команда: основная кнопка плюс кнопка раскрытия меню вариантов (split button).`,`Поле ввода с состыкованным выбором области поиска, префиксом или кнопкой запуска.`,`Компактный блок шагового изменения значения или вертикальный стек инструментов на холсте.`],avoid:[{text:`Выбор одного или нескольких режимов из равноправного набора.`,instead:{href:`/components/toggle-group`,label:`ToggleGroup`}},{text:`Независимые действия панели с промежутком между кнопками.`,instead:{href:`/recipes/action-cluster`,label:`ActionClusterRecipe`}}]}),example:(0,M.jsx)(T,{resizablePreview:!0,code:`<ButtonGroup aria-label="Действия сохранения">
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
    );`,children:(0,M.jsxs)(_,{"aria-label":`Действия сохранения`,children:[(0,M.jsx)(s,{tone:`neutral`,variant:`outline`,onClick:()=>B(`Сохранено`),children:`Сохранить`}),(0,M.jsx)(y,{}),(0,M.jsxs)(h,{children:[(0,M.jsx)(p,{render:(0,M.jsx)(o,{label:`Варианты сохранения`,variant:`outline`,children:(0,M.jsx)(a,{})})}),(0,M.jsxs)(m,{align:`end`,children:[(0,M.jsx)(c,{onClick:()=>B(`Сохранено как копия`),children:`Сохранить как копию`}),(0,M.jsx)(c,{onClick:()=>B(`Сохранены все вкладки`),children:`Сохранить всё`})]})]})]})}),imports:(0,M.jsx)(O,{code:`import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  IconButton,
  Input,
  Select,
} from "@chucky23/design-system/react"
import { AddIcon, ChevronDownIcon, CopyIcon, FilterIcon, MinusIcon, SearchIcon } from "@chucky23/design-system/icons"`}),api:(0,M.jsx)(x,{items:[{name:`ButtonGroup`,props:[{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Направление стыковки соседних контролов.`},{name:`role`,type:`string`,defaultValue:`"group"`,description:`ARIA-роль контейнера. Для доступного имени добавь aria-label.`}]},{name:`ButtonGroupSeparator`,props:[{name:`orientation`,type:`"horizontal" | "vertical"`,description:`Явная ориентация линии 1 px; по умолчанию перпендикулярна ориентации группы.`}]},{name:`ButtonGroupText`,props:[{name:`size`,type:`"sm" | "default" | "md"`,defaultValue:`"default"`,description:`Высота текстового сегмента по шкале контролов: 20, 24 или 28 px.`}]}]}),related:(0,M.jsx)(k,{links:[{href:`/components/button`,label:`Button`,description:`Кнопки и IconButton, входящие в группу.`},{href:`/components/toggle-group`,label:`ToggleGroup`,description:`Сегментированный выбор активного режима.`},{href:`/components/input`,label:`Input`,description:`Однострочное поле ввода.`},{href:`/components/select`,label:`Select`,description:`Выбор варианта из списка.`}]}),children:[(0,M.jsx)(C,{id:`mixed`,label:`Стыковка с Input, Select и текстовой надставкой`,description:`Соседние элементы теряют внутренние скругления и перекрывают общую рамку без удвоения; активный элемент при фокусе или наведении поднимается выше соседей.`,children:(0,M.jsx)(T,{layout:`block`,resizablePreview:!0,code:`import { useState } from "react"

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
}`,children:(0,M.jsxs)(A,{gap:`lg`,className:`min-h-44 items-center justify-start p-4 pb-16`,children:[(0,M.jsxs)(_,{"aria-label":`Поиск с областью`,children:[(0,M.jsx)(r,{ariaLabel:`Область поиска`,value:e,onValueChange:t,options:N}),(0,M.jsx)(d,{className:`w-60!`,placeholder:`Найти по ключу или названию`,"aria-label":`Запрос`}),(0,M.jsx)(o,{label:`Искать`,variant:`outline`,children:(0,M.jsx)(g,{})}),(0,M.jsx)(o,{label:`Фильтры`,variant:`outline`,children:(0,M.jsx)(i,{})})]}),(0,M.jsxs)(_,{"aria-label":`Адрес сервера`,children:[(0,M.jsx)(b,{children:`https://`}),(0,M.jsx)(d,{defaultValue:`docs.anikin.lab`,"aria-label":`Домен`,mono:!0}),(0,M.jsx)(o,{label:`Скопировать адрес`,variant:`outline`,children:(0,M.jsx)(f,{})})]})]})})}),(0,M.jsx)(C,{id:`vertical`,label:`Вертикальная ориентация`,description:`Подходит для плавающих инструментов масштаба на холсте: orientation='vertical' стыкует контролы по вертикали и поворачивает ButtonGroupSeparator горизонтально.`,children:(0,M.jsx)(T,{code:`import { useState } from "react"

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
}`,children:(0,M.jsxs)(_,{orientation:`vertical`,"aria-label":`Масштаб холста`,children:[(0,M.jsx)(o,{label:`Увеличить`,variant:`outline`,onClick:()=>P(e=>Math.min(200,e+10)),children:(0,M.jsx)(l,{})}),(0,M.jsxs)(b,{children:[n,`%`]}),(0,M.jsx)(o,{label:`Уменьшить`,variant:`outline`,onClick:()=>P(e=>Math.max(50,e-10)),children:(0,M.jsx)(u,{})})]})})}),(0,M.jsx)(C,{id:`split-button`,label:`Составная кнопка с меню: SplitButton`,description:`Независимое основное действие и раскрываемое меню вариантов с раздельными disabled / menuDisabled, стабильной шириной при loading и возвратом фокуса по Escape.`,children:(0,M.jsx)(T,{fragment:!0,code:`import { SplitButton } from "@chucky23/design-system/react"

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
    .on_click(|_, _, _| {});`,children:(0,M.jsxs)(A,{gap:`sm`,className:`items-center p-4`,children:[(0,M.jsx)(v,{label:`Сохранить`,loading:F,disabled:L,onClick:()=>B(`Выполнено основное действие: Сохранить`),items:[{id:`copy`,label:`Сохранить как копию`,onSelect:()=>B(`Выбрано в меню: Сохранить как копию`)},{id:`export`,label:`Экспортировать PDF`,onSelect:()=>B(`Выбрано в меню: Экспортировать PDF`)}]}),(0,M.jsxs)(E,{align:`center`,children:[(0,M.jsx)(s,{size:`xs`,tone:`neutral`,variant:`outline`,onClick:()=>I(e=>!e),children:F?`Снять loading`:`Включить loading`}),(0,M.jsx)(s,{size:`xs`,tone:`neutral`,variant:`outline`,onClick:()=>R(e=>!e),children:L?`Включить основную`:`Отключить основную`})]}),(0,M.jsx)(D,{as:`span`,tone:`muted`,"data-testid":`split-button-log`,children:z})]})})})]})}export{P as default};