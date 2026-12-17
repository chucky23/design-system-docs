import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{ci as r,nr as i}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{Vs as a}from"./chunk-7G5QIKRF-C6bEEIH8.js";import{Fn as o,Wa as s,Wi as c,_r as l,ei as u,et as d,fi as f,rt as p,tr as m,ua as h}from"./index-CxmXYwmG.js";var g=e(t(),1),_=n(),v=`import { useRef, useState } from "react"
import { Button, FocusScope, Input } from "@chucky23/design-system/react"

function FilterPanel() {
  const trigger = useRef<HTMLButtonElement>(null)
  const [panelOpen, setPanelOpen] = useState(false)
  const close = () => setPanelOpen(false)

  return (
    <>
      <Button ref={trigger} aria-expanded={panelOpen} onClick={() => setPanelOpen(true)}>
        Настроить фильтр
      </Button>
      {panelOpen && (
        <FocusScope role="group" aria-label="Фильтр задач" returnFocusRef={trigger} onEscape={close}>
          <Input aria-label="Название задачи" />
          <Button onClick={close}>Закрыть фильтр</Button>
        </FocusScope>
      )}
    </>
  )
}`;function y(){let e=(0,g.useRef)(null),t=(0,g.useRef)(null),[n,y]=(0,g.useState)(!1),[b,x]=(0,g.useState)(!1),S=()=>{x(!1),y(!1)},C=()=>x(!1);return(0,_.jsxs)(u,{kind:`component`,route:`/components/focus-scope`,description:`Циклический обход по Tab и Shift+Tab внутри временной немодальной панели.`,usage:(0,_.jsx)(s,{use:[`Временная панель с явным входом, Escape и кнопкой закрытия. При открытии фокус переходит на первый доступный контрол.`],avoid:[{text:`Модальное окно с блокировкой остального интерфейса.`,instead:{href:`/components/dialog`,label:`Dialog`}}]}),example:(0,_.jsx)(o,{layout:`stack`,code:v,children:(0,_.jsxs)(h,{children:[(0,_.jsx)(r,{ref:e,"aria-expanded":n,variant:`outline`,onClick:()=>y(!0),children:`Настроить фильтр`}),n&&(0,_.jsx)(a,{role:`group`,"aria-label":`Фильтр задач`,returnFocusRef:e,onEscape:S,children:(0,_.jsxs)(h,{children:[(0,_.jsx)(i,{"aria-label":`Название задачи`}),(0,_.jsx)(r,{ref:t,"aria-expanded":b,variant:`outline`,onClick:()=>x(!0),children:`Дополнительный фильтр`}),b&&(0,_.jsx)(a,{role:`group`,"aria-label":`Дополнительный фильтр`,returnFocusRef:t,onEscape:C,children:(0,_.jsxs)(h,{children:[(0,_.jsx)(i,{"aria-label":`Имя исполнителя`}),(0,_.jsx)(r,{variant:`outline`,onClick:C,children:`Закрыть дополнительный фильтр`})]})}),(0,_.jsx)(r,{variant:`outline`,onClick:S,children:`Закрыть фильтр`})]})})]})}),imports:(0,_.jsx)(l,{from:`@chucky23/design-system/react`,names:[`FocusScope`,`FocusRing`,`Dialog`,`Input`]}),api:(0,_.jsx)(d,{items:[{name:`FocusScope`,props:[{name:`returnFocusRef`,type:`RefObject<HTMLElement | null>`,description:`Ссылка на конкретную кнопку открытия. Scope запоминает её при монтировании и возвращает фокус при закрытии из области.`},{name:`onEscape`,type:`() => void`,description:`Сними панель с отображения. Вложенная панель первой обрабатывает Escape, если фокус находится внутри неё.`},{name:`role`,type:`AriaRole`,description:`Для группы контролов передай group.`},{name:`aria-label`,type:`string`,description:`Дай группе имя. Если рядом есть заголовок, свяжи его с группой через aria-labelledby.`}]},{name:`FocusRing`,props:[{name:`within`,type:`boolean`,defaultValue:`false`,description:`Показывать кольцо 1 px var(--ring) со смещением 1 px, когда клавиатурный фокус попадает на любого потомка.`},{name:`radius`,type:`"sm" | "md" | "lg"`,defaultValue:`"md"`,description:`Радиус кольца: sm 2 px, md 4 px, lg 8 px.`}]}]}),related:(0,_.jsx)(f,{links:[{href:`/components/dialog`,label:`Dialog`,description:`Модальное окно для формы или короткой задачи.`}]}),children:[(0,_.jsx)(c,{id:`autofocus`,label:`Автофокус и возврат фокуса: Autofocus`,description:`Открой диалог с клавиатуры и сразу печатай: символы попадают в целевое поле без Tab. После закрытия по Escape фокус возвращается на исходный триггер.`,children:(0,_.jsx)(o,{layout:`block`,code:`import { useRef } from "react"
import { Button, Dialog, DialogBody, DialogContent, DialogTrigger, Input } from "@chucky23/design-system/react"

function QuickDialog() {
  const inputRef = useRef<HTMLInputElement>(null)
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Открыть диалог</DialogTrigger>
      <DialogContent initialFocus={inputRef} size="sm">
        <DialogBody>
          <Input ref={inputRef} autoFocus aria-label="Название записи" />
        </DialogBody>
      </DialogContent>
    </Dialog>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let dialog = DsDialog::new("quick-input", "Быстрый ввод")
    .initial_focus(input_focus.clone());
DsDialogHost::mount(dialog, trigger_focus.clone(), window, cx);
// Или отдельно для любой области: ds_autofocus(&input_focus, window);`,children:(0,_.jsx)(p,{})})}),(0,_.jsx)(c,{id:`focus-visible`,label:`Кольцо клавиатурного фокуса: FocusVisible`,description:`Нажимай Tab: кольцо 1 px var(--ring) со смещением 1 px переходит между элементами FocusRing, Button и Input и исчезает при уходе фокуса в обеих темах.`,children:(0,_.jsx)(o,{layout:`block`,code:`import { Button, FocusRing, Input } from "@chucky23/design-system/react"

<FocusRing tabIndex={0} role="button">Элемент A</FocusRing>
<FocusRing tabIndex={0} role="button">Элемент B</FocusRing>
<Button variant="outline">Кнопка</Button>
<Input aria-label="Поле" />`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, InteractiveElement as _};

div()
    .track_focus(&item_focus)
    .tab_stop(true)
    .ds_focus_visible_ring(&item_focus, window, cx)`,children:(0,_.jsx)(m,{})})})]})}export{y as default};