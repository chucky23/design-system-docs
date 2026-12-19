import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Gi as t}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{Bc as n,Bu as r,Ft as i,Lf as a,Yu as o,ib as s}from"./chunk-C3GUITPO-D03fdxoB.js";import{Fn as c,Ga as l,Ki as u,et as d,fa as f,mi as p,ni as m,qa as h,vr as g,yi as _}from"./index-C2krkJy9.js";import{r as v}from"./page-data-5NR3a0gy.js";import{n as y,r as b}from"./typography-context-CAFJnseh.js";function x(e){if(!(e.metaKey||e.ctrlKey)||e.shiftKey||e.altKey||e.key.toLowerCase()!==`a`)return;let t=e.currentTarget,n=t.ownerDocument.getSelection();if(!n)return;let r=t.ownerDocument.createRange(),i=t.querySelector(`p`);i&&(r.selectNodeContents(i),n.removeAllRanges(),n.addRange(r),e.preventDefault(),e.stopPropagation())}var S=`import type { KeyboardEvent } from "react"

export function selectAll(event: KeyboardEvent<HTMLElement>) {
  if (!(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey || event.key.toLowerCase() !== "a") return
  const block = event.currentTarget
  const selection = block.ownerDocument.getSelection()
  if (!selection) return
  const range = block.ownerDocument.createRange()
  const paragraph = block.querySelector("p")
  if (!paragraph) return
  range.selectNodeContents(paragraph)
  selection.removeAllRanges()
  selection.addRange(range)
  event.preventDefault()
  event.stopPropagation()
}
`,C=e(),w=`"default" | "muted" | "ghost" | "ok" | "warn" | "err" | "info"`,T=`"start" | "center" | "end"`,E=`Проверь изменения в настройках уведомлений перед началом следующего спринта.`;function D(){let e=v();return(0,C.jsxs)(m,{kind:`component`,route:`/components/document-editor/body`,description:`Text выводит фрагмент строки, а Link добавляет ссылку. В интерфейсе строка набрана кеглем 13 px с интервалом 18 px, в документе используется 14/22 px. Явный variant сохраняет выбранный размер при смене контекста.`,example:b({preview:(0,C.jsxs)(s,{children:[`Как подключить `,(0,C.jsx)(o,{href:`#links`,children:`ссылки в тексте`})]}),code:`<Text>Как подключить <Link href="#links">ссылки в тексте</Link></Text>`,gpuiCode:e=>`use anikin_lab_gpui::prelude::{DsText, DsTextContext};

let prompt = DsText::new("Как подключить ссылки в тексте")
    .context(DsTextContext::${e});`}),imports:(0,C.jsx)(g,{from:`@chucky23/design-system/react`,names:[`TypographyProvider`,`Text`,`Link`,`Body`,`Lead`,`Muted`,`H2`]}),usage:(0,C.jsx)(h,{use:[`Используй Body для описаний в карточках и настройках. Краткий вывод перед подробностями помести в Lead.`,`Для пояснения в том же абзаце передай Muted свойство as="span". По умолчанию Muted создаёт отдельный абзац.`,`При усечении важного текста оставь способ прочитать его полностью, например в EllipsisTooltip.`],avoid:[{text:`Абзац из фрагментов с разными стилями, ссылками и упоминаниями внутри DocumentView.`,instead:{href:`/components/document-editor/text`,label:`DocParagraph`}},{text:`Текст из разметки Markdown.`,instead:{href:`/components/markdown`,label:`Markdown`}}]}),api:(0,C.jsx)(d,{items:[{name:`Text`,props:[{name:`variant`,type:`"body" | "lead" | "muted"`,description:`По умолчанию body в интерфейсе и lead в документе. Явный вариант имеет приоритет над контекстом. Для muted цвет предопределён.`},...y]},{name:`Link`,props:[{name:`href`,type:`string`,description:`Адрес перехода. Передавай доверенный адрес. Фрагмент с # ведёт к разделу на странице.`},{name:`children`,type:`ReactNode`,description:`Название цели ссылки, понятное без окружающего текста.`},{name:`target, rel`,type:`string`,description:`Стандартные атрибуты ссылки. Link принимает свойства HTML-элемента a.`}]},{name:`Body, Lead, Muted`,props:[{name:`children`,type:`ReactNode`,description:`Body и Muted используют SF Pro 13/18 px, Lead использует SF Pro 14/22 px.`},{name:`as`,type:`"p" | "span"`,defaultValue:`"p"`,description:`Только для Muted. Задай span для пояснения внутри абзаца или подписи поля.`},{name:`tone`,type:w,defaultValue:`"default"`,description:`Цветовая роль Body и Lead. Muted всегда использует muted и игнорирует переданный тон.`},{name:`align`,type:T,defaultValue:`"start"`,description:`Горизонтальное выравнивание текста внутри контейнера.`},{name:`id`,type:`string`,description:`Идентификатор элемента для якоря или aria-describedby.`},{name:`className`,type:`LayoutClassName`,description:`Утилиты раскладки через layoutClassName(): отступы снаружи, ширина, truncate.`},{name:`style`,type:`SafeStyle`,description:`Встроенный стиль без цветовых свойств.`}]}]}),related:(0,C.jsx)(p,{links:[{href:`/components/document-editor/inline-code`,label:`InlineCode`,description:`Команды и ключи задач внутри абзаца.`},{href:`/components/ellipsis-tooltip`,label:`EllipsisTooltip`,description:`Полный текст при усечении строки.`},{href:`/components/line-clamp`,label:`LineClamp`,description:`Ограничение высоты абзаца по числу строк.`},{href:`/components/document-editor/links`,label:`DocLinkPopover`,description:`Редактирование адреса в документе.`}]}),children:[(0,C.jsx)(u,{id:`variants`,label:`Абзацы Body, Lead и Muted`,children:(0,C.jsx)(c,{layout:`block`,code:`<>
  <H2>Сводка по спринту</H2>
  <Lead>Закрыто 18 задач из 24.</Lead>
  <Body>Две задачи заблокированы внешней интеграцией.</Body>
  <Muted>Обновлено 12 минут назад</Muted>
</>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsHeading, DsText};
use gpui::{div, px, ParentElement as _, Styled as _};

let summary = div()
    .flex()
    .flex_col()
    .gap(px(8.0))
    .child(DsHeading::h2("Сводка по спринту"))
    .child(DsText::lead("Закрыто 18 задач из 24."))
    .child(DsText::body("Две задачи заблокированы внешней интеграцией."))
    .child(DsText::muted("Обновлено 12 минут назад"));`,children:(0,C.jsxs)(f,{gap:`sm`,children:[(0,C.jsx)(n,{children:`Сводка по спринту`}),(0,C.jsx)(r,{children:`Закрыто 18 задач из 24.`}),(0,C.jsx)(i,{children:`Две задачи заблокированы внешней интеграцией.`}),(0,C.jsx)(a,{children:`Обновлено 12 минут назад`})]})})}),(0,C.jsx)(u,{id:`tones`,label:`Тона`,description:`Для обычного текста используй default, для пояснений muted, для второстепенных меток ghost. Передавай результат проверки словами и дублируй его цветом через ok, warn, err или info.`,children:(0,C.jsx)(c,{layout:`block`,code:`<>
  <Body>Основной текст интерфейса</Body>
  <Body tone="muted">Без изменений</Body>
  <Body tone="ghost">Обновлено вчера</Body>
  <Body tone="ok">Сборка прошла</Body>
  <Body tone="warn">Тесты идут дольше обычного</Body>
  <Body tone="err">Развёртывание не удалось</Body>
  <Body tone="info">Выпуск запланирован</Body>
</>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsText, DsTextTone};
use gpui::{div, px, ParentElement as _, Styled as _};

let tones = div()
    .flex()
    .flex_col()
    .gap(px(6.0))
    .child(DsText::body("Основной текст интерфейса"))
    .child(DsText::body("Без изменений").tone(DsTextTone::Muted))
    .child(DsText::body("Обновлено вчера").tone(DsTextTone::Ghost))
    .child(DsText::body("Сборка прошла").tone(DsTextTone::Ok))
    .child(DsText::body("Тесты идут дольше обычного").tone(DsTextTone::Warn))
    .child(DsText::body("Развёртывание не удалось").tone(DsTextTone::Err))
    .child(DsText::body("Выпуск запланирован").tone(DsTextTone::Info));`,children:(0,C.jsxs)(f,{gap:`sm`,children:[(0,C.jsx)(i,{children:`Основной текст интерфейса`}),(0,C.jsx)(i,{tone:`muted`,children:`Без изменений`}),(0,C.jsx)(i,{tone:`ghost`,children:`Обновлено вчера`}),(0,C.jsx)(i,{tone:`ok`,children:`Сборка прошла`}),(0,C.jsx)(i,{tone:`warn`,children:`Тесты идут дольше обычного`}),(0,C.jsx)(i,{tone:`err`,children:`Развёртывание не удалось`}),(0,C.jsx)(i,{tone:`info`,children:`Выпуск запланирован`})]})})}),(0,C.jsx)(u,{id:`align`,label:`Выравнивание`,description:`Выровняй числа по концу строки, а пояснение под значком пустого состояния по центру.`,children:(0,C.jsx)(c,{layout:`block`,code:`<>
  <Body align="start">По началу строки</Body>
  <Body align="center">По центру</Body>
  <Body align="end">По концу строки</Body>
</>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsText, DsTextAlign};
use gpui::{div, px, ParentElement as _, Styled as _};

let aligned = div()
    .flex()
    .flex_col()
    .gap(px(6.0))
    .w_full()
    .child(DsText::body("По началу строки").align(DsTextAlign::Start))
    .child(DsText::body("По центру").align(DsTextAlign::Center))
    .child(DsText::body("По концу строки").align(DsTextAlign::End));`,children:(0,C.jsxs)(f,{gap:`sm`,children:[(0,C.jsx)(i,{align:`start`,children:`По началу строки`}),(0,C.jsx)(i,{align:`center`,children:`По центру`}),(0,C.jsx)(i,{align:`end`,children:`По концу строки`})]})})}),(0,C.jsx)(u,{id:`links`,label:`Текстовые ссылки`,description:`Ссылка с адресом в href открывается по Enter. Значок рядом с текстом обозначает переход на внешний сайт.`,children:(0,C.jsx)(l,{guideHref:e(`/foundations/typography`)})}),(0,C.jsx)(u,{id:`truncate`,label:`Усечение текста`,description:`Однострочное усечение ставит многоточие при нехватке ширины. Для ограничения абзаца по числу строк используй line-clamp-2 или DsText::line_clamp().`,children:(0,C.jsx)(c,{layout:`block`,code:`import { layoutClassName } from "@chucky23/design-system"
import { Body } from "@chucky23/design-system/react"

<div className="flex max-w-md items-center gap-2">
  <Body className={layoutClassName("shrink-0")}>Заметка</Body>
  <Body tone="muted" className={layoutClassName("min-w-0 flex-1 truncate")}>
    ${E}
  </Body>
</div>`,gpuiCode:`use anikin_lab_gpui::prelude::DsText;
use gpui::{div, px, ParentElement as _, Styled as _};

let single_line = div()
    .flex()
    .flex_row()
    .items_center()
    .gap(px(8.0))
    .w(px(360.0))
    .child(div().flex_none().child(DsText::body("Заметка")))
    .child(div().flex_1().min_w_0().child(DsText::muted("${E}").truncate()));`,children:(0,C.jsxs)(_,{align:`center`,wrap:!1,className:`w-80 max-w-full`,children:[(0,C.jsx)(i,{className:t(`shrink-0`),children:`Заметка`}),(0,C.jsx)(i,{id:`truncate-note`,tone:`muted`,className:t(`min-w-0 flex-1 truncate`),children:E})]})})}),(0,C.jsx)(u,{id:`selectable`,label:`Выделение текста`,description:`Потяни указатель, чтобы выбрать фрагмент. Для всей строки переведи фокус на пример и нажми ⌘A. Скопируй выделение сочетанием ⌘C.`,children:(0,C.jsx)(c,{layout:`block`,fragment:!0,code:`${S}

<section
  aria-label="Выделяемый текст"
  tabIndex={0}
  onKeyDown={selectAll}
  className="rounded-lg select-text focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring"
>
  <Body>Выделение работает и в тексте только для чтения: журналах, сообщениях и квитанциях.</Body>
</section>`,gpuiCode:`use anikin_lab_gpui::components::TextView;

let selectable = TextView::markdown(
    "log-line",
    "Выделение работает и в тексте только для чтения: журналах, сообщениях и квитанциях.",
)
.selectable(true);`,children:(0,C.jsx)(_,{role:`region`,"aria-label":`Выделяемый текст`,tabIndex:0,onKeyDown:x,className:`select-text`,children:(0,C.jsx)(i,{children:`Выделение работает и в тексте только для чтения: журналах, сообщениях и квитанциях.`})})})})]})}export{D as default};