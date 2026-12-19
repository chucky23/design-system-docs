import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,Ki as n,bn as r,et as i,mi as a,ni as o,qa as s,vr as c,ya as l}from"./index-C9Nott8Z.js";var u=e(),d=`import { useState } from "react"
import {
  BlockActionMenu, BlockInsertMenu, DEFAULT_BLOCK_INSERT_ITEMS, Input,
} from "@chucky23/design-system/react"

export function BlockCommands() {
  const [query, setQuery] = useState("")
  const [action, setAction] = useState("Выбери команду")

  return (
    <>
      <Input aria-label="Фильтр команд" value={query}
        onChange={event => setQuery(event.target.value)} />
      <BlockInsertMenu
        items={DEFAULT_BLOCK_INSERT_ITEMS}
        query={query}
        onSelect={item => setAction("Вставить блок " + item.id)}
      />
      <BlockActionMenu
        updatedLabel="Изменено 2 мин назад"
        onTurnInto={kind => setAction("Изменить тип на " + kind)}
        onColorChange={color => setAction("Цвет блока " + color)}
        onDuplicate={() => setAction("Создать копию")}
        onCopyLink={() => setAction("Скопировать ссылку")}
        onMove={() => setAction("Выбрать место")}
        onDelete={() => setAction("Подтвердить удаление")}
      />
      <output>{action}</output>
    </>
  )
}`,f=`use anikin_lab_gpui::prelude::{DsBlockActionMenu, DsBlockInsertMenu};

let insert = DsBlockInsertMenu::new("insert")
    .default_items()
    .query("список")
    .selected_index(0);
let actions = DsBlockActionMenu::new("actions")
    .edited_meta("Изменено 2 мин назад")
    .move_capabilities(false, true);`;function p(){return(0,u.jsx)(o,{kind:`component`,route:`/components/document-editor/menus`,description:`BlockInsertMenu помогает вставить новый блок по команде «/». BlockActionMenu меняет существующий блок. Введи «список» или «h2» в фильтр и открой меню за ручкой блока.`,example:(0,u.jsx)(t,{layout:`block`,code:d,gpuiCode:f,children:(0,u.jsx)(r,{group:`menus`})}),imports:(0,u.jsx)(c,{from:`@chucky23/design-system/react`,names:[`BlockInsertMenu`,`DEFAULT_BLOCK_INSERT_ITEMS`,`BlockActionMenu`]}),usage:(0,u.jsx)(s,{use:[`При вводе «/» запомни позицию курсора и передай в query текст после команды. После выбора замени команду блоком по item.id и верни фокус в редактор.`,`При открытии меню действий сохрани идентификатор текущего блока. Передай его в команды приложения через замыкание.`],avoid:[{text:`Для оформления выделенного слова.`,instead:{label:`FormatToolbar`,href:`/components/document-editor/formatting`}},{text:`Для выбора участника или страницы по «@».`,instead:{label:`DocMentionMenu`,href:`/components/document-editor/links`}}]}),api:(0,u.jsx)(i,{items:[{name:`BlockInsertMenu`,props:[{name:`items`,type:`readonly BlockInsertItem[]`,defaultValue:`DEFAULT_BLOCK_INSERT_ITEMS`,description:`Готовый набор из 17 команд. Передай свой список, если редактор поддерживает только часть блоков.`},{name:`query`,type:`string`,defaultValue:`""`,description:`Поиск подстроки в названии, группе, подсказке и ключевых словах. Регистр и пробелы по краям не учитываются.`},{name:`activeIndex`,type:`number`,description:`Индекс с нуля среди видимых команд в порядке групп. Заголовки групп не учитываются.`},{name:`defaultActiveIndex`,type:`number`,defaultValue:`0`,description:`Начальная позиция при внутреннем управлении списком.`},{name:`onActiveIndexChange`,type:`(index: number) => void`,description:`Сообщает о перемещении указателя или выборе с клавиатуры. При заданном activeIndex верни новый индекс в меню.`},{name:`onSelect`,type:`(item: BlockInsertItem) => void`,description:`Возвращает весь пункт. Вставку и закрытие списка выполняет приложение.`},{name:`onClose`,type:`() => void`,description:`Запрос на закрытие по Escape.`},{name:`emptyText`,type:`string`,defaultValue:`"Ничего не найдено"`,description:`Сообщение, если фильтр исключил все команды.`},{name:`showFooter`,type:`boolean`,defaultValue:`true`,description:`Показывает подсказку о закрытии по Escape.`}]},{name:`BlockInsertItem`,props:[{name:`id`,type:`string`,required:!0,description:`Уникальный ключ команды, например heading-2. По нему меню выбирает стандартную иконку. Для связи с активным пунктом меню создаёт отдельный идентификатор DOM.`},{name:`label`,type:`string`,required:!0,description:`Видимое название команды.`},{name:`group`,type:`BlockInsertGroup`,required:!0,description:`Группы идут в порядке «Основные», «Списки», «Медиа», «Встроенные». Внутри каждой сохраняется порядок items.`},{name:`keywords`,type:`readonly string[]`,description:`Синонимы для поиска, например h2 и heading.`},{name:`shortcut`,type:`string`,description:`Образец Markdown справа от названия. Разбор ввода остаётся в движке.`},{name:`icon`,type:`ReactNode`,description:`Заменяет стандартную иконку команды.`}]},{name:`BlockActionMenu`,props:[{name:`trigger`,type:`ReactElement`,description:`Собственная кнопка открытия. По умолчанию отображается ручка «Меню блока».`},{name:`open`,type:`boolean`,description:`Видимость меню под управлением приложения.`},{name:`defaultOpen`,type:`boolean`,description:`Начальная видимость при внутреннем управлении.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Получает запрос на открытие или закрытие.`},{name:`onTurnInto`,type:`(blockType: string) => void`,description:`Получает идентификатор типа из подменю «Превратить в», например quote.`},{name:`color`,type:`DocumentColor`,defaultValue:`"default"`,description:`Текущий цвет всего блока. В подменю он отмечен галочкой.`},{name:`onColorChange`,type:`(color: DocumentColor) => void`,description:`Возвращает выбранный тон или default при сбросе.`},{name:`onDuplicate`,type:`() => void`,description:`Запрос на создание копии. Сочетание ⌘D регистрирует приложение.`},{name:`onCopyLink`,type:`() => void`,description:`Запрос на копирование ссылки на блок.`},{name:`onMove`,type:`() => void`,description:`Открой выбор места назначения.`},{name:`onDelete`,type:`() => void`,description:`Запрос на удаление. Подтверждение или отмену операции обеспечивает приложение.`},{name:`updatedLabel`,type:`string`,description:`Готовая подпись о времени правки под списком команд.`}]}]}),related:(0,u.jsx)(a,{links:[{label:`DocBlockRow`,href:`/components/document-editor/gutter`,description:`Кнопки добавления и действий рядом со строкой.`},{label:`DocumentView`,href:`/components/document-editor/page`,description:`Отображение изменённого набора блоков.`}]}),children:(0,u.jsx)(n,{id:`keyboard`,label:`Выбор команды с клавиатуры`,description:`Введи запрос и нажми Tab, чтобы передать фокус списку. Те же клавиши работают внутри меню упоминаний.`,children:(0,u.jsx)(l,{label:`Клавиши в списке команд`,columns:[{label:`Клавиши`},{label:`Результат`}],rows:[[`↓ и ↑`,`Перемещение по результатам с переходом через край списка.`],[`Home и End`,`Переход к первому или последнему видимому пункту.`],[`Enter или пробел`,`Выбор активного пункта. При пустом списке команда не выполняется.`],[`Escape`,`Вызов onClose, в том числе при пустом списке.`]]})})})}export{p as default};