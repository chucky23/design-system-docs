import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{bv as t}from"./chunk-PFQMYMZI-DLteYh4V.js";import{Dn as n,Gr as r,Pa as i,Q as a,at as o,cr as s,ma as c,ni as l}from"./index-DgBZnAAY.js";var u=e(),d=[`Today`,`Yesterday`,`Earlier`],f=Array.from({length:8},(e,t)=>`Line ${String(t+1).padStart(2,`0`)} · quiet content that scrolls`);function p(){return(0,u.jsx)(r,{kind:`component`,route:`/components/sticky-header`,description:`При прокрутке заголовок группы остаётся у верхнего края. Следующий заголовок вытесняет его, когда группа заканчивается.`,usage:(0,u.jsx)(i,{use:[`Для журнала или списка с последовательными группами. Помести секции вплотную в одну вертикальную область прокрутки и дай ей доступное имя.`],avoid:[]}),example:(0,u.jsx)(n,{layout:`block`,code:`const groups = ["Today", "Yesterday", "Earlier"]
const entries = Array.from({ length: 8 }, (_, index) => "Запись " + (index + 1))

function Timeline() {
  return (
    <div role="region" aria-label="Журнал" tabIndex={0} className="h-[200px] overflow-y-auto">
      {groups.map(group => (
        <StickyHeader key={group} header={<h3>{group}</h3>}>
          {entries.map(entry => <p key={entry} className="px-3 py-2">{entry}</p>)}
        </StickyHeader>
      ))}
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::DsStickyHeader;
use gpui::{div, px, InteractiveElement, ParentElement, ScrollHandle, StatefulInteractiveElement, Styled};

// Создай ScrollHandle один раз в состоянии представления.
let scroll = ScrollHandle::new();
let timeline = div().id("timeline").h(px(200.))
    .overflow_y_scroll().track_scroll(&scroll)
    .child(DsStickyHeader::new("today", &scroll, "Today").child("Первая запись"))
    .child(DsStickyHeader::new("yesterday", &scroll, "Yesterday").child("Вторая запись"));`,children:(0,u.jsx)(o,{border:!0,role:`region`,"aria-label":`Журнал по дням`,tabIndex:0,className:`h-[200px] w-80 max-w-full overflow-y-auto`,children:d.map(e=>(0,u.jsx)(t,{header:(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(c,{as:`span`,role:`heading`,"aria-level":3,tone:`strong`,className:`block`,children:e}),e===`Yesterday`&&(0,u.jsx)(c,{as:`span`,tone:`muted`,className:`block`,children:`8 записей`})]}),children:f.map(e=>(0,u.jsx)(o,{border:!0,className:`rounded-none border-x-0 border-t-0 px-3 py-2`,children:(0,u.jsx)(c,{children:e})},e))},e))})}),imports:(0,u.jsx)(s,{from:`@chucky23/design-system/react`,names:[`StickyHeader`]}),api:(0,u.jsx)(a,{items:[{name:`StickyHeader`,props:[{name:`header`,type:`ReactNode`,required:!0,description:`Закрепляемый заголовок. Размер определяется содержимым.`},{name:`children`,type:`ReactNode`,required:!0,description:`Содержимое секции в порядке чтения.`}]}]}),related:(0,u.jsx)(l,{links:[{href:`/components/scroll-area`,label:`ScrollArea`,description:`Область с прокруткой по одной или двум осям.`}]})})}export{p as default};