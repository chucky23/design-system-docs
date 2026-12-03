import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{$r as r}from"./chunk-PLRC2EL5-vHRxM-rv.js";import{eh as i,m as a,p as o,tn as s}from"./chunk-3Y56BUBG-5a43ZFLR.js";import{$ as c,Fa as l,Fi as u,Kr as d,On as f,ci as p,ha as m,lr as h,ot as g,ri as _,ta as v}from"./index-OyuUBOIV.js";var y=e(t(),1),b=n(),x=`<ActionBar placement="docked">
  <Button size="sm" variant="ghost">Отмена</Button>
  <Button size="sm">Сохранить</Button>
</ActionBar>`,S=`import { useState } from "react"

function ToggleableActionBar() {
  const [open, setOpen] = useState(true)
  return (
    <>
      <Button size="sm" variant="outline" onClick={() => setOpen((value) => !value)}>
        {open ? "Скрыть панель" : "Показать панель"}
      </Button>
      <ActionBar open={open} placement="floating">
        <Button size="sm" variant="ghost">Сбросить</Button>
        <Button size="sm">Сохранить</Button>
      </ActionBar>
    </>
  )
}`,C=`<BulkActionBar count={3} onClear={() => {}}>
  <Button size="sm" variant="ghost">В архив</Button>
  <Button size="sm" variant="soft" tone="danger">Удалить</Button>
</BulkActionBar>`,w=`<ActionSheet
  open={false}
  onOpenChange={() => {}}
  title="Действия с документом"
  actions={[
    { id: "duplicate", label: "Дублировать", onSelect: () => {} },
    { id: "delete", label: "Удалить", destructive: true, onSelect: () => {} },
  ]}
/>`,T=`<QuickActions
  actions={[
    { id: "new", label: "Новая задача", shortcut: "⌘N" },
    { id: "locked", label: "Недоступное действие", disabled: true },
    { id: "export", label: "Экспорт JSON", shortcut: "⌘E" },
  ]}
  onSelect={() => {}}
/>`,E=`use anikin_lab_gpui::prelude::{
    DsActionBar, DsActionBarPlacement, DsActionSheet, DsActionSheetItem,
    DsBulkActionBar, DsButton, DsQuickActionItem, DsQuickActions,
};

let bar = DsActionBar::new()
    .placement(DsActionBarPlacement::Floating)
    .child(DsButton::new("save").label("Сохранить"));
let bulk = DsBulkActionBar::new("bulk", 3)
    .on_clear(|_, _| {})
    .action(DsButton::new("arch").label("В архив"));
let sheet = DsActionSheet::new("sheet")
    .open(true)
    .title("Действия")
    .action(DsActionSheetItem::new("dup", "Дублировать"));
let quick = DsQuickActions::new("quick")
    .action(DsQuickActionItem::new("new", "Новая задача").shortcut("⌘N"))
    .action(DsQuickActionItem::new("locked", "Недоступно").disabled(true))
    .action(DsQuickActionItem::new("exp", "Экспорт").shortcut("⌘E"));`;function D(){let[e,t]=(0,y.useState)(3),[n,D]=(0,y.useState)(!1),[O,k]=(0,y.useState)(!0),[A,j]=(0,y.useState)(`Ожидание команды`);return(0,b.jsxs)(d,{kind:`component`,route:`/components/action-bars`,description:`Панели группировки команд: закреплённая или плавающая ActionBar, контекстная панель массового выбора BulkActionBar, модальный список ActionSheet с отдельной отменой и клавиатурный список QuickActions.`,usage:(0,b.jsx)(l,{use:[`ActionBar — полоса подтверждения внизу формы или плавающая панель с нейтральной рамкой без теней.`,`BulkActionBar — появляется только при непустом выделении (count > 0) и даёт быстрый сброс выбора.`,`ActionSheet — компактный выбор действия с отделённой кнопкой «Отмена» и закрытием по Escape.`,`QuickActions — быстрые команды с клавиатурными сочетаниями KeyHint и навигацией стрелками с пропуском disabled.`],avoid:[{text:`Верхняя панель инструментов над реестром с поиском и фильтрами.`,instead:{label:`ToolbarRecipe`,href:`/recipes/toolbar`}},{text:`Полноценная палитра поиска по всему приложению.`,instead:{label:`Command`,href:`/components/command`}}]}),example:(0,b.jsx)(f,{title:`Закреплённая полоса (docked)`,code:x,gpuiCode:E,layout:`block`,children:(0,b.jsxs)(v,{gap:`xs`,children:[(0,b.jsx)(m,{tone:`label`,children:`Закреплённая полоса (placement="docked")`}),(0,b.jsxs)(g,{border:!0,surface:`card`,children:[(0,b.jsx)(g,{padding:`md`,children:(0,b.jsx)(m,{tone:`muted`,children:`Несохранённые изменения формы параметров.`})}),(0,b.jsxs)(o,{placement:`docked`,children:[(0,b.jsx)(r,{size:`sm`,variant:`ghost`,onClick:()=>j(`Docked: Отмена`),children:`Отмена`}),(0,b.jsx)(r,{size:`sm`,onClick:()=>j(`Docked: Сохранить`),children:`Сохранить`})]})]}),(0,b.jsxs)(m,{tone:`muted`,"data-testid":`action-bars-status`,children:[`Последнее событие: `,A]})]})}),imports:(0,b.jsx)(h,{from:`@chucky23/design-system/react`,names:[`ActionBar`,`BulkActionBar`,`ActionSheet`,`QuickActions`,`Button`]}),api:(0,b.jsx)(c,{items:[{name:`ActionBar`,props:[{name:`placement`,type:`"docked" | "floating"`,defaultValue:`"docked"`,description:`Закреплённая полоса у нижней границы или плавающая панель с нейтральной рамкой.`},{name:`align`,type:`"start" | "center" | "end"`,defaultValue:`"end"`,description:`Горизонтальное выравнивание действий.`},{name:`open`,type:`boolean`,defaultValue:`true`,description:`Скрывает панель при значении false.`}]},{name:`BulkActionBar`,props:[{name:`count`,type:`number`,required:!0,description:`Число выбранных элементов; при 0 панель не монтируется.`},{name:`countLabel`,type:`(count: number) => string`,description:`Форматирует подпись счётчика выбранных элементов.`},{name:`onClear`,type:`() => void`,description:`Обработчик кнопки снятия выбора.`}]},{name:`ActionSheet`,props:[{name:`open`,type:`boolean`,required:!0,description:`Управляет видимостью листа действий.`},{name:`onOpenChange`,type:`(open: boolean) => void`,required:!0,description:`Вызывается при закрытии панели.`},{name:`actions`,type:`readonly ActionSheetAction[]`,required:!0,description:`Список действий листа.`},{name:`cancelLabel`,type:`string`,defaultValue:`"Отмена"`,description:`Подпись отделённой кнопки отмены.`}]},{name:`QuickActions`,props:[{name:`actions`,type:`readonly QuickActionItem[]`,required:!0,description:`Список быстрых действий с необязательными shortcut и disabled.`},{name:`onSelect`,type:`(action: QuickActionItem) => void`,description:`Общий обработчик активации пункта.`},{name:`searchable`,type:`boolean`,defaultValue:`false`,description:`Добавляет поле фильтрации над списком.`}]}]}),related:(0,b.jsx)(_,{links:[{href:`/components/action-buttons`,label:`ActionButtons`,description:`Плавающая кнопка, подтверждения и вспомогательные кнопки.`},{href:`/components/selection-area`,label:`SelectionArea`,description:`Выбор элементов для связки с BulkActionBar.`}]}),children:[(0,b.jsx)(u,{id:`action-bar`,label:`Панель действий (ActionBar)`,description:`Оба режима — docked и floating — используют слои поверхностей и нейтральную рамку без теней; open управляет видимостью панели.`,children:(0,b.jsx)(f,{code:S,layout:`block`,children:(0,b.jsxs)(v,{gap:`sm`,children:[(0,b.jsx)(p,{gap:`sm`,align:`center`,children:(0,b.jsx)(r,{size:`sm`,variant:`outline`,onClick:()=>k(e=>!e),children:O?`Скрыть панель`:`Показать панель`})}),(0,b.jsxs)(o,{open:O,placement:`floating`,children:[(0,b.jsx)(r,{size:`sm`,variant:`ghost`,onClick:()=>j(`ActionBar: Сбросить`),children:`Сбросить`}),(0,b.jsx)(r,{size:`sm`,onClick:()=>j(`ActionBar: Сохранить`),children:`Сохранить`})]})]})})}),(0,b.jsx)(u,{id:`bulk-action-bar`,label:`Панель массовых действий (BulkActionBar)`,description:`Появляется только при count > 0, отображает счётчик, набор команд и кнопку снятия выбора.`,children:(0,b.jsx)(f,{code:C,layout:`block`,children:(0,b.jsxs)(v,{gap:`sm`,children:[(0,b.jsxs)(p,{gap:`sm`,align:`center`,wrap:!0,children:[(0,b.jsx)(r,{size:`sm`,variant:`outline`,"data-testid":`bulk-set-3`,onClick:()=>t(3),children:`Выбрать 3`}),(0,b.jsx)(r,{size:`sm`,variant:`outline`,"data-testid":`bulk-set-0`,onClick:()=>t(0),children:`Очистить (0)`}),(0,b.jsxs)(m,{tone:`muted`,"data-testid":`bulk-count-status`,children:[`Выбрано сейчас: `,e]})]}),(0,b.jsxs)(s,{count:e,onClear:()=>t(0),children:[(0,b.jsx)(r,{size:`sm`,variant:`ghost`,onClick:()=>j(`Bulk: В архив`),children:`В архив`}),(0,b.jsx)(r,{size:`sm`,variant:`soft`,tone:`danger`,onClick:()=>j(`Bulk: Удалить`),children:`Удалить`})]})]})})}),(0,b.jsx)(u,{id:`action-sheet`,label:`Лист действий (ActionSheet)`,description:`Отделяет кнопку «Отмена» от списка действий, закрывается по Escape и возвращает фокус инициатору.`,children:(0,b.jsx)(f,{code:w,layout:`block`,children:(0,b.jsxs)(v,{gap:`sm`,children:[(0,b.jsx)(p,{gap:`sm`,align:`center`,children:(0,b.jsx)(r,{size:`sm`,variant:`outline`,"data-testid":`open-action-sheet`,onClick:()=>D(!0),children:`Открыть ActionSheet`})}),(0,b.jsx)(a,{open:n,onOpenChange:D,title:`Действия с документом`,description:`Выберите операцию или закройте лист клавишей Escape.`,actions:[{id:`duplicate`,label:`Дублировать`,onSelect:()=>j(`ActionSheet: Дублировать`)},{id:`export`,label:`Экспортировать`,onSelect:()=>j(`ActionSheet: Экспортировать`)},{id:`delete`,label:`Удалить документ`,destructive:!0,onSelect:()=>j(`ActionSheet: Удалить`)}],onCancel:()=>j(`ActionSheet: Отмена`)})]})})}),(0,b.jsx)(u,{id:`quick-actions`,label:`Быстрые действия (QuickActions)`,description:`Стрелки ArrowDown и ArrowUp перемещают активный пункт с пропуском отключённых действий, а Enter запускает выбранную команду.`,children:(0,b.jsx)(f,{code:T,layout:`block`,children:(0,b.jsx)(i,{"aria-label":`Быстрые команды`,actions:[{id:`new`,label:`Новая задача`,shortcut:`⌘N`},{id:`locked`,label:`Архивация недоступна`,disabled:!0},{id:`export`,label:`Экспорт JSON`,shortcut:`⌘E`}],onSelect:e=>j(`QuickActions: ${e.label}`)})})})]})}export{D as default};