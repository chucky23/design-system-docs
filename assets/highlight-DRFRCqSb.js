import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Ft as r,Kp as i,Qu as a,__ as o,nl as s,td as c,yx as l}from"./chunk-C3GUITPO-D03fdxoB.js";import{Ea as u,Fn as d,Ki as f,et as p,fa as m,mi as h,ni as g,qa as _,vr as v}from"./index-C2krkJy9.js";var y=e(t(),1),b=`Доска команды и доска проекта`,x=`Как перенести задачи между досками и сохранить историю обсуждений.`;function S(e){if(!e)return``;let t=e.toLowerCase(),n=e=>e.toLowerCase().split(t).length-1,r=n(b)+n(x);return r?`Найдено: ${r}`:`Нет совпадений`}var C=`export const title = "Доска команды и доска проекта"
export const excerpt = "Как перенести задачи между досками и сохранить историю обсуждений."

export function searchStatus(query: string) {
  if (!query) return ""
  const term = query.toLowerCase()
  const count = (text: string) => text.toLowerCase().split(term).length - 1
  const total = count(title) + count(excerpt)
  return total ? \`Найдено: \${total}\` : "Нет совпадений"
}
`,w=n(),T=`import { useState } from "react"
import { Body, Highlight, SearchInput } from "@chucky23/design-system/react"

${C}
export function Example() {
  const [query, setQuery] = useState("доска")
  return (
    <>
      <SearchInput
        aria-label="Поиск в тексте"
        placeholder="Найти в тексте"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        suffix={<span role="status">{searchStatus(query)}</span>}
      />
      <Body><strong><Highlight query={query}>{title}</Highlight></strong></Body>
      <Body><Highlight query={query}>{excerpt}</Highlight></Body>
    </>
  )
}`;function E(){let[e,t]=(0,y.useState)(`доска`);return(0,w.jsxs)(g,{kind:`component`,route:`/components/highlight`,description:`Выделяет найденные слова и фрагменты текста, сохраняя исходное написание.`,example:(0,w.jsx)(d,{layout:`block`,code:T,gpuiCode:`use anikin_lab_gpui::prelude::{DsHighlight, DsSearchInput, DsTextInputState};
use gpui::{div, px, App, Entity, IntoElement, ParentElement as _, Styled as _};

fn search_result(state: &Entity<DsTextInputState>, cx: &App) -> impl IntoElement {
    let query = state.read(cx).value();
    div().flex().flex_col().gap(px(8.0))
        .child(DsSearchInput::new("search", state).accessibility_label("Поиск в тексте"))
        .child(DsHighlight::matching("Доска команды и доска проекта", query))
        .child(DsHighlight::matching(
            "Как перенести задачи между досками и сохранить историю обсуждений.",
            query,
        ))
}`,children:(0,w.jsxs)(m,{children:[(0,w.jsx)(o,{"aria-label":`Поиск в тексте`,placeholder:`Найти в тексте`,value:e,onChange:e=>t(e.target.value),suffix:(0,w.jsx)(u,{as:`span`,tone:`muted`,role:`status`,children:S(e)})}),(0,w.jsxs)(m,{gap:`xs`,children:[(0,w.jsx)(u,{as:`strong`,tone:`strong`,children:(0,w.jsx)(s,{query:e,children:b})}),(0,w.jsx)(r,{children:(0,w.jsx)(s,{query:e,children:x})})]})]})}),imports:(0,w.jsx)(v,{from:`@chucky23/design-system/react`,names:[`Highlight`]}),usage:(0,w.jsx)(_,{use:[`В результатах поиска покажи, где запрос встретился в заголовке или описании.`,`При поиске по документу оставь весь абзац видимым.`,`В отфильтрованном списке выдели ту часть названия, по которой нашёлся пункт.`],avoid:[{text:`Для подсветки синтаксиса.`,instead:{href:`/components/code-block`,label:`CodeBlock`}}]}),api:(0,w.jsx)(p,{items:[{name:`Highlight`,props:[{name:`children`,type:`string`,required:!0,description:`Исходный текст. Вместе с ним передай либо query, либо ranges.`},{name:`query`,type:`string`,description:`Буквальный запрос без учёта регистра. Выделяет все неперекрывающиеся совпадения. При пустом запросе или отсутствии совпадений текст остаётся без подсветки.`},{name:`ranges`,type:`readonly (readonly [number, number])[]`,description:`Пары индексов UTF-16. Начало входит в диапазон, конец исключён. Перекрывающиеся диапазоны объединяются, соседние остаются раздельными. Диапазоны с неверными границами пропускаются.`}]}]}),related:(0,w.jsx)(h,{links:[{href:`/components/input#search`,label:`SearchInput`,description:`Поле с очисткой и недавними запросами.`},{href:`/components/document-editor/body`,label:`Text`,description:`Текст и подписи интерфейса.`},{href:`/components/code-block`,label:`CodeBlock`,description:`Подсветка синтаксиса в блоке кода.`}]}),children:[(0,w.jsx)(f,{id:`query`,label:`Поиск по строке`,description:`Передай запрос в query. Регистр букв не важен, совпадение может быть частью слова. Точка и другие специальные символы ищутся буквально.`,children:(0,w.jsxs)(d,{layout:`block`,code:`import { Body } from "@chucky23/design-system/react"

<>
  <Body><Highlight query="доска">Доска команды и доска проекта</Highlight></Body>
  <Body><Highlight query=".pdf">Отчёт.pdf и приложение.PDF.zip</Highlight></Body>
</>`,gpuiCode:`use anikin_lab_gpui::prelude::DsHighlight;

let title = DsHighlight::matching("Доска команды и доска проекта", "доска");
let files = DsHighlight::matching("Отчёт.pdf и приложение.PDF.zip", ".pdf");`,children:[(0,w.jsx)(r,{children:(0,w.jsx)(s,{query:`доска`,children:`Доска команды и доска проекта`})}),(0,w.jsx)(r,{children:(0,w.jsx)(s,{query:`.pdf`,children:`Отчёт.pdf и приложение.PDF.zip`})})]})}),(0,w.jsx)(f,{id:`ranges`,label:`Готовые диапазоны`,description:`Если поиск уже вернул позиции, передай ranges вместо query. Чтобы выделить только второе слово «доска», в React укажи индексы UTF-16 от 16 до 21, в GPUI укажи байты UTF-8 от 29 до 39. Правая граница не входит в диапазон.`,children:(0,w.jsx)(d,{layout:`block`,code:`<Highlight ranges={[[16, 21]]}>Доска команды и доска проекта</Highlight>`,gpuiCode:`use anikin_lab_gpui::prelude::DsHighlight;

let title = DsHighlight::new("Доска команды и доска проекта", vec![29..39]);`,children:(0,w.jsx)(s,{ranges:[[16,21]],children:`Доска команды и доска проекта`})})}),(0,w.jsxs)(f,{id:`context`,label:`В контексте`,children:[(0,w.jsx)(d,{title:`Результаты поиска в списке`,layout:`block`,code:`import { List, ListItem } from "@chucky23/design-system/react"

<List>
  <ListItem><Highlight query="план">План выпуска</Highlight></ListItem>
  <ListItem><Highlight query="план">Итоги планирования</Highlight></ListItem>
  <ListItem><Highlight query="план">Обновить план проекта</Highlight></ListItem>
</List>`,gpuiCode:`use anikin_lab_gpui::prelude::DsHighlight;
use gpui::{div, ParentElement as _, Styled as _};

let titles = ["План выпуска", "Итоги планирования", "Обновить план проекта"];
let results = div().flex().flex_col()
    .children(titles.map(|title| DsHighlight::matching(title, "план")));`,children:(0,w.jsxs)(a,{children:[(0,w.jsx)(c,{children:(0,w.jsx)(s,{query:`план`,children:`План выпуска`})}),(0,w.jsx)(c,{children:(0,w.jsx)(s,{query:`план`,children:`Итоги планирования`})}),(0,w.jsx)(c,{children:(0,w.jsx)(s,{query:`план`,children:`Обновить план проекта`})})]})}),(0,w.jsx)(d,{title:`Абзац документа`,layout:`block`,code:`import { Paragraph, TypographyProvider } from "@chucky23/design-system/react"

<TypographyProvider context="document">
  <Paragraph>
    <Highlight query="архив">Завершённые проекты попадают в архив. Чтобы вернуть проект на доску, открой архив и выбери «Восстановить».</Highlight>
  </Paragraph>
</TypographyProvider>`,gpuiCode:`use anikin_lab_gpui::prelude::DsHighlight;

let paragraph = DsHighlight::matching(
    "Завершённые проекты попадают в архив. Чтобы вернуть проект на доску, открой архив и выбери «Восстановить».",
    "архив",
);`,children:(0,w.jsx)(l,{context:`document`,children:(0,w.jsx)(i,{children:(0,w.jsx)(s,{query:`архив`,children:`Завершённые проекты попадают в архив. Чтобы вернуть проект на доску, открой архив и выбери «Восстановить».`})})})})]})]})}export{E as default};