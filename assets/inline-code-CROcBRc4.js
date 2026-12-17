import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ft as t,Jp as n,Xl as r,zf as i}from"./chunk-7G5QIKRF-C6bEEIH8.js";import{Fn as a,Fs as o,Wa as s,Wi as c,_r as l,ei as u,et as d,fi as f,ua as p}from"./index-CxmXYwmG.js";import{r as m}from"./typography-context-CzjUM0aB.js";var h=e();function g(){return(0,h.jsx)(u,{kind:`component`,route:`/components/document-editor/inline-code`,description:`InlineCode выделяет команду, путь или переменную в строке. Сравни один и тот же фрагмент внутри абзаца интерфейса и документа. EntityId удерживает ключ задачи на одной строке.`,example:m({preview:(0,h.jsxs)(n,{children:[`Запусти `,(0,h.jsx)(r,{children:`npm test`}),` перед публикацией.`]}),code:`<Paragraph>Запусти <InlineCode>npm test</InlineCode> перед публикацией.</Paragraph>`,gpuiCode:e=>`use anikin_lab_gpui::prelude::{DsText, DsTextContext};

let command = DsText::inline_code("npm test").context(DsTextContext::${e});`}),imports:(0,h.jsx)(l,{from:`@chucky23/design-system/react`,names:[`TypographyProvider`,`Paragraph`,`InlineCode`,`EntityId`,`Body`,`Muted`]}),usage:(0,h.jsx)(s,{use:[`Помести в InlineCode только то, что нужно ввести или скопировать. Оставь знаки препинания снаружи.`,`В GPUI для команды отдельно бери DsText::inline_code. Внутри форматированной строки DsDocRun::code сохраняет кегль окружающего абзаца.`,`Если идентификатор встречается без названия, уточни тип объекта в aria-label, например «Задача TASK-4211».`],avoid:[{text:`Многострочный фрагмент с подсветкой синтаксиса.`,instead:{href:`/components/code-block`,label:`CodeBlock`}},{text:`Выделение фрагмента из модели абзаца в DocumentView.`,instead:{href:`/components/document-editor/text`,label:`DocRun с code`}}]}),api:(0,h.jsx)(d,{items:[{name:`EntityId`,props:[{name:`children`,type:`ReactNode`,required:!0,description:`Ключ сущности в тексте: SF Mono 12/16 px (11 px во вспомогательных подписях), --muted-foreground, tabular-nums, без переноса.`},{name:`aria-label`,type:`string`,description:`Доступное имя, если ключ без контекста непонятен на слух.`}]},{name:`InlineCode`,props:[{name:`children`,type:`ReactNode`,description:`Команда, переменная или путь внутри текста: SF Mono 12/16 px на подложке --element с рамкой 1 px и радиусом 2 px. Имена с префиксом -- получают data-nowrap и не рвутся по дефису. Принимает пропсы элемента code.`}]}]}),related:(0,h.jsx)(f,{links:[{href:`/components/document-editor/body`,label:`Body`,description:`Основной текст и пояснение в той же строке.`},{href:`/components/code-block#api-doccodeblock`,label:`DocCodeBlock`,description:`Блок кода в документе.`}]}),children:(0,h.jsx)(c,{id:`commands`,label:`Команды, переменные и ключи задач`,children:(0,h.jsx)(a,{layout:`block`,code:`<>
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
    .child(DsText::inline_code("--signal-ok"));`,children:(0,h.jsxs)(p,{id:`inline`,gap:`sm`,children:[(0,h.jsxs)(t,{children:[(0,h.jsx)(o,{children:`TASK-4211`}),` Разобрать дубли `,(0,h.jsx)(i,{as:`span`,children:`· обновлено 5 мин назад`})]}),(0,h.jsxs)(t,{children:[`Выполни `,(0,h.jsx)(r,{children:`npm run tokens:build`}),` и проверь токен `,(0,h.jsx)(r,{children:`--signal-ok`}),`.`]})]})})})})}export{g as default};