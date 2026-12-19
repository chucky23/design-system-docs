import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,Ki as n,bn as r,et as i,mi as a,ni as o,qa as s,vr as c,ya as l}from"./index-C2krkJy9.js";var u=e(),d=`import { useState } from "react"
import {
  DocColorPicker, DocRun, FormatToolbar,
  type DocumentColor, type FormatMark,
} from "@chucky23/design-system/react"

export function TextFormatting() {
  const [marks, setMarks] = useState<FormatMark[]>(["bold", "code"])
  const [block, setBlock] = useState("paragraph")
  const [color, setColor] = useState<DocumentColor>("teal")
  const [background, setBackground] = useState<DocumentColor>("amber")
  const colors = {
    textColor: color, backgroundColor: background,
    onTextColorChange: setColor, onBackgroundColorChange: setBackground,
  }

  return (
    <>
      <FormatToolbar {...colors} blockType={block} onBlockTypeChange={setBlock}
        activeMarks={marks}
        onToggleMark={mark => setMarks(current => current.includes(mark)
          ? current.filter(item => item !== mark) : [...current, mark])}
      />
      <DocRun
        bold={marks.includes("bold")} italic={marks.includes("italic")}
        strike={marks.includes("strike")} code={marks.includes("code")}
        link={marks.includes("link") ? "#api-formattoolbar" : undefined}
        color={color} highlight={background}
      >
        готовый документ
      </DocRun>
      <DocColorPicker {...colors} />
    </>
  )
}`,f=`use anikin_lab_gpui::prelude::{
    DsDocColorPicker, DsDocumentColor, DsFormatMarks, DsFormatToolbar,
};

let marks = DsFormatMarks {
    bold: true,
    code: true,
    text_color: DsDocumentColor::Teal,
    highlight_color: DsDocumentColor::Amber,
    ..Default::default()
};
let toolbar = DsFormatToolbar::new("format").marks(marks);
let picker = DsDocColorPicker::new("colors")
    .text_color(marks.text_color)
    .highlight_color(marks.highlight_color);`;function p(){return(0,u.jsx)(o,{kind:`component`,route:`/components/document-editor/formatting`,description:`FormatToolbar показывает оформление выделенного текста. Включи курсив, отключи строчный код и выбери фон в DocColorPicker. Обе палитры меняют один фрагмент.`,example:(0,u.jsx)(t,{layout:`block`,code:d,gpuiCode:f,children:(0,u.jsx)(r,{group:`formatting`})}),imports:(0,u.jsx)(c,{from:`@chucky23/design-system/react`,names:[`FormatToolbar`,`DocColorPicker`,`DocRun`,`DOCUMENT_COLORS`,`DOCUMENT_COLOR_PALETTE`,`DOCUMENT_COLOR_LABELS`,`documentColorLabel`,`getDocumentColorTextVar`,`getDocumentColorFaintVar`]}),usage:(0,u.jsx)(s,{use:[`Tab переводит фокус на последнюю активную кнопку панели. Стрелки влево и вправо перемещают фокус, Home и End переходят к краям. Сочетания из подсказок обрабатывает сам редактор.`,`При смене выделения получи тип блока, начертания и цвета из движка. Передай их в панель и обновляй после каждой команды, в том числе после отмены правки.`,`Показывай DocColorPicker отдельно, когда пользователю нужен постоянный доступ к цветам. Передавай те же значения и обработчики, что и в панель.`],avoid:[{text:`Для смены цвета блока целиком.`,instead:{label:`BlockActionMenu`,href:`/components/document-editor/menus`}},{text:`Для ввода адреса выделенной ссылки.`,instead:{label:`DocLinkPopover`,href:`/components/document-editor/links`}}]}),api:(0,u.jsx)(i,{items:[{name:`FormatToolbar`,props:[{name:`open`,type:`boolean`,defaultValue:`true`,description:`При false панель отсутствует в DOM. Позицию у выделения задаёт редактор.`},{name:`blockType`,type:`string`,defaultValue:`"paragraph"`,description:`Идентификатор текущего типа. Если совпадений нет, кнопка показывает «Текст».`},{name:`blockTypeOptions`,type:`readonly FormatBlockTypeOption[]`,description:`Варианты с полями id и label типа string. По умолчанию доступны текст, заголовки H2–H4, список, задача, цитата и выноска.`},{name:`onBlockTypeChange`,type:`(blockType: string) => void`,description:`Возвращает id выбранного типа. Примени его ко всему блоку.`},{name:`activeMarks`,type:`readonly FormatMark[]`,defaultValue:`[]`,description:`Активные кнопки получают aria-pressed. Допустимы bold, italic, strike, code и link.`},{name:`onToggleMark`,type:`(mark: FormatMark) => void`,description:`Возвращает одно действие. Для link открой правку адреса. Сочетания из подсказок регистрирует приложение.`},{name:`onMoreClick`,type:`() => void`,description:`Открывает дополнительные команды приложения по кнопке «Ещё».`},{name:`textColor`,type:`DocumentColor`,defaultValue:`"default"`,description:`Тон символов в выделении.`},{name:`backgroundColor`,type:`DocumentColor`,defaultValue:`"default"`,description:`Тон маркера под текстом.`},{name:`onTextColorChange`,type:`(color: DocumentColor) => void`,description:`Передаёт выбор из верхней сетки встроенной палитры.`},{name:`onBackgroundColorChange`,type:`(color: DocumentColor) => void`,description:`Передаёт выбор из нижней сетки встроенной палитры.`}]},{name:`DocColorPicker`,props:[{name:`textColor`,type:`DocumentColor`,defaultValue:`"default"`,description:`Тон текста. Для DocRun передай его как color.`},{name:`backgroundColor`,type:`DocumentColor`,defaultValue:`"default"`,description:`Тон фона. Для DocRun передай его как highlight.`},{name:`onTextColorChange`,type:`(color: DocumentColor) => void`,description:`Обнови цвет текста, сохранив выбор фона.`},{name:`onBackgroundColorChange`,type:`(color: DocumentColor) => void`,description:`Обнови фон, сохранив цвет текста. При сбросе приходит default.`}]}]}),related:(0,u.jsx)(a,{links:[{label:`DocRun`,href:`/components/document-editor/text`,description:`Как отобразить начертания, цвет и ссылки внутри абзаца.`},{label:`DocCallout`,href:`/components/document-editor/callouts`,description:`Смысловые тона выносок и примеры цветного текста.`}]}),children:(0,u.jsx)(n,{id:`palette`,label:`Палитра документа`,description:`Храни в документе имя тона. При смене темы цвет символов и фона изменится вместе с CSS-переменными. Значение default снимает оформление только в своей сетке.`,children:(0,u.jsx)(l,{label:`Константы и функции палитры`,columns:[{label:`Экспорт`,kind:`name`},{label:`Что возвращает`}],rows:[[`DOCUMENT_COLORS`,`Все значения DocumentColor, включая default. Подходит для проверки сохранённого значения.`],[`DOCUMENT_COLOR_PALETTE`,`Десять тонов в порядке сетки от красного до серого. Вариант по умолчанию вынесен отдельно.`],[`DOCUMENT_COLOR_LABELS`,`Русские подписи для каждого тона, включая «По умолчанию».`],[`documentColorLabel(color)`,`Строку с подписью. Например, для teal получится «Бирюзовый».`],[`getDocumentColorTextVar(color)`,`CSS-значение для текста. Для teal это var(--palette-teal-text), для default это var(--foreground).`],[`getDocumentColorFaintVar(color)`,`CSS-значение для фона. Для amber это var(--palette-amber-faint), для default это transparent.`]]})})})}export{p as default};