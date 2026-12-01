import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Ei as r,Na as i,Xr as a,Yr as o,a as s,c,d as l,f as u,i as d,ja as f,l as p,lo as m,m as h,n as g,o as _,p as v,r as y,s as b,t as x,za as S}from"./chunk-PZGEDZXQ-q0OQ8wnO.js";import{Dd as C,Gp as w,Xg as T,ep as E,hh as D,xd as O}from"./chunk-AOYWLETM-D1gMLydD.js";import{$ as k,Fa as A,Fi as j,Kr as M,On as N,ha as P,lr as F,ri as I,ta as L,xn as R}from"./index-Dfj1zuQd.js";var z=e(t(),1),B=n();function V(){let[e,t]=(0,z.useState)(`Выбери пункт в меню.`),[n,V]=(0,z.useState)(!1),[H,U]=(0,z.useState)(`updated`),[W,G]=(0,z.useState)(`Никуда не перемещено`);return(0,B.jsxs)(M,{kind:`component`,route:`/components/dropdown-menu`,description:`Короткий список действий у кнопки: сочетание клавиш справа, опасное действие окрашено отдельно. Бери его, когда действиям над записью не хватает места в строке.`,usage:(0,B.jsx)(A,{use:[`Действия над сущностью, которым не хватает места в строке.`,`Меню «Ещё» у кнопки-значка.`,`Короткий выбор режима пунктами с отметкой.`],avoid:[{text:`Выбор значения поля формы.`,instead:{href:`/components/select`,label:`Select`}},{text:`Поиск среди десятков команд.`,instead:{href:`/components/command`,label:`Command`}},{text:`Одно-два действия: их видно и без меню.`,instead:{href:`/components/button`,label:`Button`}}]}),example:(0,B.jsx)(N,{code:`<DropdownMenu>
  <DropdownMenuTrigger render={<IconButton label="Действия"><MoreIcon /></IconButton>} />
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuLabel>Инцидент</DropdownMenuLabel>
      <DropdownMenuItem shortcut="Meta+E"><EditIcon />Редактировать</DropdownMenuItem>
      <DropdownMenuItem shortcut="Shift+Meta+C"><CopyIcon />Копировать ссылку</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="danger"><DeleteIcon />Удалить</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`,gpuiCode:`use anikin_lab_gpui::design_system::{
    DsMenu, DsMenuItem, DsMenuTrigger, DsMenuTriggerVariant,
};

let menu = DsMenu::new("incident-actions")
    .item(DsMenuItem::new("edit", "Редактировать").on_click(|_, _, _| {}))
    .item(DsMenuItem::new("copy", "Копировать ссылку").on_click(|_, _, _| {}))
    .item(
        DsMenuItem::new("delete", "Удалить")
            .destructive(true)
            .on_click(|_, _, _| {}),
    );

let trigger = DsMenuTrigger::new("incident-menu", "Действия", menu)
    .variant(DsMenuTriggerVariant::Ghost)
    .accessibility_label("Действия над инцидентом");`,children:(0,B.jsx)(R,{})}),imports:(0,B.jsx)(F,{code:`import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuPortal,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  Button,
  IconButton,
  OverflowMenu,
  MenuBar,
  MegaMenu,
  SearchableMenu,
  PieMenu,
} from "@chucky23/design-system/react"
import {
  CopyIcon,
  DeleteIcon,
  EditIcon,
  MoreIcon,
} from "@chucky23/design-system/icons"`}),api:(0,B.jsx)(k,{items:[{name:`DropdownMenu`,props:[{name:`open, defaultOpen, onOpenChange`,type:`boolean, boolean, (open: boolean) => void`,description:`Управление открытием.`}]},{name:`DropdownMenuTrigger`,props:[{name:`render`,type:`ReactElement`,description:`Элемент-триггер: render={<IconButton />}.`}]},{name:`DropdownMenuContent`,props:[{name:`side`,type:`"top" | "bottom" | "left" | "right"`,defaultValue:`"bottom"`,description:`Сторона появления.`},{name:`align`,type:`"start" | "center" | "end"`,defaultValue:`"start"`,description:`Выравнивание вдоль триггера.`},{name:`sideOffset`,type:`number`,defaultValue:`4`,description:`Отступ от триггера в пикселях.`},{name:`alignOffset`,type:`number`,defaultValue:`0`,description:`Сдвиг вдоль триггера в пикселях.`}]},{name:`DropdownMenuItem`,props:[{name:`variant`,type:`"default" | "danger" | "destructive"`,defaultValue:`"default"`,description:`Опасный пункт — danger. destructive устарел, бери danger.`},{name:`shortcut`,type:`string`,description:`Сочетание в формате aria-keyshortcuts: показывается справа. Клавишу назначает приложение.`},{name:`inset`,type:`boolean`,defaultValue:`false`,description:`Отступ слева под значок других пунктов.`},{name:`onClick`,type:`MouseEventHandler`,description:`Действие пункта.`}]},{name:`DropdownMenuCheckboxItem, DropdownMenuRadioItem`,props:[{name:`checked, onCheckedChange`,type:`boolean, (checked: boolean) => void`,description:`Флажок. У DropdownMenuRadioItem выбор ведёт value группы.`},{name:`shortcut`,type:`string`,description:`Сочетание справа, как у DropdownMenuItem.`}]},{name:`DropdownMenuRadioGroup`,props:[{name:`value, onValueChange`,type:`string, (value: string) => void`,description:`Выбранное значение группы.`}]},{name:`DropdownMenuLabel`,props:[{name:`inset`,type:`boolean`,defaultValue:`false`,description:`Отступ слева. Подпись стоит внутри DropdownMenuGroup.`}]},{name:`DropdownMenuShortcut`,props:[{name:`keys`,type:`string`,description:`Сочетание для ручной разметки. Без keys выводит children в оформлении KeyHint.`}]},{name:`DropdownMenuSubContent`,props:[{name:`side`,type:`"top" | "bottom" | "left" | "right"`,defaultValue:`"right"`,description:`Подменю открывается сбоку от пункта DropdownMenuSubTrigger.`}]},{name:`OverflowMenu`,props:[{name:`items`,type:`OverflowMenuItem[]`,required:!0,description:`Пункты меню переполнения («Ещё»).`},{name:`label`,type:`string`,defaultValue:`"Ещё"`,description:`Доступное имя кнопки-триггера.`},{name:`onSelect`,type:`(id: string) => void`,description:`Вызывается при выборе пункта.`}]},{name:`MenuBar`,props:[{name:`menus`,type:`MenuBarMenuModel[]`,required:!0,description:`Разделы строки меню окна и их команды.`},{name:`onAction`,type:`(menuId: string, itemId: string) => void`,description:`Диспетчер выбранных действий.`}]},{name:`MegaMenu`,props:[{name:`sections`,type:`MegaMenuSection[]`,required:!0,description:`Разделы верхнего уровня и многоколоночные списки ссылок с описанием.`},{name:`onSelect`,type:`(sectionId: string, linkId: string) => void`,description:`Вызывается при выборе ссылки.`}]},{name:`SearchableMenu`,props:[{name:`options`,type:`SearchableMenuOption[]`,required:!0,description:`Пункты меню с нечётким поиском, ранжированием (fuzzyRankMenuItems) и подсветкой совпавших букв.`},{name:`onSelect`,type:`(option: SearchableMenuOption) => void`,description:`Вызывается при выборе пункта.`}]},{name:`PieMenu / RadialMenu`,props:[{name:`items`,type:`PieMenuItem[]`,required:!0,description:`Сектора кругового меню. Направление указателя (resolvePieSector) и стрелки выбирают сектор, центр отменяет.`},{name:`innerRadius`,type:`number`,defaultValue:`28`,description:`Радиус центральной зоны отмены в пикселях.`}]}]}),related:(0,B.jsx)(I,{links:[{href:`/components/alert-dialog`,label:`AlertDialog`,description:`Подтверждение для пункта «Удалить».`},{href:`/components/key-hint`,label:`KeyHint`,description:`Как выводится сочетание в пункте.`},{href:`/components/popover`,label:`Popover`,description:`Окно с полями вместо списка действий.`},{href:`/components/select`,label:`Select`,description:`Выбор значения поля, а не действия.`}]}),children:[(0,B.jsx)(j,{id:`open`,label:`Открытие по кнопке`,description:`Когда у строки или карточки есть кнопка «Ещё». Подпись IconButton становится именем меню для скринридера.`,children:(0,B.jsx)(N,{code:`<DropdownMenu>
  <DropdownMenuTrigger render={<IconButton label="Действия"><MoreIcon /></IconButton>} />
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuLabel>Инцидент</DropdownMenuLabel>
      <DropdownMenuItem shortcut="Meta+E"><EditIcon />Редактировать</DropdownMenuItem>
      <DropdownMenuItem shortcut="Shift+Meta+C"><CopyIcon />Копировать ссылку</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="danger"><DeleteIcon />Удалить</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`,gpuiCode:`use anikin_lab_gpui::design_system::{
    DsMenu, DsMenuItem, DsMenuTrigger, DsMenuTriggerVariant,
};

let menu = DsMenu::new("incident-actions")
    .item(DsMenuItem::new("edit", "Редактировать").on_click(|_, _, _| {}))
    .item(DsMenuItem::new("copy", "Копировать ссылку").on_click(|_, _, _| {}))
    .item(
        DsMenuItem::new("delete", "Удалить")
            .destructive(true)
            .on_click(|_, _, _| {}),
    );

let trigger = DsMenuTrigger::new("incident-menu", "Действия", menu)
    .variant(DsMenuTriggerVariant::Ghost)
    .accessibility_label("Действия над инцидентом");`,children:(0,B.jsxs)(L,{gap:`sm`,className:r(`items-start`),children:[(0,B.jsxs)(x,{children:[(0,B.jsx)(h,{render:(0,B.jsx)(a,{label:`Действия`,children:(0,B.jsx)(m,{})})}),(0,B.jsx)(y,{children:(0,B.jsxs)(d,{children:[(0,B.jsx)(_,{children:`Инцидент`}),(0,B.jsxs)(s,{shortcut:`Meta+E`,onClick:()=>t(`Редактировать`),children:[(0,B.jsx)(S,{}),`Редактировать`]}),(0,B.jsxs)(s,{shortcut:`Shift+Meta+C`,onClick:()=>t(`Копировать ссылку`),children:[(0,B.jsx)(f,{}),`Копировать ссылку`]}),(0,B.jsx)(p,{}),(0,B.jsxs)(s,{variant:`danger`,onClick:()=>t(`Удалить`),children:[(0,B.jsx)(i,{}),`Удалить`]})]})})]}),(0,B.jsx)(P,{tone:`muted`,role:`status`,children:e})]})})}),(0,B.jsx)(j,{id:`choices`,label:`Флажки и выбор`,description:`Когда меню настраивает вид списка: флажок включает режим, радиогруппа выбирает одно значение, выбранное отмечено галочкой. У каждой группы подпись.`,children:(0,B.jsx)(N,{code:`import { useState } from "react"

function ListView() {
  const [showArchived, setShowArchived] = useState(false)
  const [sort, setSort] = useState("updated")
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button tone="neutral" variant="outline" />}>Вид</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Показывать</DropdownMenuLabel>
          <DropdownMenuCheckboxItem checked={showArchived} onCheckedChange={setShowArchived}>Архивные</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Сортировка</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuRadioItem value="updated">По обновлению</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="created">По созданию</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`,children:(0,B.jsxs)(L,{gap:`sm`,className:r(`items-start`),children:[(0,B.jsxs)(x,{children:[(0,B.jsx)(h,{render:(0,B.jsx)(o,{tone:`neutral`,variant:`outline`}),children:`Вид`}),(0,B.jsxs)(y,{children:[(0,B.jsxs)(d,{children:[(0,B.jsx)(_,{children:`Показывать`}),(0,B.jsx)(g,{checked:n,onCheckedChange:V,children:`Архивные`})]}),(0,B.jsx)(p,{}),(0,B.jsxs)(d,{children:[(0,B.jsx)(_,{children:`Сортировка`}),(0,B.jsxs)(b,{value:H,onValueChange:U,children:[(0,B.jsx)(c,{value:`updated`,children:`По обновлению`}),(0,B.jsx)(c,{value:`created`,children:`По созданию`})]})]})]})]}),(0,B.jsxs)(P,{tone:`muted`,role:`status`,children:[`Архивные: `,n?`показаны`:`скрыты`,` · Сортировка: `,H===`updated`?`по обновлению`:`по созданию`]})]})})}),(0,B.jsx)(j,{id:`submenu`,label:`Подменю`,description:`Когда у действия есть цель из короткого списка, например проект для переноса задачи.`,children:(0,B.jsx)(N,{code:`<DropdownMenu>
  <DropdownMenuTrigger render={<Button tone="neutral" variant="outline" />}>Переместить</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>В начало</DropdownMenuItem>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>В проект</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuItem>Платформа</DropdownMenuItem>
        <DropdownMenuItem>Мобильное приложение</DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  </DropdownMenuContent>
</DropdownMenu>`,children:(0,B.jsxs)(L,{gap:`sm`,className:r(`items-start`),children:[(0,B.jsxs)(x,{children:[(0,B.jsx)(h,{render:(0,B.jsx)(o,{tone:`neutral`,variant:`outline`}),children:`Переместить`}),(0,B.jsxs)(y,{children:[(0,B.jsx)(s,{onClick:()=>G(`Перемещено: В начало`),children:`В начало`}),(0,B.jsxs)(l,{children:[(0,B.jsx)(v,{children:`В проект`}),(0,B.jsxs)(u,{children:[(0,B.jsx)(s,{onClick:()=>G(`Перемещено в проект: Платформа`),children:`Платформа`}),(0,B.jsx)(s,{onClick:()=>G(`Перемещено в проект: Мобильное приложение`),children:`Мобильное приложение`})]})]})]})]}),(0,B.jsx)(P,{tone:`muted`,role:`status`,children:W})]})})}),(0,B.jsx)(j,{id:`overflow-menu`,label:`Меню переполнения`,description:`Компактная кнопка «Ещё» (OverflowMenu) для дополнительных действий строки или панели инструментов.`,children:(0,B.jsx)(N,{code:`<OverflowMenu
  items={[
    { id: "edit", label: "Редактировать", shortcut: "Meta+E" },
    { id: "copy", label: "Копировать ссылку", shortcut: "Shift+Meta+C" },
    { id: "delete", label: "Удалить", variant: "danger", separatorBefore: true },
  ]}
/>`,children:(0,B.jsx)(E,{items:[{id:`edit`,label:`Редактировать`,icon:(0,B.jsx)(S,{}),shortcut:`Meta+E`},{id:`copy`,label:`Копировать ссылку`,icon:(0,B.jsx)(f,{}),shortcut:`Shift+Meta+C`},{id:`delete`,label:`Удалить`,icon:(0,B.jsx)(i,{}),variant:`danger`,separatorBefore:!0}]})})}),(0,B.jsx)(j,{id:`menu-bar`,label:`Строка меню окна`,description:`MenuBar отображает модель меню в окне, переключает разделы стрелками и передаёт команды в диспетчер.`,children:(0,B.jsx)(N,{layout:`block`,code:`<MenuBar
  menus={[
    { id: "file", label: "Файл", items: [{ id: "new", label: "Новый документ", shortcut: "Meta+N" }, { id: "save", label: "Сохранить", shortcut: "Meta+S" }] },
    { id: "edit", label: "Правка", items: [{ id: "undo", label: "Отменить", shortcut: "Meta+Z" }, { id: "copy", label: "Копировать", shortcut: "Meta+C" }] },
  ]}
/>`,children:(0,B.jsx)(C,{menus:[{id:`file`,label:`Файл`,items:[{id:`new`,label:`Новый документ`,shortcut:`Meta+N`},{id:`save`,label:`Сохранить`,shortcut:`Meta+S`},{id:`close`,label:`Закрыть вкладку`,shortcut:`Meta+W`,separatorBefore:!0}]},{id:`edit`,label:`Правка`,items:[{id:`undo`,label:`Отменить`,shortcut:`Meta+Z`},{id:`copy`,label:`Копировать`,shortcut:`Meta+C`},{id:`delete`,label:`Удалить`,variant:`danger`,separatorBefore:!0}]}]})})}),(0,B.jsx)(j,{id:`mega-menu`,label:`Многоколоночное меню`,description:`MegaMenu раскрывает панель ссылок с заголовками и описаниями под пунктом верхнего уровня.`,children:(0,B.jsx)(N,{layout:`block`,code:`<MegaMenu
  defaultOpenId="components"
  sections={[
    {
      id: "components",
      label: "Компоненты",
      columns: [
        { heading: "Действия", links: [{ id: "btn", title: "Button", description: "Кнопки и группы действий" }] },
        { heading: "Меню", links: [{ id: "ctx", title: "ContextMenu", description: "Контекстные действия и быстрый ряд" }] },
      ],
    },
  ]}
/>`,children:(0,B.jsx)(O,{defaultOpenId:`components`,sections:[{id:`components`,label:`Компоненты`,columns:[{heading:`Действия`,links:[{id:`btn`,title:`Button`,description:`Кнопки, тона и сочетания клавиш`},{id:`split`,title:`SplitButton`,description:`Основное действие и выпадающее меню`}]},{heading:`Меню`,links:[{id:`ctx`,title:`ContextMenu`,description:`Контекстные команды и верхний ряд иконок`},{id:`search-menu`,title:`SearchableMenu`,description:`Нечёткий поиск и подсветка совпадений`}]}]},{id:`foundations`,label:`Основы`,columns:[{heading:`Система`,links:[{id:`colors`,title:`Цвета`,description:`Ахроматические слои и бирюзовый акцент`},{id:`a11y`,title:`Доступность`,description:`Фокус, диктор и клавиатурная навигация`}]}]}]})})}),(0,B.jsx)(j,{id:`searchable-menu`,label:`Фильтруемое меню`,description:`SearchableMenu фильтрует и ранжирует пункты при вводе и подсвечивает совпавшие буквы.`,children:(0,B.jsx)(N,{code:`<SearchableMenu
  options={[
    { id: "copy-id", label: "Копировать ID", shortcut: "Shift+Meta+C" },
    { id: "copy-link", label: "Копировать ссылку" },
    { id: "rename", label: "Переименовать", shortcut: "Meta+E" },
  ]}
/>`,children:(0,B.jsx)(T,{options:[{id:`copy-id`,label:`Копировать ID`,shortcut:`Shift+Meta+C`},{id:`copy-link`,label:`Копировать ссылку`},{id:`rename`,label:`Переименовать`,shortcut:`Meta+E`},{id:`archive`,label:`В архив`}]})})}),(0,B.jsx)(j,{id:`pie-menu`,label:`Круговое меню`,description:`PieMenu и псевдоним RadialMenu: направление указателя и стрелки выбирают сектор, центр отменяет, клик или Enter запускают действие.`,children:(0,B.jsxs)(N,{layout:`row`,code:`<PieMenu
  items={[
    { id: "edit", label: "Правка" },
    { id: "copy", label: "Копия" },
    { id: "delete", label: "Удалить" },
    { id: "share", label: "Ссылка" },
  ]}
/>`,children:[(0,B.jsx)(w,{items:[{id:`edit`,label:`Правка`,icon:(0,B.jsx)(S,{})},{id:`copy`,label:`Копия`,icon:(0,B.jsx)(f,{})},{id:`delete`,label:`Удалить`,icon:(0,B.jsx)(i,{})},{id:`more`,label:`Ещё`,icon:(0,B.jsx)(m,{})}]}),(0,B.jsx)(D,{"aria-label":`Радиальное меню`,items:[{id:`top`,label:`Вверх`},{id:`right`,label:`Вправо`},{id:`bottom`,label:`Вниз`},{id:`left`,label:`Влево`}]})]})})]})}export{V as default};