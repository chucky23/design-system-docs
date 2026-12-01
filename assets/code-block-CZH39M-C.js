import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{fr as t}from"./chunk-BOBVFZBE-BmSrWAhl.js";import{$ as n,Fa as r,Fi as i,Kr as a,On as o,lr as s,ri as c,sa as l}from"./index-anwOiMyD.js";var u=e(),d=[{name:`CodeBlock`,props:[{name:`code`,type:`string`,required:!0,description:`Исходный текст.`},{name:`language`,type:`"tsx" | "jsx" | "html" | "xml" | "ts" | "typescript" | "js" | "javascript" | "css" | "json" | "jsonc" | "yaml" | "yml" | "diff" | "patch" | "rust" | "rs"`,description:`Язык подсветки. С ним сверху появляется полоса высотой --bar-h с названием языка и копированием. Для diff и patch строки подсвечиваются построчно сигнальными цветами.`},{name:`syntaxTheme`,type:`"anikin" | "monochrome" | "nordic"`,description:`Схема подсветки синтаксиса поверх контекста SyntaxThemeProvider.`},{name:`maxHeight`,type:`number | string`,description:`Ограничение высоты области кода с внутренней вертикальной прокруткой. Число трактуется как пиксели.`},{name:`copy`,type:`boolean`,defaultValue:`true`,description:`Кнопка копирования внутри блока. false — копирование стоит снаружи.`},{name:`copyLabel`,type:`string`,defaultValue:`"Скопировать код"`,description:`Имя кнопки до копирования.`},{name:`copiedLabel`,type:`string`,defaultValue:`"Скопировано"`,description:`Имя кнопки после копирования.`},{name:`fragment`,type:`boolean`,defaultValue:`false`,description:`Код только выдержка: данные, состояние и обработчики не объявлены. В полосе рядом с языком стоит подпись «Фрагмент».`},{name:`aria-label`,type:`string`,description:`Имя области кода. Без него берётся «Пример кода: язык».`}]},{name:`SyntaxThemeProvider`,props:[{name:`syntaxTheme`,type:`"anikin" | "monochrome" | "nordic"`,description:`Управляемая схема подсветки синтаксиса.`},{name:`defaultSyntaxTheme`,type:`"anikin" | "monochrome" | "nordic"`,defaultValue:`"anikin"`,description:`Начальная схема в неуправляемом режиме.`},{name:`onSyntaxThemeChange`,type:`(theme: "anikin" | "monochrome" | "nordic") => void`,description:`Вызывается при переключении схемы подсветки.`}]}],f=[{href:`/components/copy-button`,label:`CopyButton`,description:`Кнопка копирования, на которой стоит блок.`},{href:`/components/markdown`,label:`Markdown`,description:`Блоки кода внутри разобранного текста.`}],p=`<CodeBlock
  language="ts"
  code={'const open = tasks.filter((task) => task.status === "open")'}
/>`,m=`diff --git a/src/dialog.tsx b/src/dialog.tsx
--- a/src/dialog.tsx
+++ b/src/dialog.tsx
@@ -12,4 +12,4 @@
 export function DialogTitle() {
-  return <h2 className="font-medium" />
+  return <h2 className="font-semibold" />
 }`,h=`<CodeBlock
  language="diff"
  maxHeight={220}
  code={\`diff --git a/src/dialog.tsx b/src/dialog.tsx
--- a/src/dialog.tsx
+++ b/src/dialog.tsx
@@ -12,4 +12,4 @@
-  font-medium
+  font-semibold\`}
/>`,g=`{
  "name": "tasks",
  "maxTurns": 40,
  "enabled": true
}`,_=`name: deploy
steps:
  - run: npm test # проверка`;function v(){return(0,u.jsxs)(a,{kind:`component`,route:`/components/code-block`,description:`Показывает листинг кода с подсветкой и кнопкой копирования. Бери его для команды или конфигурации, которую читатель перенесёт к себе.`,usage:(0,u.jsx)(r,{use:[`Листинг кода, конфигурации или команды, которые читают и копируют.`],avoid:[{text:`Короткий фрагмент в строке текста: его набирают как код внутри абзаца.`},{text:`Ввод команды или пути.`,instead:{href:`/components/input`,label:`Input`}}]}),example:(0,u.jsx)(o,{layout:`block`,code:p,children:(0,u.jsx)(t,{copyLabel:`Скопировать код: открытые задачи`,language:`ts`,code:`const open = tasks.filter((task) => task.status === "open")`})}),imports:(0,u.jsx)(s,{from:`@chucky23/design-system/react`,names:[`CodeBlock`,`SyntaxThemeProvider`]}),api:(0,u.jsx)(n,{items:d}),related:(0,u.jsx)(c,{links:f}),children:[(0,u.jsx)(i,{id:`no-language`,label:`Без языка`,description:`Для команды терминала, которую подсвечивать не нужно. Копирование появляется в углу при наведении и фокусе.`,children:(0,u.jsx)(o,{layout:`block`,code:`<CodeBlock code="npm install @chucky23/design-system" />`,children:(0,u.jsx)(t,{copyLabel:`Скопировать код: команда установки`,code:`npm install @chucky23/design-system`})})}),(0,u.jsxs)(i,{id:`css`,label:`CSS и скрипты`,description:`Укажи language, чтобы подсветка различала ключевые слова, строки и числа.`,children:[(0,u.jsx)(o,{layout:`block`,title:`CSS`,code:`<CodeBlock language="css" code={'.card {\\n  border: 1px solid var(--border);\\n}'} />`,children:(0,u.jsx)(t,{copyLabel:`Скопировать код: CSS`,language:`css`,code:`.card {
  border: 1px solid var(--border);
}`})}),(0,u.jsx)(o,{layout:`block`,title:`TypeScript`,code:`<CodeBlock language="ts" code={'const total = items.length'} />`,children:(0,u.jsx)(t,{copyLabel:`Скопировать код: TypeScript`,language:`ts`,code:`const total = items.length`})})]}),(0,u.jsx)(i,{id:`diff`,label:`Дифф и прокрутка`,description:`Для unified diff: добавленные и удалённые строки подсвечиваются сигнальными токенами на всю ширину блока, а maxHeight ограничивает высоту прокрутки.`,children:(0,u.jsx)(o,{layout:`block`,title:`Diff`,code:h,children:(0,u.jsx)(t,{copyLabel:`Скопировать код: diff`,language:`diff`,maxHeight:220,code:m})})}),(0,u.jsxs)(i,{id:`config`,label:`JSON и YAML`,description:`Для конфигураций, ответов API и сценариев автоматизации.`,children:[(0,u.jsx)(o,{layout:`block`,title:`JSON`,code:`<CodeBlock language="json" code={'{\\n  "name": "tasks",\\n  "maxTurns": 40,\\n  "enabled": true\\n}'} />`,children:(0,u.jsx)(t,{copyLabel:`Скопировать код: JSON`,language:`json`,code:g})}),(0,u.jsx)(o,{layout:`block`,title:`YAML`,code:`<CodeBlock language="yaml" code={'name: deploy\\nsteps:\\n  - run: npm test # проверка'} />`,children:(0,u.jsx)(t,{copyLabel:`Скопировать код: YAML`,language:`yaml`,code:_})})]}),(0,u.jsx)(i,{id:`syntax-themes`,label:`Схемы подсветки синтаксиса (SyntaxThemes)`,description:`Три встроенные схемы (Anikin Lab, Монохром, Нордик) меняют только цвета токенов синтаксиса в светлой и тёмной теме, сохраняя исходный текст и роли токенов без смешивания с сигнальными цветами.`,children:(0,u.jsx)(o,{layout:`block`,code:`import { CodeBlock, SyntaxThemeProvider } from "@chucky23/design-system/react"

<SyntaxThemeProvider defaultSyntaxTheme="nordic">
  <CodeBlock language="rust" code={'pub fn ready() -> bool { true }'} />
</SyntaxThemeProvider>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsSyntaxThemeId, Theme};

Theme::global_mut(cx).set_syntax_theme(DsSyntaxThemeId::Nordic);`,children:(0,u.jsx)(l,{})})})]})}export{v as default};