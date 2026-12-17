import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Nd as t}from"./chunk-CXMEKEBD-CYCBH3h7.js";import{Fn as n,Wa as r,Wi as i,_r as a,ei as o,et as s,fi as c}from"./index-zicqrgCX.js";var l=e();function u(){return(0,l.jsx)(o,{kind:`component`,route:`/components/markdown`,description:`Показывает готовый текст из Markdown: описание задачи, справку, заметку. HTML в тексте не исполняется.`,usage:(0,l.jsx)(r,{use:[`Показ готового текста документа: описание задачи, справка, заметка.`],avoid:[{text:`Ввод Markdown с предпросмотром.`,instead:{href:`/components/documents-editor`,label:`MarkdownEditor`}},{text:`Листинг кода с подсветкой.`,instead:{href:`/components/code-block`,label:`CodeBlock`}},{text:`Короткая подпись или абзац интерфейса.`,instead:{href:`/components/document-editor/body`,label:`Body`}}]}),example:(0,l.jsx)(n,{layout:`block`,code:`<Markdown>{"## Контекст\\nПосле **повторной оплаты** приходит второе уведомление.\\n\\n- шаг 1\\n  - подшаг\\n- шаг 2\\n\\n> Пока не воспроизводится на тестовом стенде."}</Markdown>`,children:(0,l.jsx)(t,{children:`## Контекст
После **повторной оплаты** приходит второе уведомление.

- шаг 1
  - подшаг
- шаг 2

> Пока не воспроизводится на тестовом стенде.`})}),imports:(0,l.jsx)(a,{from:`@chucky23/design-system/react`,names:[`Markdown`]}),api:(0,l.jsx)(s,{items:[{name:`Markdown`,props:[{name:`children`,type:`string`,required:!0,description:`Текст в Markdown. Заголовки # и ## становятся h3, остальные h4.`},{name:`copyLabel`,type:`string`,description:`Доступное имя кнопки копирования в блоках кода.`},{name:`copiedLabel`,type:`string`,description:`Доступное имя после копирования.`},{name:`codeBlockLabel`,type:`string | ((language?: string) => string)`,description:'Доступное имя области `<pre role="group">` для огороженных блоков кода.'},{name:`className`,type:`string`,description:`Класс обёртки.`}]}]}),related:(0,l.jsx)(c,{links:[{href:`/components/typography`,label:`Typography`,description:`Абзацы и списки без разметки.`},{href:`/components/code-block`,label:`CodeBlock`,description:`Блок кода, который Markdown рисует сам.`},{href:`/integrations/milkdown`,label:`Milkdown`,description:`Подключение внешнего редактора.`}]}),children:(0,l.jsx)(i,{id:`code-table`,label:`Код и таблицы`,description:`Когда в описании задачи есть команда или таблица шагов: код получает подсветку по языку, таблицу рисует Table пакета.`,children:(0,l.jsx)(n,{layout:`block`,code:'<Markdown>{"| Шаг | Итог |\\n| --- | :---: |\\n| тесты | готово |\\n| сборка | в работе |\\n\\n```bash\\nnpm test\\n```"}</Markdown>',children:(0,l.jsx)(t,{copyLabel:`Скопировать код`,copiedLabel:`Скопировано`,children:`| Шаг | Итог |
| --- | :---: |
| тесты | готово |
| сборка | в работе |

\`\`\`bash
npm test
\`\`\``})})})})}export{u as default};