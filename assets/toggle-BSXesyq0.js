import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Co as r,co as i,ia as a,ps as o}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{Fn as s,Ln as c,Wa as l,Wi as u,_r as d,ei as f,et as p,fi as m}from"./index-zicqrgCX.js";var h=e(t(),1),g=n();function _(){let[e,t]=(0,h.useState)(!0);return(0,g.jsxs)(f,{kind:`component`,route:`/components/toggle`,description:`Кнопка с нажатым состоянием: включает режим и остаётся нажатой, пока режим работает.`,usage:(0,g.jsx)(l,{use:[`Режим, который включается и остаётся включённым: перенос строк, показ скрытых.`,`Кнопка-значок с нажатым состоянием в панели инструментов.`],avoid:[{text:`Выбор одного режима из нескольких.`,instead:{href:`/components/toggle-group`,label:`ToggleGroup`}},{text:`Однократное действие.`,instead:{href:`/components/button`,label:`Button`}},{text:`Настройка в форме или списке настроек.`,instead:{href:`/components/switch`,label:`Switch`}}]}),example:(0,g.jsxs)(s,{code:`<Toggle><EditIcon aria-hidden="true" />Правка</Toggle>
<Toggle defaultPressed><InfoIcon aria-hidden="true" />Уведомления</Toggle>
<Toggle variant="outline"><WarningIcon aria-hidden="true" />Только критичные</Toggle>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let edit = DsToggle::new("edit")
    .label("Правка")
    .pressed(false)
    .on_change(|pressed, _window, _cx| {
        let _ = pressed;
    });

let critical = DsToggle::new("critical")
    .label("Только критичные")
    .outline(true)
    .pressed(true)
    .size(DsSize::Sm);`,children:[(0,g.jsx)(c,{caption:`Без рамки`,children:(0,g.jsxs)(a,{children:[(0,g.jsx)(i,{"aria-hidden":`true`}),`Правка`]})}),(0,g.jsx)(c,{caption:`Нажат`,children:(0,g.jsxs)(a,{defaultPressed:!0,children:[(0,g.jsx)(r,{"aria-hidden":`true`}),`Уведомления`]})}),(0,g.jsx)(c,{caption:`С рамкой — outline`,children:(0,g.jsxs)(a,{variant:`outline`,children:[(0,g.jsx)(o,{"aria-hidden":`true`}),`Только критичные`]})})]}),imports:(0,g.jsx)(d,{code:`import { Toggle } from "@chucky23/design-system/react"
import {
  EditIcon,
  InfoIcon,
  WarningIcon,
} from "@chucky23/design-system/icons"`}),api:(0,g.jsx)(p,{items:[{name:`Toggle`,props:[{name:`variant`,type:`"ghost" | "outline"`,defaultValue:`"ghost"`,description:`Вес кнопки.`},{name:`size`,type:`"xs" | "sm" | "md"`,defaultValue:`"sm"`,description:`Высота 20, 24 или 28 px.`},{name:`pressed`,type:`boolean`,description:`Управляемое состояние, вместе с onPressedChange.`},{name:`defaultPressed`,type:`boolean`,defaultValue:`false`,description:`Начальное состояние без управления.`},{name:`onPressedChange`,type:`(pressed: boolean) => void`,description:`Вызывается при смене состояния.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Отключает кнопку.`}]}]}),related:(0,g.jsx)(m,{links:[{href:`/components/toggle-group`,label:`ToggleGroup`,description:`Один выбранный режим из нескольких.`},{href:`/components/button`,label:`Button`,description:`Действие без состояния.`}]}),children:[(0,g.jsx)(u,{id:`sizes`,label:`Размеры`,description:`Размер берут по соседним кнопкам: 20 px в панели над кодом, 24 px в панели инструментов, 28 px в шапке страницы.`,children:(0,g.jsxs)(s,{code:`<Toggle size="xs">Перенос строк</Toggle>
<Toggle size="sm">Показать скрытые</Toggle>
<Toggle size="md">Только мои задачи</Toggle>`,children:[(0,g.jsx)(a,{size:`xs`,children:`Перенос строк`}),(0,g.jsx)(a,{size:`sm`,children:`Показать скрытые`}),(0,g.jsx)(a,{size:`md`,children:`Только мои задачи`})]})}),(0,g.jsx)(u,{id:`controlled`,label:`Управляемое состояние`,description:`Когда режим меняет данные вокруг, например фильтр списка: состояние хранит приложение.`,children:(0,g.jsx)(s,{code:`import { useState } from "react"

function CriticalOnly() {
  const [critical, setCritical] = useState(true)
  return (
    <Toggle variant="outline" pressed={critical} onPressedChange={setCritical}>
      Только критичные
    </Toggle>
  )
}`,children:(0,g.jsx)(a,{variant:`outline`,pressed:e,onPressedChange:t,children:`Только критичные`})})}),(0,g.jsx)(u,{id:`disabled`,label:`Отключённый`,description:`Когда режим сейчас недоступен, но его положение важно видеть.`,children:(0,g.jsxs)(s,{code:`<Toggle disabled>Правка</Toggle>
<Toggle defaultPressed disabled>Уведомления</Toggle>`,children:[(0,g.jsx)(a,{disabled:!0,children:`Правка`}),(0,g.jsx)(a,{defaultPressed:!0,disabled:!0,children:`Уведомления`})]})})]})}export{_ as default};