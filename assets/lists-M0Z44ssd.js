import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Ha as r,Ka as i,La as a,Qa as o}from"./chunk-C3GUITPO-D03fdxoB.js";import{Fn as s,et as c,mi as l,ni as u,qa as d,vr as f}from"./index-C9Nott8Z.js";var p=e(t(),1),m=n(),h=`import { useState } from "react"
import { DocListItem, DocParagraph, DocToggle, DocumentView } from "@chucky23/design-system/react"

function ReviewTask() {
  const [done, setDone] = useState(false)
  return (
    <DocumentView>
      <DocListItem kind="todo" checked={done} onCheckedChange={setDone}>
        Проверить ссылки в отчёте
      </DocListItem>
      <DocToggle summary={done ? "Проверка завершена" : "Как проверить ссылки"}>
        <DocParagraph>Открой каждую ссылку в режиме чтения и сверь заголовок страницы.</DocParagraph>
      </DocToggle>
    </DocumentView>
  )
}`,g=`use anikin_lab_gpui::prelude::{DsDocListItem, DsDocParagraph, DsDocToggle};

let done = false;
let task = DsDocListItem::task("links", done, "Проверить ссылки в отчёте");
let title = if done { "Проверка завершена" } else { "Как проверить ссылки" };
let details = DsDocToggle::new("help", title)
    .expanded(true)
    .child(DsDocParagraph::new(
        "Открой каждую ссылку в режиме чтения и сверь заголовок страницы.",
    ));`;function _(){let[e,t]=(0,p.useState)(!1);return(0,m.jsx)(u,{kind:`component`,route:`/components/document-editor/lists`,description:`Сверни дополнительное пояснение под строкой DocToggle. Отметь задачу и раскрой инструкцию, чтобы увидеть, как её заголовок зависит от состояния задачи.`,example:(0,m.jsx)(s,{layout:`block`,code:h,gpuiCode:g,children:(0,m.jsxs)(o,{children:[(0,m.jsx)(a,{kind:`todo`,checked:e,onCheckedChange:t,children:`Проверить ссылки в отчёте`}),(0,m.jsx)(i,{summary:e?`Проверка завершена`:`Как проверить ссылки`,children:(0,m.jsx)(r,{children:`Открой каждую ссылку в режиме чтения и сверь заголовок страницы.`})})]})}),imports:(0,m.jsx)(f,{from:`@chucky23/design-system/react`,names:[`DocListItem`,`DocToggle`,`DocParagraph`,`DocumentView`]}),usage:(0,m.jsx)(d,{use:[`Для разовой отметки задай defaultChecked. Чтобы сохранить результат, передавай checked и обновляй его в onCheckedChange.`,`Если задачи приходят в DocumentView.blocks, обновляй checked по стабильному id в onToggleTodo(id, checked).`,`Храни важные данные раскрываемой строки в родителе. При сворачивании DocToggle удаляет вложенные элементы из DOM.`],avoid:[{text:`Указание, которое нельзя пропустить при чтении.`,instead:{href:`/components/document-editor/callouts`,label:`DocCallout`}}]}),api:(0,m.jsx)(c,{items:[{name:`DocToggle`,props:[{name:`summary`,type:`ReactNode`,description:`Заголовок рядом с кнопкой раскрытия. Экранная читалка использует его как описание кнопки.`},{name:`summaryRuns`,type:`readonly DocRunData[]`,description:`Фрагменты заголовка, если не задан summary.`},{name:`children`,type:`ReactNode`,description:`Содержимое, которое появляется при раскрытии.`},{name:`open`,type:`boolean`,description:`Состояние раскрытия, которым управляет приложение.`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Начальное состояние, если open не передан.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Получает новое состояние после нажатия кнопки. В управляемом режиме передай результат в open.`},{name:`onLinkClick`,type:`DocRunProps["onLinkClick"]`,description:`Обрабатывает ссылки в summaryRuns.`}]}]}),related:(0,m.jsx)(l,{links:[{href:`/components/document-editor/list`,label:`List`,description:`Маркеры, нумерация и флажки задач DocListItem.`},{href:`/components/document-editor/page`,label:`DocumentView`,description:`Как передать модель и обновить задачу по идентификатору.`},{href:`/components/document-editor/gutter`,label:`DocBlockRow`,description:`Отступы, действия и перенос строк.`}]})})}export{_ as default};