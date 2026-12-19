import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,Wi as n,et as r,mi as i,ni as a,qa as o,vr as s}from"./index-C9Nott8Z.js";var c=e();function l(){return(0,c.jsx)(a,{kind:`component`,route:`/components/scroll-to-top`,description:`Прокрутите журнал на половину высоты панели. В правом нижнем углу появится кнопка возврата к первой записи.`,usage:(0,c.jsx)(o,{use:[`Для длинного списка, к началу которого читателю приходится возвращаться.`],avoid:[{text:`Для прокрутки всей страницы используйте её оболочку.`,instead:{href:`/screens/shell`,label:`WorkspacePage`}}]}),imports:(0,c.jsx)(s,{from:`@chucky23/design-system/react`,names:[`ScrollArea`,`ScrollToTop`]}),example:(0,c.jsx)(t,{code:`import { useState } from "react"

function Journal() {
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null)
  return (
    <div className="relative">
      <ScrollArea ref={setViewport} className="h-48" aria-label="Журнал">
        {Array.from({ length: 40 }, (_, i) => <p key={i}>Запись {i + 1}</p>)}
      </ScrollArea>
      <ScrollToTop viewport={viewport} />
    </div>
  )
}`,gpuiCode:`div().relative().child(div().id("journal").size_full().overflow_y_scroll()
    .track_scroll(&scroll).track_focus(&journal_focus).children(rows))
    .child(DsScrollToTop::new("journal-top", &scroll).return_focus(&journal_focus))`,children:(0,c.jsx)(n,{})}),api:(0,c.jsx)(r,{items:[{name:`ScrollToTop`,props:[{name:`viewport`,type:`HTMLElement | null`,required:!0,description:`Прокручиваемый узел. Передайте его через callback ref.`},{name:`label`,type:`string`,defaultValue:`К началу списка`,description:`Доступное имя кнопки.`}]}]}),related:(0,c.jsx)(i,{links:[{href:`/components/scroll-area`,label:`ScrollArea`,description:`Ограничивает видимую область списка.`}]})})}export{l as default};