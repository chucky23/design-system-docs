import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Mi as t}from"./chunk-PLRC2EL5-CCXdulZN.js";import{Av as n,Cu as r,Eu as i,Mt as a,bl as o,cf as s,dc as c,fc as l,fu as u,hc as d,mc as f,pc as p}from"./chunk-A3QK63JQ-BpvP45fo.js";import{$ as m,An as h,Fs as g,Ia as _,Ra as v,Ri as y,Yr as b,di as x,fr as S,ks as C,oi as w}from"./index-BAhkJEHU.js";function T(e){if(!(e.metaKey||e.ctrlKey)||e.shiftKey||e.altKey||e.key.toLowerCase()!==`a`)return;let t=e.currentTarget,n=t.ownerDocument.getSelection();if(!n)return;let r=t.ownerDocument.createRange(),i=t.querySelector(`p`);i&&(r.selectNodeContents(i),n.removeAllRanges(),n.addRange(r),e.preventDefault(),e.stopPropagation())}var E=`import type { KeyboardEvent } from "react"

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
`,D=e(),O=`"default" | "muted" | "ghost" | "ok" | "warn" | "err" | "info"`,k=`"start" | "center" | "end"`,A=`Проверьте изменения в настройках уведомлений перед началом следующего спринта.`;function j(){return(0,D.jsxs)(b,{kind:`component`,route:`/components/typography`,description:`Текстовые компоненты: заголовки, абзацы, списки и подписи. Цвет задаёт tone, а не className.`,usage:(0,D.jsx)(v,{use:[`Заголовки, абзацы, списки и подписи вне типов экрана и рецептов.`],avoid:[{text:`Заголовок страницы: его рисует WorkspacePage.`,instead:{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`}},{text:`Заголовок раздела с действиями.`,instead:{href:`/recipes/section-header`,label:`SectionHeaderRecipe`}},{text:`Текст документа из Markdown.`,instead:{href:`/components/markdown`,label:`Markdown`}}]}),example:(0,D.jsxs)(h,{layout:`stack`,code:`<H3>Сводка по спринту</H3>
<Lead>Закрыто 18 задач из 24.</Lead>
<Body>Две задачи заблокированы внешней интеграцией.</Body>
<Muted>Обновлено 12 минут назад</Muted>`,children:[(0,D.jsx)(l,{children:`Сводка по спринту`}),(0,D.jsx)(u,{children:`Закрыто 18 задач из 24.`}),(0,D.jsx)(a,{children:`Две задачи заблокированы внешней интеграцией.`}),(0,D.jsx)(s,{children:`Обновлено 12 минут назад`})]}),imports:(0,D.jsx)(S,{from:`@chucky23/design-system/react`,names:[`H1`,`H2`,`H3`,`H4`,`H5`,`H6`,`Body`,`Lead`,`Muted`,`List`,`ListItem`,`EntityId`,`InlineCode`,`SectionBlock`,`SubsectionHeader`,`EyebrowLabel`]}),api:(0,D.jsx)(m,{items:[{name:`H1, H2, H3, H4, H5, H6`,props:[{name:`children`,type:`ReactNode`,description:`Текст. Размеры: H1 32 px, H2 24, H3 20, H4 14, H5 13, H6 11 px SF Pro.`},{name:`tone`,type:O,defaultValue:`"default"`,description:`Цветовая роль. Сигнальные ok, warn, err и info только для статуса.`},{name:`align`,type:k,description:`Выравнивание текста. start прижимает к началу строки, слева, center ставит по центру, end прижимает к концу строки.`},{name:`id`,type:`string`,description:`Якорь и aria-labelledby.`},{name:`className`,type:`LayoutClassName`,description:`Только раскладка, собирается через layoutClassName().`},{name:`style`,type:`SafeStyle`,description:`Стиль без цветовых свойств.`}]},{name:`Body, Lead, Muted`,props:[{name:`children`,type:`ReactNode`,description:`Текст. Body 13 px и Muted 13 px (интерфейс), Lead 14 px (документ). Muted всегда приглушённый.`},{name:`as`,type:`"p" | "span"`,defaultValue:`"p"`,description:`Только Muted: span для встроенного приглушённого текста внутри абзаца или label.`},{name:`tone`,type:O,defaultValue:`"default"`,description:`Цветовая роль. У Muted не меняется.`},{name:`align`,type:k,description:`Выравнивание текста. start прижимает к началу строки, слева, center ставит по центру, end прижимает к концу строки.`},{name:`id`,type:`string`,description:`id элемента: якорь для ссылки или aria-describedby.`},{name:`className`,type:`LayoutClassName`,description:`Утилиты раскладки: отступы снаружи, ширина, сетка. Кегль и цвет задаёт роль.`},{name:`style`,type:`SafeStyle`,description:`Стиль без цветовых свойств.`}]},{name:`List`,props:[{name:`ordered`,type:`boolean`,defaultValue:`false`,description:`Нумерованный список вместо маркированного.`},{name:`children`,type:`ListItem[]`,description:`Пункты. Вложенный List идёт внутри ListItem.`},{name:`id`,type:`string`,description:`id элемента: якорь для ссылки или aria-describedby.`}]},{name:`ListItem`,props:[{name:`children`,type:`ReactNode`,description:`Содержимое пункта.`},{name:`id`,type:`string`,description:`id элемента: якорь для ссылки или aria-describedby.`}]},{name:`EntityId`,props:[{name:`children`,type:`ReactNode`,required:!0,description:`Ключ сущности в тексте. SF Mono, приглушённый цвет, без переноса.`},{name:`aria-label`,type:`string`,description:`Читаемое имя, если ключ неясен на слух.`}]},{name:`InlineCode`,props:[{name:`children`,type:`ReactNode`,description:`Команда, переменная или путь внутри абзаца. SF Mono 11 px на фоне muted. Принимает пропсы code.`}]},{name:`SectionBlock`,props:[{name:`label`,type:`string`,required:!0,description:`Заголовок раздела.`},{name:`description`,type:`ReactNode`,description:`Пояснение под заголовком.`},{name:`actions`,type:`ReactNode`,description:`Действия в шапке раздела.`},{name:`children`,type:`ReactNode`,required:!0,description:`Содержимое раздела.`},{name:`headingLevel`,type:`2 | 3 | 4`,defaultValue:`2`,description:`Уровень заголовка подписи.`},{name:`spacing`,type:`"default" | "none"`,defaultValue:`"default"`,description:`none убирает нижний отступ.`},{name:`marker`,type:`boolean`,defaultValue:`true`,description:`Записывает data-marker на заголовок. Видимого знака нет.`}]},{name:`SubsectionHeader`,props:[{name:`title`,type:`ReactNode`,required:!0,description:`Заголовок подраздела.`},{name:`description`,type:`ReactNode`,description:`Строка под заголовком.`},{name:`actions`,type:`ReactNode`,description:`Действия справа.`},{name:`as`,type:`"h2" | "h3" | "h4"`,defaultValue:`"h2"`,description:`Тег заголовка.`},{name:`id`,type:`string`,description:`id элемента: якорь для ссылки или aria-describedby.`}]},{name:`EyebrowLabel`,props:[{name:`children`,type:`ReactNode`,description:`Подпись раздела, 11 px SF Pro.`},{name:`tone`,type:`"muted" | "ghost"`,defaultValue:`"muted"`,description:`Контраст подписи.`},{name:`size`,type:`"sm" | "default"`,defaultValue:`"default"`,description:`Оба размера дают 11 px, различие зарезервировано.`},{name:`as`,type:`"span" | "p" | "h2" | "h3" | "h4" | "h5" | "h6"`,defaultValue:`"span"`,description:`Тег элемента.`},{name:`marker`,type:`boolean`,defaultValue:`false`,description:`Записывает data-marker, видимого знака нет.`}]}]}),related:(0,D.jsx)(w,{links:[{href:`/foundations/typography`,label:`Типографика`,description:`Шрифты, шкала кегля и ритм.`},{href:`/components/markdown`,label:`Markdown`,description:`Текст документа из разметки.`},{href:`/components/code-block`,label:`CodeBlock`,description:`Многострочный код.`}]}),children:[(0,D.jsx)(y,{id:`headings`,label:`Заголовки`,description:`H1 один на экран и рисуется страничной оболочкой. В содержимом начинай с H2 или H3.`,children:(0,D.jsxs)(h,{layout:`block`,code:`<H2>Название сущности</H2>
<H3>Раздел</H3>
<H4>Подраздел</H4>
<H5>Группа</H5>
<H6>Служебная подпись</H6>`,children:[(0,D.jsx)(c,{children:`Название сущности`}),(0,D.jsx)(l,{children:`Раздел`}),(0,D.jsx)(p,{children:`Подраздел`}),(0,D.jsx)(f,{children:`Группа`}),(0,D.jsx)(d,{children:`Служебная подпись`})]})}),(0,D.jsx)(y,{id:`tones`,label:`Тона`,description:`Сигнальный тон нужен, когда строка сообщает итог проверки: сборка прошла, развёртывание упало. Тон ghost — для приглушённых подписей без смысла.`,children:(0,D.jsxs)(h,{layout:`stack`,code:`<Body tone="ok">Сборка прошла</Body>
<Body tone="warn">Тесты идут дольше обычного</Body>
<Body tone="err">Развёртывание не удалось</Body>
<Body tone="info">Выпуск запланирован</Body>
<Body tone="ghost">Без изменений</Body>`,children:[(0,D.jsx)(a,{tone:`ok`,children:`Сборка прошла`}),(0,D.jsx)(a,{tone:`warn`,children:`Тесты идут дольше обычного`}),(0,D.jsx)(a,{tone:`err`,children:`Развёртывание не удалось`}),(0,D.jsx)(a,{tone:`info`,children:`Выпуск запланирован`}),(0,D.jsx)(a,{tone:`ghost`,children:`Без изменений`})]})}),(0,D.jsx)(y,{id:`align`,label:`Выравнивание`,description:`Когда текст стоит в колонке чисел или под центрированным знаком пустого состояния.`,children:(0,D.jsxs)(h,{layout:`stack`,code:`<Body align="start">По началу строки</Body>
<Body align="center">По центру</Body>
<Body align="end">По концу строки</Body>`,children:[(0,D.jsx)(a,{align:`start`,children:`По началу строки`}),(0,D.jsx)(a,{align:`center`,children:`По центру`}),(0,D.jsx)(a,{align:`end`,children:`По концу строки`})]})}),(0,D.jsx)(y,{id:`list`,label:`Списки`,description:`Маркированный список для однородных пунктов, нумерованный — для шагов по порядку.`,children:(0,D.jsxs)(h,{layout:`stack`,code:`<List>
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
</List>`,children:[(0,D.jsxs)(r,{children:[(0,D.jsxs)(i,{children:[`Реестр`,(0,D.jsxs)(r,{children:[(0,D.jsxs)(i,{children:[`Фильтры`,(0,D.jsx)(r,{children:(0,D.jsx)(i,{children:`Сохранённые`})})]}),(0,D.jsx)(i,{children:`Группировка`})]})]}),(0,D.jsx)(i,{children:`Доска`})]}),(0,D.jsxs)(r,{ordered:!0,children:[(0,D.jsxs)(i,{children:[`Установить пакет`,(0,D.jsxs)(r,{ordered:!0,children:[(0,D.jsx)(i,{children:`Выбрать версию`}),(0,D.jsxs)(i,{children:[`Настроить реестр`,(0,D.jsx)(r,{ordered:!0,children:(0,D.jsxs)(i,{children:[(0,D.jsx)(o,{children:`.npmrc`}),` в корне проекта`]})})]})]})]}),(0,D.jsx)(i,{children:`Подключить стили`})]})]})}),(0,D.jsx)(y,{id:`inline`,label:`Ключ и код в тексте`,description:`Когда в тексте есть ключ задачи или команда: EntityId и InlineCode набирают их моноширинным шрифтом.`,children:(0,D.jsxs)(h,{layout:`stack`,code:`<Body><EntityId>TASK-4211</EntityId> Разобрать дубли</Body>
<Body>Выполни <InlineCode>npm run tokens:build</InlineCode> и перезапусти сервер.</Body>`,children:[(0,D.jsxs)(a,{children:[(0,D.jsx)(C,{children:`TASK-4211`}),` Разобрать дубли`]}),(0,D.jsxs)(a,{children:[`Выполни `,(0,D.jsx)(o,{children:`npm run tokens:build`}),` и перезапусти сервер.`]})]})}),(0,D.jsx)(y,{id:`links`,label:`Текстовые ссылки`,description:`Ссылка с адресом в href открывается по Enter. Значок рядом с текстом обозначает переход на внешний сайт.`,children:(0,D.jsx)(_,{})}),(0,D.jsx)(y,{id:`truncate`,label:`Однострочное усечение`,description:`Текст занимает место после подписи и заканчивается многоточием, если ширины не хватает. Полное значение остаётся доступно при чтении с экрана.`,children:(0,D.jsx)(h,{layout:`block`,code:`import { layoutClassName } from "@chucky23/design-system"
import { Body } from "@chucky23/design-system/react"

<div className="flex items-center gap-2">
  <Body className={layoutClassName("shrink-0")}>Заметка</Body>
  <Body tone="muted" className={layoutClassName("min-w-0 flex-1 truncate")}>
    ${A}
  </Body>
</div>`,children:(0,D.jsxs)(x,{align:`center`,wrap:!1,children:[(0,D.jsx)(a,{className:t(`shrink-0`),children:`Заметка`}),(0,D.jsx)(a,{id:`truncate-note`,tone:`muted`,className:t(`min-w-0 flex-1 truncate`),children:A})]})})}),(0,D.jsx)(y,{id:`selectable`,label:`Выделение и копирование текста`,description:`Потяните указатель, чтобы выбрать фрагмент. Для всей строки переведите фокус на пример и нажмите ⌘A. Скопируйте выделение сочетанием ⌘C.`,children:(0,D.jsx)(h,{layout:`stack`,fragment:!0,code:`${E}

<section aria-label="Выделяемый текст" tabIndex={0} onKeyDown={selectAll} className="select-text">
  <Body>Выделение работает и в тексте только для чтения: журналах, сообщениях и квитанциях.</Body>
</section>`,children:(0,D.jsx)(x,{role:`region`,"aria-label":`Выделяемый текст`,tabIndex:0,onKeyDown:T,className:`select-text`,children:(0,D.jsx)(a,{children:`Выделение работает и в тексте только для чтения: журналах, сообщениях и квитанциях.`})})})}),(0,D.jsx)(y,{id:`section-labels`,label:`Подзаголовок и подпись`,description:`Когда внутри раздела нужна группа с пояснением или короткая подпись над блоком.`,children:(0,D.jsxs)(h,{layout:`stack`,code:`<SubsectionHeader title="Источники" description="Подключены три." />
<EyebrowLabel>Оболочки</EyebrowLabel>`,children:[(0,D.jsx)(n,{title:`Источники`,description:`Подключены три.`}),(0,D.jsx)(g,{children:`Оболочки`})]})})]})}export{j as default};