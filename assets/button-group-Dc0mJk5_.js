import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Ga as r,No as i,Oa as a,a as o,ci as s,eo as c,ho as l,li as u,m as d,nr as f,qo as p,qt as m,r as h,t as g}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{Ov as _,cn as v,ln as y,un as b}from"./chunk-C3GUITPO-D03fdxoB.js";import{Ea as x,Fn as S,Ki as C,et as w,fa as T,mi as E,ni as D,qa as O,vr as k,vs as A,yi as j}from"./index-C2krkJy9.js";var M=e(t(),1),N=n(),P=[{value:`all`,label:`Везде`},{value:`tasks`,label:`Задачи`},{value:`docs`,label:`Документы`}],F=`import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  IconButton,
} from "@chucky23/design-system/react"
import { ChevronDownIcon } from "@chucky23/design-system/icons"

<ButtonGroup aria-label="Действия сохранения">
  <Button tone="neutral" variant="outline" onClick={() => {}}>Сохранить</Button>
  <ButtonGroupSeparator />
  <DropdownMenu>
    <DropdownMenuTrigger
      render={
        <IconButton label="Варианты сохранения" variant="outline">
          <ChevronDownIcon />
        </IconButton>
      }
    />
    <DropdownMenuContent align="end">
      <DropdownMenuItem onClick={() => {}}>Сохранить как копию</DropdownMenuItem>
      <DropdownMenuItem onClick={() => {}}>Сохранить всё</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</ButtonGroup>`,I=`use anikin_lab_gpui::prelude::*;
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
    );`,L=`import { ButtonGroup, ButtonGroupText, IconButton } from "@chucky23/design-system/react"
import { AddIcon, MinusIcon } from "@chucky23/design-system/icons"

<ButtonGroup aria-label="Компактный масштаб">
  <IconButton label="Уменьшить" size="xs" variant="outline"><MinusIcon /></IconButton>
  <ButtonGroupText size="xs">100%</ButtonGroupText>
  <IconButton label="Увеличить" size="xs" variant="outline"><AddIcon /></IconButton>
</ButtonGroup>

<ButtonGroup aria-label="Стандартный масштаб">
  <IconButton label="Уменьшить" size="sm" variant="outline"><MinusIcon /></IconButton>
  <ButtonGroupText size="sm">100%</ButtonGroupText>
  <IconButton label="Увеличить" size="sm" variant="outline"><AddIcon /></IconButton>
</ButtonGroup>

<ButtonGroup aria-label="Крупный масштаб">
  <IconButton label="Уменьшить" size="md" variant="outline"><MinusIcon /></IconButton>
  <ButtonGroupText size="md">100%</ButtonGroupText>
  <IconButton label="Увеличить" size="md" variant="outline"><AddIcon /></IconButton>
</ButtonGroup>`,R=`use anikin_lab_gpui::prelude::*;
use gpui::ParentElement as _;

let zoom_md = DsButtonGroup::new()
    .id("zoom-md")
    .accessibility_label("Масштаб")
    .child(DsIconButton::new("zoom-out", IconName::Minus).size(DsSize::Md).variant(DsButtonVariant::Outline).accessibility_label("Уменьшить"))
    .child(DsButtonGroupText::new("100%").size(DsSize::Md))
    .child(DsIconButton::new("zoom-in", IconName::Plus).size(DsSize::Md).variant(DsButtonVariant::Outline).accessibility_label("Увеличить"));`,z=`import { useState, type Dispatch, type SetStateAction } from "react"
import { ButtonGroup, ButtonGroupText, IconButton, Input, Select } from "@chucky23/design-system/react"
import { CopyIcon, FilterIcon, SearchIcon } from "@chucky23/design-system/icons"
import { inputWidthVariants } from "@chucky23/design-system/variants/input-width"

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
        <Input
          className={inputWidthVariants({ kind: "key-long" })}
          placeholder="Найти по ключу или названию"
          aria-label="Запрос"
        />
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
}`,B=`use anikin_lab_gpui::prelude::*;
use gpui::ParentElement as _;

let host = DsButtonGroup::new()
    .id("server-host")
    .accessibility_label("Адрес сервера")
    .child(DsButtonGroupText::new("https://").mono(true))
    .child(DsButton::new("host-open").label("docs.anikin.lab").variant(DsButtonVariant::Outline))
    .child(
        DsIconButton::new("host-copy", IconName::Copy)
            .variant(DsButtonVariant::Outline)
            .accessibility_label("Скопировать адрес"),
    );`,V=`import { useState, type Dispatch, type SetStateAction } from "react"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, IconButton } from "@chucky23/design-system/react"
import { AddIcon, MinusIcon } from "@chucky23/design-system/icons"

function ZoomStack() {
  const [zoom, setZoom] = useState(100)
  return (
    <ButtonGroup orientation="vertical" aria-label="Масштаб холста">
      <IconButton label="Увеличить" variant="outline" onClick={() => setZoom((z) => Math.min(200, z + 10))}>
        <AddIcon />
      </IconButton>
      <ButtonGroupSeparator />
      <ButtonGroupText>{zoom}%</ButtonGroupText>
      <ButtonGroupSeparator />
      <IconButton label="Уменьшить" variant="outline" onClick={() => setZoom((z) => Math.max(50, z - 10))}>
        <MinusIcon />
      </IconButton>
    </ButtonGroup>
  )
}`,H=`use anikin_lab_gpui::prelude::*;
use gpui::ParentElement as _;

let zoom_stack = DsButtonGroup::new()
    .id("canvas-zoom")
    .orientation(DsButtonGroupOrientation::Vertical)
    .accessibility_label("Масштаб холста")
    .child(DsIconButton::new("zoom-in", IconName::Plus).variant(DsButtonVariant::Outline).accessibility_label("Увеличить"))
    .child(DsButtonGroupSeparator::new())
    .child(DsButtonGroupText::new("100%"))
    .child(DsButtonGroupSeparator::new())
    .child(DsIconButton::new("zoom-out", IconName::Minus).variant(DsButtonVariant::Outline).accessibility_label("Уменьшить"));`,U=`import { SplitButton } from "@chucky23/design-system/react"

<SplitButton
  label="Сохранить"
  shortcut="Meta+S"
  onClick={save}
  items={[
    { id: "copy", label: "Сохранить как копию", onSelect: saveCopy },
    { id: "export", label: "Экспортировать PDF", onSelect: exportPdf },
  ]}
/>`,W=`use anikin_lab_gpui::prelude::{DsMenu, DsMenuItem, DsSplitButton};

let menu = DsMenu::new("save-menu")
    .item(DsMenuItem::new("copy", "Сохранить как копию"))
    .item(DsMenuItem::new("export", "Экспортировать PDF"));

let split = DsSplitButton::new("save-split", "Сохранить", menu)
    .shortcut("secondary-s")
    .on_click(|_, _, _| {});`,G=[{name:`ButtonGroup`,props:[{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Направление стыковки соседних контролов.`},{name:`role`,type:`string`,defaultValue:`"group"`,description:`ARIA-роль контейнера. Для доступного имени добавь aria-label.`},{name:`className`,type:`string`,description:`Место группы в раскладке: внешние отступы, ширина, позиция во flex и grid.`}]},{name:`ButtonGroupSeparator`,props:[{name:`orientation`,type:`"horizontal" | "vertical"`,description:`Явная ориентация линии 1 px; по умолчанию перпендикулярна ориентации группы.`},{name:`className`,type:`string`,description:`Дополнительные классы раскладки для разделителя.`}]},{name:`ButtonGroupText`,props:[{name:`size`,type:`"xs" | "sm" | "default" | "md"`,defaultValue:`"default"`,description:`Высота текстового сегмента по шкале контролов: xs 20 px, sm и default 24 px, md 28 px. Без явного size следует DensityProvider.`},{name:`className`,type:`string`,description:`Дополнительные классы раскладки для сегмента.`}]}];function K(e,t){return(0,N.jsx)(S,{title:`Действия сохранения`,resizablePreview:!0,code:F,gpuiCode:I,children:(0,N.jsxs)(T,{gap:`sm`,className:`items-center`,children:[(0,N.jsxs)(v,{"aria-label":`Действия сохранения`,children:[(0,N.jsx)(s,{tone:`neutral`,variant:`outline`,onClick:()=>t(`Сохранено`),children:`Сохранить`}),(0,N.jsx)(y,{}),(0,N.jsxs)(g,{children:[(0,N.jsx)(d,{render:(0,N.jsx)(u,{label:`Варианты сохранения`,variant:`outline`,children:(0,N.jsx)(r,{})})}),(0,N.jsxs)(h,{align:`end`,children:[(0,N.jsx)(o,{onClick:()=>t(`Сохранено как копия`),children:`Сохранить как копию`}),(0,N.jsx)(o,{onClick:()=>t(`Сохранены все вкладки`),children:`Сохранить всё`})]})]})]}),(0,N.jsx)(x,{as:`span`,tone:`muted`,children:e})]})})}function q(){return(0,N.jsx)(C,{id:`sizes`,label:`Размеры`,description:`Все элементы внутри группы — кнопки, IconButton и ButtonGroupText — используют общую шкалу 20, 24 и 28 px. Без явного size высота наследуется из DensityProvider.`,children:(0,N.jsxs)(S,{code:L,gpuiCode:R,children:[(0,N.jsxs)(v,{"aria-label":`Компактный масштаб`,children:[(0,N.jsx)(u,{label:`Уменьшить масштаб xs`,size:`xs`,variant:`outline`,children:(0,N.jsx)(i,{})}),(0,N.jsx)(b,{size:`xs`,children:`100%`}),(0,N.jsx)(u,{label:`Увеличить масштаб xs`,size:`xs`,variant:`outline`,children:(0,N.jsx)(a,{})})]}),(0,N.jsxs)(v,{"aria-label":`Стандартный масштаб`,children:[(0,N.jsx)(u,{label:`Уменьшить масштаб sm`,size:`sm`,variant:`outline`,children:(0,N.jsx)(i,{})}),(0,N.jsx)(b,{size:`sm`,children:`100%`}),(0,N.jsx)(u,{label:`Увеличить масштаб sm`,size:`sm`,variant:`outline`,children:(0,N.jsx)(a,{})})]}),(0,N.jsxs)(v,{"aria-label":`Крупный масштаб`,children:[(0,N.jsx)(u,{label:`Уменьшить масштаб md`,size:`md`,variant:`outline`,children:(0,N.jsx)(i,{})}),(0,N.jsx)(b,{size:`md`,children:`100%`}),(0,N.jsx)(u,{label:`Увеличить масштаб md`,size:`md`,variant:`outline`,children:(0,N.jsx)(a,{})})]})]})})}function J(e,t){return(0,N.jsx)(C,{id:`mixed`,label:`Стыковка с Input, Select и текстовой надставкой`,description:`Соседние элементы теряют внутренние скругления и перекрывают общую рамку без удвоения; активный элемент при фокусе или наведении поднимается выше соседей.`,children:(0,N.jsx)(S,{layout:`block`,resizablePreview:!0,code:z,gpuiCode:B,children:(0,N.jsxs)(T,{gap:`lg`,className:`min-h-44 items-center justify-start p-4 pb-16`,children:[(0,N.jsxs)(v,{"aria-label":`Поиск с областью`,children:[(0,N.jsx)(m,{ariaLabel:`Область поиска`,value:e,onValueChange:t,options:P}),(0,N.jsx)(f,{className:A({kind:`key-long`}),placeholder:`Найти по ключу или названию`,"aria-label":`Запрос`}),(0,N.jsx)(u,{label:`Искать`,variant:`outline`,children:(0,N.jsx)(p,{})}),(0,N.jsx)(u,{label:`Фильтры`,variant:`outline`,children:(0,N.jsx)(l,{})})]}),(0,N.jsxs)(v,{"aria-label":`Адрес сервера`,children:[(0,N.jsx)(b,{children:`https://`}),(0,N.jsx)(f,{defaultValue:`docs.anikin.lab`,"aria-label":`Домен`,mono:!0}),(0,N.jsx)(u,{label:`Скопировать адрес`,variant:`outline`,children:(0,N.jsx)(c,{})})]})]})})})}function Y(e,t){return(0,N.jsx)(C,{id:`vertical`,label:`Вертикальная ориентация`,description:`Подходит для плавающих инструментов масштаба на холсте: orientation='vertical' стыкует контролы по вертикали и поворачивает ButtonGroupSeparator горизонтально.`,children:(0,N.jsx)(S,{code:V,gpuiCode:H,children:(0,N.jsxs)(v,{orientation:`vertical`,"aria-label":`Масштаб холста`,children:[(0,N.jsx)(u,{label:`Увеличить`,variant:`outline`,onClick:()=>t(e=>Math.min(200,e+10)),children:(0,N.jsx)(a,{})}),(0,N.jsx)(y,{}),(0,N.jsxs)(b,{children:[e,`%`]}),(0,N.jsx)(y,{}),(0,N.jsx)(u,{label:`Уменьшить`,variant:`outline`,onClick:()=>t(e=>Math.max(50,e-10)),children:(0,N.jsx)(i,{})})]})})})}function X(e){return(0,N.jsx)(C,{id:`split-button`,label:`Составная кнопка с меню: SplitButton`,description:`Независимое основное действие и раскрываемое меню вариантов с раздельными disabled / menuDisabled, стабильной шириной при loading и возвратом фокуса по Escape.`,children:(0,N.jsx)(S,{fragment:!0,code:U,gpuiCode:W,children:(0,N.jsxs)(T,{gap:`sm`,className:`items-center p-4`,children:[(0,N.jsx)(_,{label:`Сохранить`,loading:e.splitLoading,disabled:e.splitMainDisabled,onClick:()=>e.setSplitLog(`Выполнено основное действие: Сохранить`),items:[{id:`copy`,label:`Сохранить как копию`,onSelect:()=>e.setSplitLog(`Выбрано в меню: Сохранить как копию`)},{id:`export`,label:`Экспортировать PDF`,onSelect:()=>e.setSplitLog(`Выбрано в меню: Экспортировать PDF`)}]}),(0,N.jsxs)(j,{align:`center`,children:[(0,N.jsx)(s,{size:`xs`,tone:`neutral`,variant:`outline`,onClick:()=>e.setSplitLoading(e=>!e),children:e.splitLoading?`Снять loading`:`Включить loading`}),(0,N.jsx)(s,{size:`xs`,tone:`neutral`,variant:`outline`,onClick:()=>e.setSplitMainDisabled(e=>!e),children:e.splitMainDisabled?`Включить основную`:`Отключить основную`})]}),(0,N.jsx)(x,{as:`span`,tone:`muted`,"data-testid":`split-button-log`,children:e.splitLog})]})})})}function Z(){let[e,t]=(0,M.useState)(`Нажми «Сохранить» или открой меню вариантов.`),[n,r]=(0,M.useState)(`all`),[i,a]=(0,M.useState)(100),[o,s]=(0,M.useState)(!1),[c,l]=(0,M.useState)(!1),[u,d]=(0,M.useState)(`Нажми основную кнопку или открой меню вариантов.`);return(0,N.jsxs)(D,{kind:`component`,route:`/components/button-group`,description:`Стыкует разнородные контролы — кнопки, IconButton, поля Input, Select, текстовые надставки и разделители — в единую полосу с общими скруглениями 4 px и без двойных рамок.`,usage:(0,N.jsx)(O,{use:[`Составная команда: основная кнопка плюс кнопка раскрытия меню вариантов (split button).`,`Поле ввода с состыкованным выбором области поиска, префиксом или кнопкой запуска.`,`Компактный блок шагового изменения значения или вертикальный стек инструментов на холсте.`],avoid:[{text:`Выбор одного или нескольких режимов из равноправного набора.`,instead:{href:`/components/toggle-group`,label:`ToggleGroup`}},{text:`Независимые действия панели с промежутком между кнопками.`,instead:{href:`/recipes/action-cluster`,label:`ActionClusterRecipe`}}]}),example:K(e,t),imports:(0,N.jsx)(k,{from:`@chucky23/design-system/react`,names:[`ButtonGroup`,`ButtonGroupSeparator`,`ButtonGroupText`]}),api:(0,N.jsx)(w,{items:G}),related:(0,N.jsx)(E,{links:[{href:`/components/button`,label:`Button`,description:`Кнопки и IconButton, входящие в группу.`},{href:`/components/toggle-group`,label:`ToggleGroup`,description:`Сегментированный выбор активного режима.`},{href:`/components/input`,label:`Input`,description:`Однострочное поле ввода.`},{href:`/components/select`,label:`Select`,description:`Выбор варианта из списка.`}]}),children:[q(),J(n,r),Y(i,a),X({splitLoading:o,setSplitLoading:s,splitMainDisabled:c,setSplitMainDisabled:l,splitLog:u,setSplitLog:d})]})}export{Z as default};