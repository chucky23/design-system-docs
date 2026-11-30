import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{fi as r,za as i}from"./chunk-TOQQD6WL-Dgp9weOj.js";import{W as a}from"./chunk-AB677L3A-hpTVJeKv.js";import{Ct as o,Ht as s,N as c,Pn as l,Pt as u,lt as d,tr as f}from"./index-BnIMcdRg.js";var p=e(t(),1),m=n(),h=`import { useRef, useState } from "react"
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
}`;function g(){let e=(0,p.useRef)(null),t=(0,p.useRef)(null),[n,g]=(0,p.useState)(!1),[_,v]=(0,p.useState)(!1),y=()=>{v(!1),g(!1)},b=()=>v(!1);return(0,m.jsx)(u,{kind:`component`,route:`/components/focus-scope`,description:`Циклический обход по Tab и Shift+Tab внутри временной немодальной панели.`,usage:(0,m.jsx)(f,{use:[`Временная панель с явным входом, Escape и кнопкой закрытия. При открытии фокус переходит на первый доступный контрол.`],avoid:[{text:`Модальное окно с блокировкой остального интерфейса.`,instead:{href:`/components/dialog`,label:`Dialog`}}]}),example:(0,m.jsx)(d,{layout:`stack`,code:h,children:(0,m.jsxs)(l,{children:[(0,m.jsx)(i,{ref:e,"aria-expanded":n,variant:`outline`,onClick:()=>g(!0),children:`Настроить фильтр`}),n&&(0,m.jsx)(a,{role:`group`,"aria-label":`Фильтр задач`,returnFocusRef:e,onEscape:y,children:(0,m.jsxs)(l,{children:[(0,m.jsx)(r,{"aria-label":`Название задачи`}),(0,m.jsx)(i,{ref:t,"aria-expanded":_,variant:`outline`,onClick:()=>v(!0),children:`Дополнительный фильтр`}),_&&(0,m.jsx)(a,{role:`group`,"aria-label":`Дополнительный фильтр`,returnFocusRef:t,onEscape:b,children:(0,m.jsxs)(l,{children:[(0,m.jsx)(r,{"aria-label":`Имя исполнителя`}),(0,m.jsx)(i,{variant:`outline`,onClick:b,children:`Закрыть дополнительный фильтр`})]})}),(0,m.jsx)(i,{variant:`outline`,onClick:y,children:`Закрыть фильтр`})]})})]})}),imports:(0,m.jsx)(o,{from:`@chucky23/design-system/react`,names:[`FocusScope`]}),api:(0,m.jsx)(c,{items:[{name:`FocusScope`,props:[{name:`returnFocusRef`,type:`RefObject<HTMLElement | null>`,description:`Ссылка на конкретную кнопку открытия. Scope запоминает её при монтировании и возвращает фокус при закрытии из области.`},{name:`onEscape`,type:`() => void`,description:`Сними панель с отображения. Вложенная панель первой обрабатывает Escape, если фокус находится внутри неё.`},{name:`role`,type:`AriaRole`,description:`Для группы контролов передай group.`},{name:`aria-label`,type:`string`,description:`Дай группе имя. Если рядом есть заголовок, свяжи его с группой через aria-labelledby.`}]}]}),related:(0,m.jsx)(s,{links:[{href:`/components/dialog`,label:`Dialog`,description:`Модальное окно для формы или короткой задачи.`}]})})}export{g as default};