import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ha as t,Qa as n}from"./chunk-C3GUITPO-D03fdxoB.js";import{Fn as r,Ki as i,et as a,mi as o,ni as s,qa as c,vr as l,xn as u}from"./index-C2krkJy9.js";var d=e(),f=`import { useState } from "react"
import { DocumentView, type DocumentBlockSpec } from "@chucky23/design-system/react"

export function ReleasePlan() {
  const [blocks, setBlocks] = useState<DocumentBlockSpec[]>([
    { id: "title", kind: "heading", level: 2, text: "Перед запуском" },
    { id: "review", kind: "list", listKind: "todo", text: "Проверить сборку", checked: false },
  ])

  return (
    <DocumentView
      headerProps={{
        title: "План запуска",
        properties: [{ id: "owner", label: "Автор", value: "Анна Орлова" }],
      }}
      blocks={blocks}
      onToggleTodo={(id, checked) => setBlocks(current => current.map(block =>
        block.id === id && block.kind === "list" ? { ...block, checked } : block
      ))}
    />
  )
}`,p=`use anikin_lab_gpui::prelude::{
    DsDocBlock, DsDocBlockEntry, DsDocHeadingLevel, DsDocListKind,
    DsDocPageHeader, DsDocRun, DsDocumentView,
};

let header = DsDocPageHeader::new("header").title("План запуска");
let page = DsDocumentView::new("release").header(header).blocks([
    DsDocBlockEntry::new("title", DsDocBlock::Heading {
        level: DsDocHeadingLevel::H2,
        runs: vec![DsDocRun::text("Перед запуском")],
        placeholder: None,
    }),
    DsDocBlockEntry::new("review", DsDocBlock::ListItem {
        kind: DsDocListKind::Task { checked: false },
        runs: vec![DsDocRun::text("Проверить сборку")],
    }),
]);`,m=`use anikin_lab_gpui::prelude::{DsDocBlock, DsDocBlockEntry, DsDocRun, DsDocumentView};

let page = DsDocumentView::new("notes")
    .title("Итоги встречи")
    .block(DsDocBlockEntry::new("decision", DsDocBlock::Paragraph {
        runs: vec![DsDocRun::text("Макеты согласованы. В пятницу проверим сборку.")],
        placeholder: None,
    }));`;function h(){return(0,d.jsx)(s,{kind:`component`,route:`/components/document-editor/page`,description:`DocumentView собирает шапку и блоки в одну колонку. Разверни пример на весь экран, сравни две ширины, скрой обложку и отметь задачу.`,example:(0,d.jsx)(r,{layout:`block`,code:f,gpuiCode:p,children:(0,d.jsx)(u,{})}),imports:(0,d.jsx)(l,{from:`@chucky23/design-system/react`,names:[`DocumentView`,`DocPageHeader`,`DocParagraph`,`type DocumentBlockSpec`]}),usage:(0,d.jsx)(c,{use:[`Внутри DocumentView компоненты Heading, Paragraph, List и Blockquote автоматически получают контекст документа. Для фрагментов runs, подсказок и каретки используй соответствующие блоки редактора.`,`Передавай blocks, если приложение хранит документ как дерево. Идентификатор блока должен оставаться неизменным при переносе, иначе отметка задачи может потеряться.`,`Для управляемой задачи обновляй checked в onToggleTodo. Без checked отметка хранится внутри DocumentView до удаления задачи или размонтирования документа.`,`Для шапки с обложкой используй headerProps. Если передаёшь готовый DocPageHeader в header, задай ему ту же ширину, что и документу.`],avoid:[{text:`Показать готовую строку Markdown без действий с блоками.`,instead:{label:`Markdown`,href:`/components/markdown`}}]}),api:(0,d.jsx)(a,{items:[{name:`DocumentView`,props:[{name:`measure`,type:`"standard" | "wide"`,defaultValue:`"standard"`,description:`Максимальная ширина текста 42 или 60 rem (672 или 960 px при базовом размере 16 px). В узкой панели колонка сужается.`},{name:`title`,type:`string`,description:`Создаёт шапку с заголовком H1, если не заданы header и headerProps. Без всех трёх свойств документ начинается с тела.`},{name:`headerProps`,type:`DocPageHeaderProps`,description:`Свойства встроенной шапки. По умолчанию она наследует measure документа.`},{name:`header`,type:`ReactNode`,description:`Готовая шапка. Имеет приоритет над headerProps и title.`},{name:`blocks`,type:`readonly DocumentBlockSpec[]`,description:`Последовательность блоков. Соседние пункты с одинаковым listKind образуют список.`},{name:`children`,type:`ReactNode`,description:`Дополнительное содержимое после blocks. Для своих строк передай обработчики отдельно.`},{name:`showGutter`,type:`boolean`,defaultValue:`true`,description:`Разрешает показ кнопок слева от блоков из массива blocks.`},{name:`onAddBlock`,type:`(blockId: string) => void`,description:`Пользователь нажал плюс. Добавь блок после строки с этим идентификатором.`},{name:`onOpenBlockMenu`,type:`(blockId: string) => void`,description:`Пользователь нажал ручку блока. Открой меню действий для указанного блока.`},{name:`onToggleTodo`,type:`(blockId: string, checked: boolean) => void`,description:`Передаёт идентификатор задачи и новую отметку. Сохранение выполняет приложение.`}]},{name:`DocumentBlockSpec`,props:[{name:`id`,type:`string`,required:!0,description:`Уникальный ключ во всём документе, включая вложенные списки и колонки.`},{name:`kind`,type:`DocumentBlockSpec["kind"]`,required:!0,description:`Определяет обязательные поля. Например, heading требует level, list требует listKind, image требует alt, а math требует formula.`},{name:`children`,type:`readonly DocumentBlockSpec[]`,description:`Только для toggle. В summary передай подпись, а в children вложенные блоки.`},{name:`columns`,type:`readonly (readonly DocumentBlockSpec[])[]`,description:`Обязательное поле для columns. Каждый вложенный массив задаёт содержимое одной колонки.`}]},{name:`DocPageHeader`,props:[{name:`title`,type:`string`,defaultValue:`""`,description:`Заголовок страницы. Для разделов внутри документа используй Heading уровней 2–6.`},{name:`placeholder`,type:`string`,defaultValue:`"Без названия"`,description:`Текст вместо пустого заголовка или строки из пробелов.`},{name:`measure`,type:`"standard" | "wide"`,defaultValue:`"standard"`,description:`Ширина колонки заголовка и свойств.`},{name:`cover`,type:`string | boolean | null`,defaultValue:`null`,description:`Адрес изображения или true для обложки без изображения. Высота обложки 200 px.`},{name:`coverAlt`,type:`string`,defaultValue:`"Обложка страницы"`,description:`Альтернативный текст изображения. Для декоративной обложки передай пустую строку.`},{name:`icon`,type:`ReactNode`,description:`Значок страницы. При наличии обложки он частично перекрывает её нижний край.`},{name:`properties`,type:`readonly DocPageProperty[]`,defaultValue:`[]`,description:`У каждого свойства есть id и label, опционально value и icon. Пустое значение отображается как «Пусто».`},{name:`showDivider`,type:`boolean`,defaultValue:`true`,description:`Разделитель между шапкой и содержимым.`},{name:`showActions`,type:`boolean`,defaultValue:`false`,description:`Показывает действия без наведения. У каждой кнопки должен быть обработчик, иначе она скрыта.`},{name:`onAddIcon`,type:`() => void`,description:`Открой выбор значка и обнови icon.`},{name:`onChangeCover`,type:`() => void`,description:`Выбери первую обложку или замени текущую.`},{name:`onRemoveCover`,type:`() => void`,description:`Установи cover в null, чтобы убрать обложку.`}]}]}),related:(0,d.jsx)(o,{links:[{label:`TypographyProvider`,href:`/components/typography`,description:`Как включить контекст документа вне редактора.`},{label:`DocParagraph`,href:`/components/document-editor/text`,description:`Как оформить текст внутри блока.`},{label:`DocListItem`,href:`/components/document-editor/list#api-doclistitem`,description:`Управляемые и локальные отметки.`},{label:`DocBlockRow`,href:`/components/document-editor/gutter`,description:`Как подключить действия строки.`}]}),children:(0,d.jsx)(i,{id:`children`,label:`Документ без модели`,description:`Если состав страницы известен заранее, передай содержимое через JSX. DocumentView задаст ширину и отступы. Редактирование текста и сохранение изменений подключаются в приложении.`,children:(0,d.jsx)(r,{layout:`block`,gpuiCode:m,code:`<DocumentView title="Итоги встречи">
  <DocParagraph>Макеты согласованы. В пятницу проверим сборку.</DocParagraph>
</DocumentView>`,children:(0,d.jsx)(n,{title:`Итоги встречи`,children:(0,d.jsx)(t,{children:`Макеты согласованы. В пятницу проверим сборку.`})})})})})}export{h as default};