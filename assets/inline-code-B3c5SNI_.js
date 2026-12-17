import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ft as t,Lf as n,Yl as r}from"./chunk-3QXG3GHX-Ezd-nGK0.js";import{$ as i,$r as a,Pn as o,Ps as s,Ua as c,di as l,gr as u,la as d}from"./index-CJ6ANy_h.js";var f=e();function p(){return(0,f.jsx)(a,{kind:`component`,route:`/components/document-editor/inline-code`,description:`InlineCode выделяет команду, путь или переменную внутри предложения. EntityId показывает ключ задачи рядом с её названием и сохраняет ключ на одной строке.`,example:(0,f.jsx)(o,{layout:`block`,code:`<>
  <Body><EntityId>TASK-4211</EntityId> Разобрать дубли <Muted as="span">· обновлено 5 мин назад</Muted></Body>
  <Body>Выполни <InlineCode>npm run tokens:build</InlineCode> и проверь токен <InlineCode>--signal-ok</InlineCode>.</Body>
</>`,gpuiCode:`use anikin_lab_gpui::prelude::DsText;
use gpui::{div, px, ParentElement as _, Styled as _};

let key_row = div()
    .flex()
    .flex_row()
    .items_center()
    .gap(px(6.0))
    .child(DsText::entity_id("TASK-4211"))
    .child(DsText::body("Разобрать дубли"))
    .child(DsText::muted("· обновлено 5 мин назад"));

let code_row = div()
    .flex()
    .flex_row()
    .items_center()
    .gap(px(6.0))
    .child(DsText::body("Выполни"))
    .child(DsText::inline_code("npm run tokens:build"))
    .child(DsText::body("и проверь токен"))
    .child(DsText::inline_code("--signal-ok"));`,children:(0,f.jsxs)(d,{id:`inline`,gap:`sm`,children:[(0,f.jsxs)(t,{children:[(0,f.jsx)(s,{children:`TASK-4211`}),` Разобрать дубли `,(0,f.jsx)(n,{as:`span`,children:`· обновлено 5 мин назад`})]}),(0,f.jsxs)(t,{children:[`Выполни `,(0,f.jsx)(r,{children:`npm run tokens:build`}),` и проверь токен `,(0,f.jsx)(r,{children:`--signal-ok`}),`.`]})]})}),imports:(0,f.jsx)(u,{from:`@chucky23/design-system/react`,names:[`InlineCode`,`EntityId`,`Body`,`Muted`]}),usage:(0,f.jsx)(c,{use:[`Помести в InlineCode только то, что нужно ввести или скопировать. Оставь знаки препинания снаружи.`,`Если идентификатор встречается без названия, уточни тип объекта в aria-label, например «Задача TASK-4211».`],avoid:[{text:`Многострочный фрагмент с подсветкой синтаксиса.`,instead:{href:`/components/code-block`,label:`CodeBlock`}},{text:`Выделение фрагмента из модели абзаца в DocumentView.`,instead:{href:`/components/document-editor/text`,label:`DocRun с code`}}]}),api:(0,f.jsx)(i,{items:[{name:`EntityId`,props:[{name:`children`,type:`ReactNode`,required:!0,description:`Ключ сущности в тексте: SF Mono 12/16 px (11 px во вспомогательных подписях), --muted-foreground, tabular-nums, без переноса.`},{name:`aria-label`,type:`string`,description:`Доступное имя, если ключ без контекста непонятен на слух.`}]},{name:`InlineCode`,props:[{name:`children`,type:`ReactNode`,description:`Команда, переменная или путь внутри текста: SF Mono 12/16 px на подложке --element с рамкой 1 px и радиусом 2 px. Имена с префиксом -- получают data-nowrap и не рвутся по дефису. Принимает пропсы элемента code.`}]}]}),related:(0,f.jsx)(l,{links:[{href:`/components/document-editor/body`,label:`Body`,description:`Основной текст и пояснение в той же строке.`},{href:`/components/document-editor/layout`,label:`DocCodeBlock`,description:`Блок кода в документе.`}]})})}export{p as default};