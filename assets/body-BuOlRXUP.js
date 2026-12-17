import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Gi as t}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{Bc as n,Ft as r,Lf as i,Vu as a}from"./chunk-3QXG3GHX-Ezd-nGK0.js";import{$ as o,$r as s,Pn as c,Ua as l,Ui as u,Va as d,di as f,gi as p,gr as m,la as h}from"./index-CJ6ANy_h.js";function g(e){if(!(e.metaKey||e.ctrlKey)||e.shiftKey||e.altKey||e.key.toLowerCase()!==`a`)return;let t=e.currentTarget,n=t.ownerDocument.getSelection();if(!n)return;let r=t.ownerDocument.createRange(),i=t.querySelector(`p`);i&&(r.selectNodeContents(i),n.removeAllRanges(),n.addRange(r),e.preventDefault(),e.stopPropagation())}var _=`import type { KeyboardEvent } from "react"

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
`,v=e(),y=`"default" | "muted" | "ghost" | "ok" | "warn" | "err" | "info"`,b=`"start" | "center" | "end"`,x=`Проверь изменения в настройках уведомлений перед началом следующего спринта.`;function S(){return(0,v.jsxs)(s,{kind:`component`,route:`/components/document-editor/body`,description:`Body выводит основной текст интерфейса. Lead выделяет вводный абзац, а Muted отделяет пояснение от основного сообщения.`,example:(0,v.jsx)(c,{layout:`block`,code:`<>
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
    .child(DsText::muted("Обновлено 12 минут назад"));`,children:(0,v.jsxs)(h,{gap:`sm`,children:[(0,v.jsx)(n,{children:`Сводка по спринту`}),(0,v.jsx)(a,{children:`Закрыто 18 задач из 24.`}),(0,v.jsx)(r,{children:`Две задачи заблокированы внешней интеграцией.`}),(0,v.jsx)(i,{children:`Обновлено 12 минут назад`})]})}),imports:(0,v.jsx)(m,{from:`@chucky23/design-system/react`,names:[`Body`,`Lead`,`Muted`,`H2`]}),usage:(0,v.jsx)(l,{use:[`Используй Body для описаний в карточках и настройках. Краткий вывод перед подробностями помести в Lead.`,`Для пояснения в том же абзаце передай Muted свойство as="span". По умолчанию Muted создаёт отдельный абзац.`,`При усечении важного текста оставь способ прочитать его полностью, например в EllipsisTooltip.`],avoid:[{text:`Абзац из фрагментов с разными стилями, ссылками и упоминаниями внутри DocumentView.`,instead:{href:`/components/document-editor/text`,label:`DocParagraph`}},{text:`Текст из разметки Markdown.`,instead:{href:`/components/markdown`,label:`Markdown`}}]}),api:(0,v.jsx)(o,{items:[{name:`Body, Lead, Muted`,props:[{name:`children`,type:`ReactNode`,description:`Body и Muted используют SF Pro 13/18 px, Lead использует SF Pro 14/22 px.`},{name:`as`,type:`"p" | "span"`,defaultValue:`"p"`,description:`Только для Muted. Задай span для пояснения внутри абзаца или подписи поля.`},{name:`tone`,type:y,defaultValue:`"default"`,description:`Цветовая роль Body и Lead. Muted всегда использует muted и игнорирует переданный тон.`},{name:`align`,type:b,defaultValue:`"start"`,description:`Горизонтальное выравнивание текста внутри контейнера.`},{name:`id`,type:`string`,description:`Идентификатор элемента для якоря или aria-describedby.`},{name:`className`,type:`LayoutClassName`,description:`Утилиты раскладки через layoutClassName(): отступы снаружи, ширина, truncate.`},{name:`style`,type:`SafeStyle`,description:`Встроенный стиль без цветовых свойств.`}]}]}),related:(0,v.jsx)(f,{links:[{href:`/components/document-editor/inline-code`,label:`InlineCode`,description:`Команды и ключи задач внутри абзаца.`},{href:`/components/ellipsis-tooltip`,label:`EllipsisTooltip`,description:`Полный текст при усечении строки.`},{href:`/components/line-clamp`,label:`LineClamp`,description:`Ограничение высоты абзаца по числу строк.`},{href:`/components/document-editor/links`,label:`DocLinkPopover`,description:`Редактирование адреса в документе.`}]}),children:[(0,v.jsx)(u,{id:`tones`,label:`Тона`,description:`Для обычного текста используй default, для пояснений muted, для второстепенных меток ghost. Передавай результат проверки словами и дублируй его цветом через ok, warn, err или info.`,children:(0,v.jsx)(c,{layout:`block`,code:`<>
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
    .child(DsText::body("Выпуск запланирован").tone(DsTextTone::Info));`,children:(0,v.jsxs)(h,{gap:`sm`,children:[(0,v.jsx)(r,{children:`Основной текст интерфейса`}),(0,v.jsx)(r,{tone:`muted`,children:`Без изменений`}),(0,v.jsx)(r,{tone:`ghost`,children:`Обновлено вчера`}),(0,v.jsx)(r,{tone:`ok`,children:`Сборка прошла`}),(0,v.jsx)(r,{tone:`warn`,children:`Тесты идут дольше обычного`}),(0,v.jsx)(r,{tone:`err`,children:`Развёртывание не удалось`}),(0,v.jsx)(r,{tone:`info`,children:`Выпуск запланирован`})]})})}),(0,v.jsx)(u,{id:`align`,label:`Выравнивание`,description:`Выровняй числа по концу строки, а пояснение под значком пустого состояния по центру.`,children:(0,v.jsx)(c,{layout:`block`,code:`<>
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
    .child(DsText::body("По концу строки").align(DsTextAlign::End));`,children:(0,v.jsxs)(h,{gap:`sm`,children:[(0,v.jsx)(r,{align:`start`,children:`По началу строки`}),(0,v.jsx)(r,{align:`center`,children:`По центру`}),(0,v.jsx)(r,{align:`end`,children:`По концу строки`})]})})}),(0,v.jsx)(u,{id:`links`,label:`Текстовые ссылки`,description:`Ссылка с адресом в href открывается по Enter. Значок рядом с текстом обозначает переход на внешний сайт.`,children:(0,v.jsx)(d,{})}),(0,v.jsx)(u,{id:`truncate`,label:`Усечение текста`,description:`Однострочное усечение ставит многоточие при нехватке ширины. Для ограничения абзаца по числу строк используй line-clamp-2 или DsText::line_clamp().`,children:(0,v.jsx)(c,{layout:`block`,code:`import { layoutClassName } from "@chucky23/design-system"
import { Body } from "@chucky23/design-system/react"

<div className="flex max-w-md items-center gap-2">
  <Body className={layoutClassName("shrink-0")}>Заметка</Body>
  <Body tone="muted" className={layoutClassName("min-w-0 flex-1 truncate")}>
    ${x}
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
    .child(div().flex_1().min_w_0().child(DsText::muted("${x}").truncate()));`,children:(0,v.jsxs)(p,{align:`center`,wrap:!1,className:`w-80 max-w-full`,children:[(0,v.jsx)(r,{className:t(`shrink-0`),children:`Заметка`}),(0,v.jsx)(r,{id:`truncate-note`,tone:`muted`,className:t(`min-w-0 flex-1 truncate`),children:x})]})})}),(0,v.jsx)(u,{id:`selectable`,label:`Выделение текста`,description:`Потяни указатель, чтобы выбрать фрагмент. Для всей строки переведи фокус на пример и нажми ⌘A. Скопируй выделение сочетанием ⌘C.`,children:(0,v.jsx)(c,{layout:`block`,fragment:!0,code:`${_}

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
.selectable(true);`,children:(0,v.jsx)(p,{role:`region`,"aria-label":`Выделяемый текст`,tabIndex:0,onKeyDown:g,className:`select-text`,children:(0,v.jsx)(r,{children:`Выделение работает и в тексте только для чтения: журналах, сообщениях и квитанциях.`})})})})]})}export{S as default};