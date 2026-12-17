import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ni as t,Xr as n}from"./chunk-QB4JZ36M-nXyQADqD.js";import{Du as r,Mt as i,Mv as a,fc as o,gc as s,hc as c,lf as l,mc as u,pc as d,pu as f,wu as p,xl as m}from"./chunk-VV2F3ATX-yh5nInJp.js";import{$ as h,An as g,Fs as _,Ia as v,Ra as y,Ri as b,Yr as x,di as S,fr as C,ia as w,ks as T,oi as E}from"./index-D2uT5q11.js";function D(e){if(!(e.metaKey||e.ctrlKey)||e.shiftKey||e.altKey||e.key.toLowerCase()!==`a`)return;let t=e.currentTarget,n=t.ownerDocument.getSelection();if(!n)return;let r=t.ownerDocument.createRange(),i=t.querySelector(`p`);i&&(r.selectNodeContents(i),n.removeAllRanges(),n.addRange(r),e.preventDefault(),e.stopPropagation())}var O=`import type { KeyboardEvent } from "react"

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
`,k=e(),A=`"default" | "muted" | "ghost" | "ok" | "warn" | "err" | "info"`,j=`"start" | "center" | "end"`,M=`Проверь изменения в настройках уведомлений перед началом следующего спринта.`;function N(){return(0,k.jsxs)(x,{kind:`component`,route:`/components/typography`,description:`Текстовые компоненты: заголовки, абзацы, списки, ключи сущностей, строчный код и подписи. Цвет задаёт tone, а не className.`,usage:(0,k.jsx)(y,{use:[`Заголовки H2–H6, абзацы Body, Lead и Muted, списки List и подписи вне типов экрана и рецептов.`,`Ключ сущности EntityId и строчный код InlineCode внутри человеческого текста.`,`Подзаголовок подраздела SubsectionHeader с описанием и действиями, подпись блока EyebrowLabel.`],avoid:[{text:`Заголовок страницы H1: его рисует WorkspacePage.`,instead:{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`}},{text:`Тематический раздел с разделителем или шапкой.`,instead:{href:`/components/section`,label:`SectionBlock`}},{text:`Заголовок раздела с действиями в рабочем экране.`,instead:{href:`/recipes/section-header`,label:`SectionHeaderRecipe`}},{text:`Текст документа из Markdown.`,instead:{href:`/components/markdown`,label:`Markdown`}}]}),example:(0,k.jsx)(g,{layout:`block`,code:`<H3>Сводка по спринту</H3>
<Lead>Закрыто 18 задач из 24.</Lead>
<Body>Две задачи заблокированы внешней интеграцией.</Body>
<Muted>Обновлено 12 минут назад</Muted>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsHeading, DsText};
use gpui::{div, px, ParentElement as _, Styled as _};

let summary = div()
    .flex()
    .flex_col()
    .gap(px(8.0))
    .child(DsHeading::h3("Сводка по спринту"))
    .child(DsText::lead("Закрыто 18 задач из 24."))
    .child(DsText::body("Две задачи заблокированы внешней интеграцией."))
    .child(DsText::muted("Обновлено 12 минут назад"));`,children:(0,k.jsxs)(w,{gap:`sm`,children:[(0,k.jsx)(d,{children:`Сводка по спринту`}),(0,k.jsx)(f,{children:`Закрыто 18 задач из 24.`}),(0,k.jsx)(i,{children:`Две задачи заблокированы внешней интеграцией.`}),(0,k.jsx)(l,{children:`Обновлено 12 минут назад`})]})}),imports:(0,k.jsx)(C,{from:`@chucky23/design-system/react`,names:[`H1`,`H2`,`H3`,`H4`,`H5`,`H6`,`Body`,`Button`,`Lead`,`Muted`,`List`,`ListItem`,`EntityId`,`InlineCode`,`SubsectionHeader`,`EyebrowLabel`]}),api:(0,k.jsx)(h,{items:[{name:`H1, H2, H3, H4, H5, H6`,props:[{name:`children`,type:`ReactNode`,description:`Текст заголовка в SF Pro: H1 32/40 (500), H2 24/32 (500), H3 20/28 (500), H4 14/22 (600), H5 13/18 (600), H6 11/16 (500, без капса).`},{name:`tone`,type:A,defaultValue:`"default"`,description:`Цветовая роль. Сигнальные ok, warn, err и info — только для статуса данных.`},{name:`align`,type:j,defaultValue:`"start"`,description:`Горизонтальное выравнивание текста внутри контейнера.`},{name:`id`,type:`string`,description:`Идентификатор для якоря или aria-labelledby.`},{name:`className`,type:`LayoutClassName`,description:`Только утилиты раскладки через layoutClassName(). Цветовые классы запрещены.`},{name:`style`,type:`SafeStyle`,description:`Встроенный стиль без цветовых свойств.`}]},{name:`Body, Lead, Muted`,props:[{name:`children`,type:`ReactNode`,description:`Текст в SF Pro: Body и Muted 13/18 px (интерфейс), Lead 14/22 px (документ). Muted всегда использует --muted-foreground.`},{name:`as`,type:`"p" | "span"`,defaultValue:`"p"`,description:`Только Muted: span для встроенного приглушённого текста внутри абзаца или label.`},{name:`tone`,type:A,defaultValue:`"default"`,description:`Цветовая роль. У Muted не переопределяется.`},{name:`align`,type:j,defaultValue:`"start"`,description:`Горизонтальное выравнивание текста внутри контейнера.`},{name:`id`,type:`string`,description:`Идентификатор элемента для якоря или aria-describedby.`},{name:`className`,type:`LayoutClassName`,description:`Утилиты раскладки через layoutClassName(): отступы снаружи, ширина, truncate.`},{name:`style`,type:`SafeStyle`,description:`Встроенный стиль без цветовых свойств.`}]},{name:`List`,props:[{name:`ordered`,type:`boolean`,defaultValue:`false`,description:`Нумерованный список ol с иерархическими счётчиками вместо маркированного ul.`},{name:`children`,type:`ReactNode`,description:`Пункты ListItem. Вложенный List размещается внутри ListItem.`},{name:`id`,type:`string`,description:`Идентификатор списка для якоря или aria-describedby.`}]},{name:`ListItem`,props:[{name:`children`,type:`ReactNode`,description:`Содержимое пункта: текст, InlineCode или вложенный List.`},{name:`id`,type:`string`,description:`Идентификатор пункта для якоря или aria-describedby.`}]},{name:`EntityId`,props:[{name:`children`,type:`ReactNode`,required:!0,description:`Ключ сущности в тексте: SF Mono 12/16 px (11 px в мете), --muted-foreground, tabular-nums, без переноса.`},{name:`aria-label`,type:`string`,description:`Доступное имя, если ключ без контекста непонятен на слух.`}]},{name:`InlineCode`,props:[{name:`children`,type:`ReactNode`,description:`Команда, переменная или путь внутри текста: SF Mono 12/16 px на подложке --element с рамкой 1 px и радиусом 2 px. Имена с префиксом -- получают data-nowrap и не рвутся по дефису. Принимает пропсы элемента code.`}]},{name:`SubsectionHeader`,props:[{name:`title`,type:`ReactNode`,required:!0,description:`Заголовок подраздела (SF Pro 20/28 px, 600).`},{name:`description`,type:`ReactNode`,description:`Пояснение под заголовком (SF Pro 13/18 px, --muted-foreground).`},{name:`actions`,type:`ReactNode`,description:`Действия справа (shrink-0, на узкой ширине переносятся вниз).`},{name:`as`,type:`"h2" | "h3" | "h4"`,defaultValue:`"h2"`,description:`Семантический тег заголовка.`},{name:`id`,type:`string`,description:`Идентификатор блока для якоря или aria-labelledby.`},{name:`className`,type:`LayoutClassName`,description:`Только утилиты раскладки через layoutClassName().`},{name:`style`,type:`SafeStyle`,description:`Встроенный стиль без цветовых свойств.`}]},{name:`EyebrowLabel`,props:[{name:`children`,type:`ReactNode`,description:`Подпись раздела: SF Pro 11/16 px, вес 500, в записи автора без капса.`},{name:`tone`,type:`"muted" | "ghost"`,defaultValue:`"muted"`,description:`Контраст подписи: --muted-foreground или --subtle.`},{name:`size`,type:`"sm" | "default"`,defaultValue:`"default"`,description:`Оба размера дают 11/16 px, sm сохранён для совместимости.`},{name:`as`,type:`"span" | "p" | "h2" | "h3" | "h4" | "h5" | "h6"`,defaultValue:`"span"`,description:`HTML-тег элемента.`},{name:`id`,type:`string`,description:`Идентификатор для якоря или aria-labelledby.`},{name:`className`,type:`LayoutClassName`,description:`Только утилиты раскладки через layoutClassName().`},{name:`style`,type:`SafeStyle`,description:`Встроенный стиль без цветовых свойств.`},{name:`marker`,type:`boolean`,defaultValue:`false`,description:`Устарел: записывает data-marker, видимого знака // нет.`}]}]}),related:(0,k.jsx)(E,{links:[{href:`/foundations/typography`,label:`Типографика`,description:`Шрифты, шкала кегля и ритм.`},{href:`/components/section`,label:`SectionBlock`,description:`Раздел документа с разделителем и шапкой.`},{href:`/components/ellipsis-tooltip`,label:`EllipsisTooltip`,description:`Подсказка с полным текстом при усечении.`},{href:`/components/line-clamp`,label:`Ограничение строк`,description:`Обрезка абзаца по заданному числу строк.`},{href:`/components/blockquote`,label:`Blockquote`,description:`Блочная цитата с источником.`},{href:`/components/markdown`,label:`Markdown`,description:`Текст документа из разметки.`},{href:`/components/code-block`,label:`CodeBlock`,description:`Многострочный код.`}]}),children:[(0,k.jsx)(b,{id:`headings`,label:`Заголовки`,description:`H1 один на экран и рисуется страничной оболочкой. В содержимом начинай с H2 или H3.`,children:(0,k.jsx)(g,{layout:`block`,code:`<H2>Название сущности</H2>
<H3>Раздел</H3>
<H4>Подраздел</H4>
<H5>Группа</H5>
<H6>Служебная подпись</H6>`,gpuiCode:`use anikin_lab_gpui::prelude::DsHeading;
use gpui::{div, px, ParentElement as _, Styled as _};

let headings = div()
    .flex()
    .flex_col()
    .gap(px(8.0))
    .child(DsHeading::h2("Название сущности"))
    .child(DsHeading::h3("Раздел"))
    .child(DsHeading::h4("Подраздел"))
    .child(DsHeading::h5("Группа"))
    .child(DsHeading::h6("Служебная подпись"));`,children:(0,k.jsxs)(w,{gap:`sm`,children:[(0,k.jsx)(o,{children:`Название сущности`}),(0,k.jsx)(d,{children:`Раздел`}),(0,k.jsx)(u,{children:`Подраздел`}),(0,k.jsx)(c,{children:`Группа`}),(0,k.jsx)(s,{children:`Служебная подпись`})]})})}),(0,k.jsx)(b,{id:`tones`,label:`Тона`,description:`Три нейтральных уровня текста — default, muted и ghost (--subtle). Сигнальные тона ok, warn, err и info принадлежат итогам проверок и данным.`,children:(0,k.jsx)(g,{layout:`block`,code:`<Body>Основной текст интерфейса</Body>
<Body tone="muted">Вторичный текст и пояснения</Body>
<Body tone="ghost">Третичная мета и временные метки</Body>
<Body tone="ok">Сборка прошла</Body>
<Body tone="warn">Тесты идут дольше обычного</Body>
<Body tone="err">Развёртывание не удалось</Body>
<Body tone="info">Выпуск запланирован</Body>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsText, DsTextTone};
use gpui::{div, px, ParentElement as _, Styled as _};

let tones = div()
    .flex()
    .flex_col()
    .gap(px(6.0))
    .child(DsText::body("Основной текст интерфейса"))
    .child(DsText::body("Вторичный текст и пояснения").tone(DsTextTone::Muted))
    .child(DsText::body("Третичная мета и временные метки").tone(DsTextTone::Ghost))
    .child(DsText::body("Сборка прошла").tone(DsTextTone::Ok))
    .child(DsText::body("Тесты идут дольше обычного").tone(DsTextTone::Warn))
    .child(DsText::body("Развёртывание не удалось").tone(DsTextTone::Err))
    .child(DsText::body("Выпуск запланирован").tone(DsTextTone::Info));`,children:(0,k.jsxs)(w,{gap:`sm`,children:[(0,k.jsx)(i,{children:`Основной текст интерфейса`}),(0,k.jsx)(i,{tone:`muted`,children:`Вторичный текст и пояснения`}),(0,k.jsx)(i,{tone:`ghost`,children:`Третичная мета и временные метки`}),(0,k.jsx)(i,{tone:`ok`,children:`Сборка прошла`}),(0,k.jsx)(i,{tone:`warn`,children:`Тесты идут дольше обычного`}),(0,k.jsx)(i,{tone:`err`,children:`Развёртывание не удалось`}),(0,k.jsx)(i,{tone:`info`,children:`Выпуск запланирован`})]})})}),(0,k.jsx)(b,{id:`align`,label:`Выравнивание`,description:`Когда текст стоит в колонке чисел или под центрированным знаком пустого состояния.`,children:(0,k.jsx)(g,{layout:`block`,code:`<Body align="start">По началу строки</Body>
<Body align="center">По центру</Body>
<Body align="end">По концу строки</Body>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsText, DsTextAlign};
use gpui::{div, px, ParentElement as _, Styled as _};

let aligned = div()
    .flex()
    .flex_col()
    .gap(px(6.0))
    .w_full()
    .child(DsText::body("По началу строки").align(DsTextAlign::Start))
    .child(DsText::body("По центру").align(DsTextAlign::Center))
    .child(DsText::body("По концу строки").align(DsTextAlign::End));`,children:(0,k.jsxs)(w,{gap:`sm`,children:[(0,k.jsx)(i,{align:`start`,children:`По началу строки`}),(0,k.jsx)(i,{align:`center`,children:`По центру`}),(0,k.jsx)(i,{align:`end`,children:`По концу строки`})]})})}),(0,k.jsx)(b,{id:`list`,label:`Списки`,description:`Маркированный список для однородных пунктов, нумерованный — для шагов по порядку с вложенной нумерацией.`,children:(0,k.jsx)(g,{layout:`block`,code:`<List>
  <ListItem>Реестр
    <List>
      <ListItem>Фильтры
        <List>
          <ListItem>Сохранённые</ListItem>
        </List>
      </ListItem>
      <ListItem>Группировка</ListItem>
    </List>
  </ListItem>
  <ListItem>Доска</ListItem>
</List>

<List ordered>
  <ListItem>Установить пакет
    <List ordered>
      <ListItem>Выбрать версию</ListItem>
      <ListItem>Настроить реестр
        <List ordered>
          <ListItem><InlineCode>.npmrc</InlineCode> в корне проекта</ListItem>
        </List>
      </ListItem>
    </List>
  </ListItem>
  <ListItem>Подключить стили</ListItem>
</List>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsList, DsListItem, DsText};
use gpui::{div, px, ParentElement as _, Styled as _};

let unordered = DsList::new()
    .item(
        DsListItem::new("Реестр").nested(
            DsList::new()
                .item(DsListItem::new("Фильтры").nested(DsList::new().item(DsListItem::new("Сохранённые"))))
                .item(DsListItem::new("Группировка")),
        ),
    )
    .item(DsListItem::new("Доска"));

let ordered = DsList::ordered_list()
    .item(
        DsListItem::new("Установить пакет").nested(
            DsList::ordered_list()
                .item(DsListItem::new("Выбрать версию"))
                .item(
                    DsListItem::new("Настроить реестр").nested(
                        DsList::ordered_list().item(DsListItem::from_element(
                            div()
                                .flex()
                                .flex_row()
                                .items_center()
                                .gap(px(4.0))
                                .child(DsText::inline_code(".npmrc"))
                                .child(DsText::body("в корне проекта")),
                        )),
                    ),
                ),
        ),
    )
    .item(DsListItem::new("Подключить стили"));`,children:(0,k.jsxs)(w,{gap:`md`,children:[(0,k.jsxs)(p,{children:[(0,k.jsxs)(r,{children:[`Реестр`,(0,k.jsxs)(p,{children:[(0,k.jsxs)(r,{children:[`Фильтры`,(0,k.jsx)(p,{children:(0,k.jsx)(r,{children:`Сохранённые`})})]}),(0,k.jsx)(r,{children:`Группировка`})]})]}),(0,k.jsx)(r,{children:`Доска`})]}),(0,k.jsxs)(p,{ordered:!0,children:[(0,k.jsxs)(r,{children:[`Установить пакет`,(0,k.jsxs)(p,{ordered:!0,children:[(0,k.jsx)(r,{children:`Выбрать версию`}),(0,k.jsxs)(r,{children:[`Настроить реестр`,(0,k.jsx)(p,{ordered:!0,children:(0,k.jsxs)(r,{children:[(0,k.jsx)(m,{children:`.npmrc`}),` в корне проекта`]})})]})]})]}),(0,k.jsx)(r,{children:`Подключить стили`})]})]})})}),(0,k.jsx)(b,{id:`inline`,label:`Ключ, код и подпись`,description:`EntityId и InlineCode набирают ключ задачи, команду и имя токена шрифтом SF Mono. Muted с as="span" добавляет тихое уточнение в ту же строку.`,children:(0,k.jsx)(g,{layout:`block`,code:`<Body><EntityId>TASK-4211</EntityId> Разобрать дубли <Muted as="span">· обновлено 5 мин назад</Muted></Body>
<Body>Выполни <InlineCode>npm run tokens:build</InlineCode> и проверь токен <InlineCode>--signal-ok</InlineCode>.</Body>`,gpuiCode:`use anikin_lab_gpui::prelude::DsText;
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
    .child(DsText::inline_code("--signal-ok"));`,children:(0,k.jsxs)(w,{gap:`sm`,children:[(0,k.jsxs)(i,{children:[(0,k.jsx)(T,{children:`TASK-4211`}),` Разобрать дубли `,(0,k.jsx)(l,{as:`span`,children:`· обновлено 5 мин назад`})]}),(0,k.jsxs)(i,{children:[`Выполни `,(0,k.jsx)(m,{children:`npm run tokens:build`}),` и проверь токен `,(0,k.jsx)(m,{children:`--signal-ok`}),`.`]})]})})}),(0,k.jsx)(b,{id:`links`,label:`Текстовые ссылки`,description:`Ссылка с адресом в href открывается по Enter. Значок рядом с текстом обозначает переход на внешний сайт.`,children:(0,k.jsx)(v,{})}),(0,k.jsx)(b,{id:`truncate`,label:`Усечение текста`,description:`Однострочное усечение ставит многоточие при нехватке ширины. Для ограничения абзаца по числу строк используй line-clamp-2 или DsText::line_clamp().`,children:(0,k.jsx)(g,{layout:`block`,code:`import { layoutClassName } from "@chucky23/design-system"
import { Body } from "@chucky23/design-system/react"

<div className="flex max-w-md items-center gap-2">
  <Body className={layoutClassName("shrink-0")}>Заметка</Body>
  <Body tone="muted" className={layoutClassName("min-w-0 flex-1 truncate")}>
    ${M}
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
    .child(div().flex_1().min_w_0().child(DsText::muted("${M}").truncate()));`,children:(0,k.jsxs)(S,{align:`center`,wrap:!1,className:`w-80 max-w-full`,children:[(0,k.jsx)(i,{className:t(`shrink-0`),children:`Заметка`}),(0,k.jsx)(i,{id:`truncate-note`,tone:`muted`,className:t(`min-w-0 flex-1 truncate`),children:M})]})})}),(0,k.jsx)(b,{id:`selectable`,label:`Выделение текста`,description:`Потяни указатель, чтобы выбрать фрагмент. Для всей строки переведи фокус на пример и нажми ⌘A. Скопируй выделение сочетанием ⌘C.`,children:(0,k.jsx)(g,{layout:`block`,fragment:!0,code:`${O}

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
.selectable(true);`,children:(0,k.jsx)(S,{role:`region`,"aria-label":`Выделяемый текст`,tabIndex:0,onKeyDown:D,className:`select-text`,children:(0,k.jsx)(i,{children:`Выделение работает и в тексте только для чтения: журналах, сообщениях и квитанциях.`})})})}),(0,k.jsx)(b,{id:`section-labels`,label:`Подзаголовок и подпись`,description:`SubsectionHeader собирает заголовок подраздела, пояснение и действия справа. EyebrowLabel подписывает группу или карточку без капса.`,children:(0,k.jsx)(g,{layout:`block`,code:`<SubsectionHeader
  title="Источники"
  description="Подключены три активных реестра пакетов."
  actions={<Button variant="outline" size="sm">Добавить</Button>}
/>
<EyebrowLabel>Оболочки</EyebrowLabel>
<EyebrowLabel tone="ghost">Служебная метка</EyebrowLabel>`,gpuiCode:`use anikin_lab_gpui::prelude::{
    DsButton, DsButtonVariant, DsOverline, DsOverlineTone, DsSectionHeader,
};

let header = DsSectionHeader::new("Источники")
    .description("Подключены три активных реестра пакетов.")
    .action(DsButton::new("add-source").label("Добавить").variant(DsButtonVariant::Outline));
let muted_label = DsOverline::new("Оболочки");
let ghost_label = DsOverline::new("Служебная метка").tone(DsOverlineTone::Ghost);`,children:(0,k.jsxs)(w,{gap:`md`,children:[(0,k.jsx)(a,{title:`Источники`,description:`Подключены три активных реестра пакетов.`,actions:(0,k.jsx)(n,{variant:`outline`,size:`sm`,children:`Добавить`})}),(0,k.jsxs)(S,{align:`center`,children:[(0,k.jsx)(_,{children:`Оболочки`}),(0,k.jsx)(_,{tone:`ghost`,children:`Служебная метка`})]})]})})})]})}export{N as default};