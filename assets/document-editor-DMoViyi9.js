import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Aa as t,Da as n,Fa as r,Ha as i}from"./chunk-3QXG3GHX-BfWtjviu.js";import{$ as a,$r as o,Ha as s,Hi as c,Pn as l,bn as u,gn as d,gr as f,ui as p,vn as m,yn as h}from"./index-DoexrUUg.js";var g=e(),_=`<DocumentView title="Заметка релиза">
  <DocHeading level={2}>Изменения</DocHeading>
  <DocParagraph>Абзац документа на токенах --document-* и --doc-*.</DocParagraph>
  <DocCallout tone="tip">Выноска без рамки и боковой полосы.</DocCallout>
</DocumentView>`,v=`import * as React from "react"
import { DocumentView, DocPageHeader, type DocumentBlockSpec } from "@chucky23/design-system/react"

function DocumentExample() {
  const [blocks, setBlocks] = React.useState<DocumentBlockSpec[]>([
    { id: "h2", kind: "heading", level: 2, text: "Контракт страницы" },
    { id: "t1", kind: "list", listKind: "todo", text: "Проверить ширину текста", checked: false },
  ])

  return (
    <DocumentView
      measure="standard"
      header={
        <DocPageHeader
          title="Спецификация блочного редактора"
          cover
          properties={[{ id: "status", label: "Статус", value: "В работе" }]}
        />
      }
      blocks={blocks}
      onToggleTodo={(blockId, checked) => {
        setBlocks((current) => current.map((block) =>
          block.id === blockId && block.kind === "list" ? { ...block, checked } : block,
        ))
      }}
    />
  )
}`,y=`<DocBlockRow blockId="b1" gutterState="hovered">
  <DocParagraph>Наведение на блок показывает ручки «+» и перетаскивания.</DocParagraph>
</DocBlockRow>
<DocBlockRow blockId="b2" selected>
  <DocParagraph>Выделенный блок залит selection-bg без рамки.</DocParagraph>
</DocBlockRow>
<DocBlockRow blockId="b3" dropLine="bottom">
  <DocParagraph>Линия вставки 2 px цветом --ring.</DocParagraph>
</DocBlockRow>`,b=`<DocCallout tone="neutral">Нейтральная заметка на --element.</DocCallout>
<DocCallout tone="info">Справка на --palette-blue-faint.</DocCallout>
<DocCallout tone="tip">Совет на --palette-green-faint.</DocCallout>
<DocCallout tone="warning">Предупреждение на --palette-amber-faint.</DocCallout>
<DocCallout tone="danger">Критическое замечание на --palette-red-faint.</DocCallout>`,x=`<FormatToolbar activeMarks={["bold", "code"]} />
<BlockInsertMenu onSelect={(item) => console.log(item.id)} />
<DocColorPicker textColor="teal" backgroundColor="amber" />
<DocLinkPopover defaultValue="https://anikin.lab/rules/document" />
<DocMentionMenu items={[{ id: "p1", kind: "page", label: "Дизайн-система", path: "Chora / Доки" }]} />
<BlockActionMenu updatedLabel="Изменено 2 мин назад" />
<DocLinkPreview path={["Chora", "Контракт"]} highlightedText="selection-bg" />`;function S(){return(0,g.jsxs)(o,{kind:`component`,route:`/components/document-editor`,description:`DocumentView показывает страницу документа с шапкой, 13 видами блоков и панелями команд. За ввод текста, выделение и сохранение изменений отвечает движок приложения.`,usage:(0,g.jsx)(s,{use:[`Собирай страницу документа через DocumentView и DocPageHeader: H1 32/40 закреплён за заголовком страницы, тело документа начинается с H2 (24/32), H3 (20/28) и H4 (14/22, 600).`,`Показывай состояния служебной колонки, выделение блоков (--doc-block-selected / selection-bg) и линию вставки 2 px (--ring) через DocBlockRow и BlockDragPreview.`,`Используй BlockInsertMenu, FormatToolbar, DocColorPicker, DocLinkPopover, DocMentionMenu, BlockActionMenu и DocLinkPreview как единые оверлеи слоя --elevated без теней.`],avoid:[{text:`Статический просмотр готового Markdown без блочной структуры и оверлеев.`,instead:{label:`Markdown`,href:`/components/markdown`}},{text:`Многострочное поле обычной формы настроек или комментария.`,instead:{label:`Textarea`,href:`/components/textarea`}}]}),example:(0,g.jsx)(l,{layout:`block`,code:_,children:(0,g.jsxs)(i,{title:`Заметка релиза`,showGutter:!1,children:[(0,g.jsx)(t,{level:2,children:`Изменения`}),(0,g.jsx)(r,{children:`Абзац документа на токенах --document-* и --doc-*.`}),(0,g.jsx)(n,{tone:`tip`,children:`Выноска без рамки и боковой полосы.`})]})}),imports:(0,g.jsx)(f,{from:`@chucky23/design-system/react`,names:`DocumentView.DocPageHeader.DocBlockRow.DocRun.DocParagraph.DocHeading.DocListItem.DocQuote.DocCallout.DocToggle.DocDivider.DocCodeBlock.DocImage.DocTable.DocColumns.DocMath.DocPageLink.BlockInsertMenu.DEFAULT_BLOCK_INSERT_ITEMS.FormatToolbar.DocColorPicker.DocLinkPopover.DocMentionMenu.BlockActionMenu.DocLinkPreview.BlockDragPreview.DOCUMENT_COLORS.DOCUMENT_COLOR_PALETTE.DOCUMENT_COLOR_LABELS.documentColorLabel.getDocumentColorTextVar.getDocumentColorFaintVar`.split(`.`)}),api:(0,g.jsx)(a,{items:[{name:`DocumentView / DocPageHeader`,props:[{name:`measure`,type:`"standard" | "wide"`,defaultValue:`"standard"`,description:`Максимальная ширина текста 672 px (42rem) или 960 px (60rem). В узкой панели колонка сужается.`},{name:`cover / icon / properties`,type:`string | boolean | null / ReactNode / readonly DocPageProperty[]`,description:`Обложка высотой 200 px. Иконка в рамке 64 px заходит на обложку на 32 px. Без обложки иконка занимает 48 px. Высота строки свойства от 28 px.`},{name:`blocks`,type:`readonly DocumentBlockSpec[]`,description:`Блоки из модели редактора. Сохраняй их идентификаторы. Если у задачи задан checked, в обработчике onToggleTodo(blockId: string, checked: boolean) обнови checked по идентификатору и передай новый массив blocks.`},{name:`onAddBlock / onOpenBlockMenu`,type:`(blockId: string) => void`,description:`Включают добавление блока и вызов меню. В автоматическом режиме видны только кнопки с обработчиками.`}]},{name:`DocBlockRow / DocRun`,props:[{name:`gutterState`,type:`"auto" | "idle" | "hovered" | "handle-hovered" | "selected"`,defaultValue:`"auto"`,description:`Состояние служебной колонки ручек 44 px в 4 px слева от меры.`},{name:`selected / dragging / dropLine`,type:`boolean / boolean / "none" | "top" | "bottom" | "left" | "right"`,description:`Заливка выделения selection-bg, прозрачность переноса 40 % и линия вставки 2 px --ring.`},{name:`bold / italic / code / strike / link / color / highlight / mention`,type:`DocRunProps`,description:`Строчные стили пробега текста с цветами палитры и подложками palette-*-faint.`}]},{name:`BlockInsertMenu / FormatToolbar / DocColorPicker / DocLinkPopover / DocMentionMenu / BlockActionMenu / DocLinkPreview`,props:[{name:`query / activeIndex / onSelect`,type:`string / number / (item) => void`,description:`В меню вставки и упоминаний activeIndex отсчитывается от нуля по видимым пунктам после фильтрации и группировки. Enter и пробел выбирают активный пункт.`},{name:`activeMarks / blockType / textColor / backgroundColor`,type:`FormatMark[] / string / DocumentColor / DocumentColor`,description:`Состояние плавающей панели форматирования 32 px и выбора цвета 2 × 10 тонов.`},{name:`updatedLabel / onTurnInto / onDuplicate / onDelete`,type:`string / callbacks`,description:`Действия меню блока с подменю, сочетанием ⌘D, опасным удалением и метой 11 px.`}]}]}),related:(0,g.jsx)(p,{links:[{label:`Markdown`,href:`/components/markdown`,description:`Статический рендер Markdown.`},{label:`Latex`,href:`/components/latex`,description:`Математические формулы TeX в MathML и GPUI.`},{label:`DropdownMenu`,href:`/components/dropdown-menu`,description:`Каноническая основа BlockActionMenu.`},{label:`Popover`,href:`/components/popover`,description:`Поповеры и HoverCard для оверлеев редактора.`}]}),children:[(0,g.jsx)(c,{id:`document-page-specimen`,label:`Эталонная страница целиком`,description:`Нажми «На весь экран», чтобы сравнить ширину текста 672 и 960 px. Скрывай обложку и иконку, отмечай задачи и наводи указатель на блоки, чтобы увидеть действия слева.`,children:(0,g.jsx)(l,{code:v,layout:`block`,children:(0,g.jsx)(u,{})})}),(0,g.jsx)(c,{id:`document-gutter-states`,label:`Служебная колонка, выделение, перенос и линия вставки`,description:`Все шесть визуальных состояний строки блока: покой, наведение на блок, наведение на ручку, выделенный блок (selection-bg), перенос с копией BlockDragPreview и горизонтальная либо вертикальная линия вставки 2 px (--ring).`,children:(0,g.jsx)(l,{code:y,layout:`block`,children:(0,g.jsx)(m,{})})}),(0,g.jsx)(c,{id:`document-callouts-palette`,label:`Пять тонов выноски и палитра текста`,description:`Выноски без рамки и цветной полосы на мягких подложках и все десять тонов текста с маркерами выделения palette-*-faint.`,children:(0,g.jsx)(l,{code:b,layout:`block`,children:(0,g.jsx)(d,{})})}),(0,g.jsx)(c,{id:`document-overlays`,label:`Оверлеи редактора`,description:`Плавающая панель форматирования 32 px, меню вставки по «/» с группами и пустым результатом, выбор цвета 2 × 10 тонов, правка ссылки с ошибкой, упоминания по «@», меню блока и карточка внутренней ссылки.`,children:(0,g.jsx)(l,{code:x,layout:`block`,children:(0,g.jsx)(h,{})})})]})}export{S as default};