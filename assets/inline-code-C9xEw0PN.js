import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Jl as t,Kp as n}from"./chunk-C3GUITPO-D03fdxoB.js";import{Fn as r,Ki as i,Rs as a,et as o,mi as s,ni as c,qa as l,so as u,vr as d}from"./index-C2krkJy9.js";import{r as f}from"./typography-context-CAFJnseh.js";var p=e();function m(){return(0,p.jsxs)(c,{kind:`component`,route:`/components/document-editor/inline-code`,description:`InlineCode выделяет команды, пути и имена переменных внутри текста. Нажми на фрагмент, чтобы скопировать его целиком. Над строкой появится подсказка «Скопировано».`,example:f({preview:(0,p.jsxs)(n,{children:[`После изменения токенов выполни `,(0,p.jsx)(t,{children:`npm run build:package`}),`. В файле `,(0,p.jsx)(t,{children:`packages/anikin-lab/src/theme.css`}),` проверь значение переменной `,(0,p.jsx)(t,{children:`--signal-ok`}),`.`]}),code:`<Paragraph>
  После изменения токенов выполни <InlineCode>npm run build:package</InlineCode>.
  В файле <InlineCode>packages/anikin-lab/src/theme.css</InlineCode> проверь значение переменной <InlineCode>--signal-ok</InlineCode>.
</Paragraph>`,gpuiCode:e=>`use anikin_lab_gpui::prelude::{ActiveDesign, DsDocRichText, DsDocRun, DsTextContext};

let paragraph = DsDocRichText::new([
    DsDocRun::text("После изменения токенов выполни "),
    DsDocRun::code("npm run build:package"),
    DsDocRun::text(". В файле "),
    DsDocRun::code("packages/anikin-lab/src/theme.css"),
    DsDocRun::text(" проверь значение переменной "),
    DsDocRun::code("--signal-ok"),
    DsDocRun::text("."),
]).role(DsTextContext::${e}.body_role(&cx.design().typography));`}),imports:(0,p.jsx)(d,{from:`@chucky23/design-system/react`,names:[`TypographyProvider`,`Paragraph`,`InlineCode`]}),usage:(0,p.jsx)(l,{use:[`Выделяй только то, что нужно ввести или скопировать. Оставляй знаки препинания за рамкой.`,`В React код можно скопировать и с клавиатуры. Перейди к нему клавишей Tab и нажми Enter или пробел. Если код внутри ссылки, нажатие откроет ссылку.`,`В React код сохраняет размер 12/16 px и в интерфейсе, и в документе. В GPUI фрагмент DsDocRun::code наследует размер текста абзаца.`],avoid:[{text:`Несколько строк кода или пример с подсветкой синтаксиса.`,instead:{href:`/components/code-block`,label:`CodeBlock`}},{text:`Фрагмент из модели абзаца в DocumentView.`,instead:{href:`/components/document-editor/text`,label:`DocRun с code`}}]}),api:(0,p.jsx)(o,{items:[{name:`InlineCode`,props:[{name:`children`,type:`ReactNode`,description:`Команда, путь или имя переменной. Для автоматического переноса по частям пути передай строку. Компонент принимает стандартные атрибуты HTML-элемента code.`}]},{name:`EntityId`,props:[{name:`children`,type:`ReactNode`,required:!0,description:`Ключ записи без переноса. Цифры одинаковой ширины упрощают сравнение ключей.`},{name:`aria-label`,type:`string`,description:`Если рядом нет названия объекта, укажи его тип и ключ, например «Задача TASK-4211».`}]}]}),related:(0,p.jsx)(s,{links:[{href:`/components/code-block`,label:`CodeBlock`,description:`Многострочный код с подсветкой синтаксиса.`},{href:`#api-entityid`,label:`EntityId`,description:`Ключ задачи или другой записи.`},{href:`#roles`,label:`KeyboardKey`,description:`Клавиша в тексте инструкции.`},{href:`/components/document-editor/body`,label:`Text`,description:`Обычный текст и ссылки внутри строки.`}]}),children:[(0,p.jsx)(i,{id:`commands`,label:`Команды и параметры`,description:`Покажи команду целиком, а затем поясни параметры по отдельности. В GPUI для отдельной команды в рамке используй DsText::inline_code.`,children:(0,p.jsx)(r,{layout:`block`,code:`<Paragraph>
  Выполни <InlineCode>git log -n 5 --oneline</InlineCode>.
  Параметр <InlineCode>-n 5</InlineCode> ограничивает вывод пятью коммитами,
  а флаг <InlineCode>--oneline</InlineCode> отводит каждому одну строку.
</Paragraph>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsDocParagraph, DsDocRun, DsText};

let command = DsText::inline_code("git log -n 5 --oneline");
let details = DsDocParagraph::from_runs([
    DsDocRun::text("Параметр "),
    DsDocRun::code("-n 5"),
    DsDocRun::text(" ограничивает вывод пятью коммитами, а флаг "),
    DsDocRun::code("--oneline"),
    DsDocRun::text(" отводит каждому одну строку."),
]);`,children:(0,p.jsxs)(n,{children:[`Выполни `,(0,p.jsx)(t,{children:`git log -n 5 --oneline`}),`. Параметр `,(0,p.jsx)(t,{children:`-n 5`}),` ограничивает вывод пятью коммитами, а флаг `,(0,p.jsx)(t,{children:`--oneline`}),` отводит каждому одну строку.`]})})}),(0,p.jsx)(i,{id:`paths`,label:`Пути и переменные`,description:`Включай в код весь путь и оба дефиса в начале имени CSS-переменной.`,children:(0,p.jsx)(r,{layout:`block`,code:`<Paragraph>В файле <InlineCode>src/theme.css</InlineCode> найди переменную <InlineCode>--signal-ok</InlineCode>.</Paragraph>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsDocParagraph, DsDocRun};

let paragraph = DsDocParagraph::from_runs([
    DsDocRun::text("В файле "),
    DsDocRun::code("src/theme.css"),
    DsDocRun::text(" найди переменную "),
    DsDocRun::code("--signal-ok"),
    DsDocRun::text("."),
]);`,children:(0,p.jsxs)(n,{children:[`В файле `,(0,p.jsx)(t,{children:`src/theme.css`}),` найди переменную `,(0,p.jsx)(t,{children:`--signal-ok`}),`.`]})})}),(0,p.jsx)(i,{id:`wrapping`,label:`Перенос строк`,description:`Выбери ширину 360 px. В React путь можно перенести после косой черты. Короткая команда и имя переменной переходят на следующую строку целиком. Если фрагмент шире колонки, он разбивается на части.`,children:(0,p.jsx)(r,{layout:`block`,code:`<Paragraph>
  Открой <InlineCode>packages/anikin-lab/src/theme/tokens.generated.ts</InlineCode>,
  найди <InlineCode>--signal-ok</InlineCode> и проверь изменения командой <InlineCode>git diff</InlineCode>.
</Paragraph>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsDocParagraph, DsDocRun};

let paragraph = DsDocParagraph::from_runs([
    DsDocRun::text("Открой "),
    DsDocRun::code("packages/anikin-lab/src/theme/tokens.generated.ts"),
    DsDocRun::text(", найди "),
    DsDocRun::code("--signal-ok"),
    DsDocRun::text(" и проверь изменения командой "),
    DsDocRun::code("git diff"),
    DsDocRun::text("."),
]);`,children:(0,p.jsxs)(n,{children:[`Открой `,(0,p.jsx)(t,{children:`packages/anikin-lab/src/theme/tokens.generated.ts`}),`, найди `,(0,p.jsx)(t,{children:`--signal-ok`}),` и проверь изменения командой `,(0,p.jsx)(t,{children:`git diff`}),`.`]})})}),(0,p.jsx)(i,{id:`roles`,label:`Код, ключ и клавиша`,description:`InlineCode выделяет команду, EntityId обозначает запись, а KeyboardKey показывает, какую клавишу нажать.`,children:(0,p.jsx)(r,{layout:`block`,code:`import { EntityId, InlineCode, Paragraph } from "@chucky23/design-system/react"
import { KeyboardKey } from "@chucky23/design-system/docs"

<Paragraph>
  Чтобы найти коммиты по задаче <EntityId>TASK-4211</EntityId>, введи <InlineCode>git log --grep=TASK-4211</InlineCode> и нажми <KeyboardKey>Enter</KeyboardKey>.
</Paragraph>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsKbd, DsText};

let task = DsText::entity_id("TASK-4211");
let command = DsText::inline_code("git log --grep=TASK-4211");
let key = DsKbd::new("enter").outline();`,children:(0,p.jsxs)(n,{id:`inline`,children:[`Чтобы найти коммиты по задаче `,(0,p.jsx)(a,{children:`TASK-4211`}),`, введи `,(0,p.jsx)(t,{children:`git log --grep=TASK-4211`}),` и нажми `,(0,p.jsx)(u,{children:`Enter`}),`.`]})})})]})}export{m as default};