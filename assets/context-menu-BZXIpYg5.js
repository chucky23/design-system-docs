import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ea as t,ba as n,va as r}from"./chunk-PZGEDZXQ-CRNDQzG1.js";import{$ as i,Q as a,Z as o,et as s,nt as c,ot as l,st as u}from"./chunk-IRENLJAK-ijbp1ceU.js";import{Dn as d,Gr as f,Kt as p,Pa as m,Pi as h,Q as g,cr as _,ni as v}from"./index-Duso4UOL.js";var y=e(),b=`// shortcut в пункте только показывает сочетание. Действие регистрирует приложение:
// onKeyDown строки в фокусе или useShortcut, как в образце ниже.
<ContextMenu>
  <ContextMenuTrigger render={<li tabIndex={0} />}>TASK-0042 Разобрать дубли уведомлений</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuGroup>
      <ContextMenuLabel>TASK-0042</ContextMenuLabel>
      <ContextMenuItem shortcut="Meta+E"><EditIcon />Переименовать</ContextMenuItem>
      <ContextMenuItem shortcut="Shift+Meta+C"><CopyIcon />Копировать ссылку</ContextMenuItem>
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuGroup>
      <ContextMenuLabel>Приоритет</ContextMenuLabel>
      <ContextMenuRadioGroup defaultValue="P1">
        <ContextMenuRadioItem value="P1">P1</ContextMenuRadioItem>
        <ContextMenuRadioItem value="P2">P2</ContextMenuRadioItem>
        <ContextMenuRadioItem value="P3">P3</ContextMenuRadioItem>
      </ContextMenuRadioGroup>
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuItem variant="danger"><DeleteIcon />Удалить</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`;function x(){return(0,y.jsxs)(f,{kind:`component`,route:`/components/context-menu`,description:`Действия над строкой, карточкой или узлом дерева по правой кнопке мыши, клавише меню или Shift+F10. Пункты и опасный пункт те же, что у DropdownMenu, окно открывается у курсора.`,usage:(0,y.jsx)(m,{use:[`Действия над строкой реестра, карточкой доски или узлом дерева.`,`Быстрый путь к действиям, у которых уже есть кнопка или меню «Ещё».`],avoid:[{text:`Единственный путь к действию: его не найти без правой кнопки.`,instead:{href:`/components/dropdown-menu`,label:`DropdownMenu`}},{text:`Выбор значения поля.`,instead:{href:`/components/select`,label:`Select`}}]}),example:(0,y.jsx)(d,{code:b,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, ParentElement as _};

let menu = DsMenu::new("task-row-menu")
    .label("TASK-0042")
    .item(DsMenuItem::new("rename", "Переименовать").shortcut("⌘E"))
    .separator()
    .radio_group(
        Some("Приоритет"),
        Some("P1"),
        [DsMenuItem::new("P1", "P1"), DsMenuItem::new("P2", "P2")],
    )
    .separator()
    .item(DsMenuItem::new("delete", "Удалить").destructive(true));

let row = div()
    .child("TASK-0042 Разобрать дубли уведомлений")
    .ds_context_menu("task-row-ctx", menu);`,children:(0,y.jsx)(p,{})}),imports:(0,y.jsx)(_,{code:`import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuActionRow,
  ContextMenuAction,
} from "@chucky23/design-system/react"
import { CopyIcon, DeleteIcon, EditIcon } from "@chucky23/design-system/icons"`}),api:(0,y.jsx)(g,{items:[{name:`ContextMenu`,props:[{name:`open, defaultOpen, onOpenChange`,type:`boolean, boolean, (open: boolean) => void`,description:`Управление открытием.`}]},{name:`ContextMenuTrigger`,props:[{name:`render`,type:`ReactElement`,defaultValue:`<div />`,description:`Элемент области: строка, карточка, узел. Для клавиатуры область или элемент внутри получает фокус.`},{name:`className`,type:`string`,description:`Раскладка области.`}]},{name:`ContextMenuContent`,props:[{name:`className`,type:`string`,description:`Раскладка окна. Окно стоит у курсора, с клавиатуры — у элемента.`}]},{name:`ContextMenuItem`,props:[{name:`variant`,type:`"default" | "danger"`,defaultValue:`"default"`,description:`Опасный пункт — danger.`},{name:`shortcut`,type:`string`,description:`Сочетание в формате aria-keyshortcuts: показывается справа. Клавишу назначает приложение.`},{name:`onClick`,type:`MouseEventHandler`,description:`Действие пункта.`}]},{name:`ContextMenuRadioGroup, ContextMenuRadioItem`,props:[{name:`value, onValueChange`,type:`string, (value: string) => void`,description:`Выбранное значение группы. Выбранный пункт отмечен точкой, флажок — галочкой.`},{name:`value (у пункта)`,type:`string`,description:`Значение пункта. Подпись группы — ContextMenuLabel внутри ContextMenuGroup.`}]},{name:`ContextMenuCheckboxItem`,props:[{name:`checked, onCheckedChange`,type:`boolean, (checked: boolean) => void`,description:`Состояние флажка и его смена. Пункт тот же, что DropdownMenuCheckboxItem.`},{name:`shortcut`,type:`string`,description:`Сочетание справа, как у ContextMenuItem.`}]},{name:`ContextMenuLabel`,props:[{name:`inset`,type:`boolean`,defaultValue:`false`,description:`Отступ слева. Подпись стоит внутри ContextMenuGroup и называет объект меню, например ключ задачи.`}]},{name:`ContextMenuGroup`,props:[{name:`children`,type:`ReactNode`,required:!0,description:`Подпись ContextMenuLabel и пункты одной темы. Группы отделяет ContextMenuSeparator.`}]},{name:`ContextMenuActionRow / ContextMenuAction`,props:[{name:`label`,type:`string`,required:!0,description:`Доступное имя кнопки верхнего горизонтального ряда иконок.`},{name:`onSelect`,type:`() => void`,description:`Действие кнопки перед закрытием контекстного меню. Стрелки Left/Right перемещаются по ряду, Down переходит к списку пунктов.`}]}]}),related:(0,y.jsx)(v,{links:[{href:`/components/dropdown-menu`,label:`DropdownMenu`,description:`То же меню у кнопки «Ещё»: видимый путь к тем же действиям.`},{href:`/components/alert-dialog`,label:`AlertDialog`,description:`Подтверждение для пункта «Удалить».`},{href:`/components/key-hint`,label:`KeyHint`,description:`Как выводится сочетание в пункте.`}]}),children:[(0,y.jsx)(h,{id:`keyboard`,label:`Клавиатура`,description:`Shift+F10 или клавиша меню открывают меню у строки в фокусе, фокус сразу на первом пункте. Стрелки ходят по пунктам, Enter выполняет, Escape закрывает и возвращает фокус строке. ⌘E и ⇧⌘C на строке в фокусе выполняют пункт и без меню: образец слушает их сам, подсказка в пункте действие не регистрирует.`,children:(0,y.jsx)(d,{code:b,children:(0,y.jsx)(p,{})})}),(0,y.jsx)(h,{id:`action-row`,label:`Верхний ряд иконочных действий`,description:`ContextMenuActionRow размещает быстрые иконочные действия над списком пунктов: стрелки Left и Right перемещаются по ряду, Down переходит к обычным пунктам, Up возвращает в ряд.`,children:(0,y.jsx)(d,{code:`<ContextMenu>
  <ContextMenuTrigger render={<div tabIndex={0} />}>Нажми правой кнопкой или Shift+F10</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuActionRow>
      <ContextMenuAction label="Редактировать"><EditIcon /></ContextMenuAction>
      <ContextMenuAction label="Копировать"><CopyIcon /></ContextMenuAction>
      <ContextMenuAction label="Удалить" variant="danger"><DeleteIcon /></ContextMenuAction>
    </ContextMenuActionRow>
    <ContextMenuItem>Открыть</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem variant="danger">В архив</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,children:(0,y.jsxs)(o,{children:[(0,y.jsx)(u,{tabIndex:0,children:`TASK-0108 · Правая кнопка или Shift+F10 для меню с рядом действий`}),(0,y.jsxs)(s,{children:[(0,y.jsxs)(i,{children:[(0,y.jsx)(a,{label:`Редактировать`,children:(0,y.jsx)(t,{})}),(0,y.jsx)(a,{label:`Копировать`,children:(0,y.jsx)(r,{})}),(0,y.jsx)(a,{label:`Удалить`,variant:`danger`,children:(0,y.jsx)(n,{})})]}),(0,y.jsx)(c,{shortcut:`Meta+O`,children:`Открыть`}),(0,y.jsx)(l,{}),(0,y.jsx)(c,{variant:`danger`,children:`В архив`})]})]})})})]})}export{x as default};