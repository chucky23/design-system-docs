import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Ho as r,Nt as i,ci as a,nr as o}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{Ti as s,Xl as c}from"./chunk-CXMEKEBD-CYCBH3h7.js";import{Fn as l,Wa as u,Wi as d,_i as f,_r as p,ei as m,et as h,fi as g,ua as _,wa as v}from"./index-zicqrgCX.js";var y=e(t(),1);async function b(){let e=navigator.clipboard;if(!e?.readText)return`Чтение буфера обмена недоступно.`;try{return await e.readText()||`В буфере обмена нет текста.`}catch(e){return e instanceof DOMException&&e.name===`NotAllowedError`?`Нет доступа к буферу обмена.`:`Не удалось прочитать буфер обмена.`}}var x=`export async function readClipboard() {
  const clipboard = navigator.clipboard
  if (!clipboard?.readText) return "Чтение буфера обмена недоступно."

  try {
    const text = await clipboard.readText()
    return text || "В буфере обмена нет текста."
  } catch (error) {
    return error instanceof DOMException && error.name === "NotAllowedError"
      ? "Нет доступа к буферу обмена."
      : "Не удалось прочитать буфер обмена."
  }
}
`,S=n(),C=`ely_live_4f9a2c81d7`;function w(){let e=(0,y.useId)(),[t,n]=(0,y.useState)(`Тест 🙂`),[w,T]=(0,y.useState)(``),[E,D]=(0,y.useState)(!1);async function O(){D(!0);try{T(await b())}finally{D(!1)}}return(0,S.jsxs)(m,{kind:`component`,route:`/components/copy-button`,description:`Копирует текст в буфер обмена и на две секунды показывает значок успеха.`,usage:(0,S.jsx)(u,{use:[`Команда, ключ доступа или ID, который переносят в другое место.`,`Значение в строке свойства рядом с его текстом.`],avoid:[{text:`Код в листинге: копирование уже есть в блоке.`,instead:{href:`/components/code-block`,label:`CodeBlock`}},{text:`Действие, которое меняет данные.`,instead:{href:`/components/button`,label:`Button`}}]}),example:(0,S.jsx)(l,{fragment:!0,code:`const id = "ely_live_4f9a2c81d7"

<InlineCode>{id}</InlineCode>
<CopyButton text={id} copyLabel="Скопировать идентификатор" />`,children:(0,S.jsxs)(f,{align:`center`,gap:`sm`,children:[(0,S.jsx)(c,{children:C}),(0,S.jsx)(s,{text:C,copyLabel:`Скопировать идентификатор`})]})}),imports:(0,S.jsx)(p,{from:`@chucky23/design-system/react`,names:[`CopyButton`,`InlineCode`]}),api:(0,S.jsx)(h,{items:[{name:`CopyButton`,props:[{name:`text`,type:`string`,required:!0,description:`Текст для буфера обмена.`},{name:`copyLabel`,type:`string`,defaultValue:`"Скопировать код"`,description:`Доступное имя до копирования.`},{name:`copiedLabel`,type:`string`,defaultValue:`"Скопировано"`,description:`Доступное имя после копирования.`},{name:`resetDelay`,type:`number`,defaultValue:`2000`,description:`Сколько миллисекунд виден значок успеха.`},{name:`size`,type:`"xs" | "sm" | "md"`,defaultValue:`"sm"`,description:`Квадрат 20, 24 или 28 px.`},{name:`variant`,type:`"solid" | "outline" | "soft" | "ghost" | "link" | "bare"`,defaultValue:`"ghost"`,description:`Вес кнопки.`}]}]}),related:(0,S.jsx)(g,{links:[{href:`/components/code-block`,label:`CodeBlock`,description:`Блок кода с копированием.`},{href:`/components/button`,label:`Button`,description:`Остальные действия.`}]}),children:[(0,S.jsx)(d,{id:`clipboard`,label:`Копирование и вставка`,children:(0,S.jsx)(l,{layout:`stack`,fragment:!0,code:`import { PasteIcon } from "@chucky23/design-system/icons"
import { Button, CopyButton } from "@chucky23/design-system/react"

${x}
// source и setResult — значение исходного поля и обновление результата в React.
<CopyButton variant="soft" text={source} copyLabel="Скопировать исходный текст" />
<Button tone="neutral" variant="soft" onClick={async () => setResult(await readClipboard())}>
  <PasteIcon aria-hidden="true" />
  Вставить
</Button>`,children:(0,S.jsxs)(_,{gap:`xs`,className:`w-80 max-w-full items-start`,children:[(0,S.jsx)(i,{htmlFor:e,children:`Исходный текст`}),(0,S.jsxs)(f,{align:`center`,wrap:!1,className:`w-full`,children:[(0,S.jsx)(o,{id:e,className:`min-w-0 flex-1`,value:t,onChange:e=>n(e.target.value)}),(0,S.jsx)(s,{variant:`soft`,text:t,copyLabel:`Скопировать исходный текст`}),(0,S.jsxs)(a,{type:`button`,tone:`neutral`,variant:`soft`,className:`shrink-0`,loading:E,onClick:O,children:[(0,S.jsx)(r,{"aria-hidden":`true`}),`Вставить`]})]}),(0,S.jsx)(v,{role:`status`,className:`max-w-full whitespace-pre-wrap break-words`,children:w})]})})}),(0,S.jsx)(d,{id:`sizes`,label:`Размеры`,description:`Размер берут по соседнему контролу: 20 px в строке таблицы, 24 px по умолчанию, 28 px рядом с крупным полем.`,children:(0,S.jsxs)(l,{code:`<CopyButton text="TASK-4211" size="xs" />
<CopyButton text="TASK-4211" size="sm" />
<CopyButton text="TASK-4211" size="md" />`,children:[(0,S.jsx)(s,{text:`TASK-4211`,size:`xs`,copyLabel:`Скопировать ключ, 20 px`}),(0,S.jsx)(s,{text:`TASK-4211`,size:`sm`,copyLabel:`Скопировать ключ, 24 px`}),(0,S.jsx)(s,{text:`TASK-4211`,size:`md`,copyLabel:`Скопировать ключ, 28 px`})]})}),(0,S.jsx)(d,{id:`variants`,label:`Вес`,description:`Рамка нужна, когда кнопка стоит отдельно от текста.`,children:(0,S.jsxs)(l,{code:`<CopyButton text="TASK-4211" variant="ghost" />
<CopyButton text="TASK-4211" variant="outline" />`,children:[(0,S.jsx)(s,{text:`TASK-4211`,variant:`ghost`,copyLabel:`Скопировать ключ без рамки`}),(0,S.jsx)(s,{text:`TASK-4211`,variant:`outline`,copyLabel:`Скопировать ключ с рамкой`})]})})]})}export{w as default};