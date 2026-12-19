import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{ci as r}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{Ah as i,an as a,m as o,p as s}from"./chunk-C3GUITPO-D03fdxoB.js";import{Ea as c,Fn as l,Ki as u,et as d,fa as f,mi as p,ni as m,pr as h,qa as g,st as _,vr as v,yi as y}from"./index-C9Nott8Z.js";var b=e(t(),1),x=n(),S=`<ActionBar placement="docked">
  <Button size="sm" variant="ghost">Отмена</Button>
  <Button size="sm">Сохранить</Button>
</ActionBar>`,C=`import { useState } from "react"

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
}`,w=`<BulkActionBar count={3} onClear={() => {}}>
  <Button size="sm" variant="ghost">В архив</Button>
  <Button size="sm" variant="soft" tone="danger">Удалить</Button>
</BulkActionBar>`,T=`<ActionSheet
  open={false}
  onOpenChange={() => {}}
  title="Действия с документом"
  actions={[
    { id: "duplicate", label: "Дублировать", onSelect: () => {} },
    { id: "delete", label: "Удалить", destructive: true, onSelect: () => {} },
  ]}
/>`,E=`<QuickActions
  actions={[
    { id: "new", label: "Новая задача", shortcut: "⌘N" },
    { id: "locked", label: "Недоступное действие", disabled: true },
    { id: "export", label: "Экспорт JSON", shortcut: "⌘E" },
  ]}
  onSelect={() => {}}
/>`,D=`use anikin_lab_gpui::prelude::{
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
    .action(DsQuickActionItem::new("exp", "Экспорт").shortcut("⌘E"));`;function O(){let[e,t]=(0,b.useState)(3),[n,O]=(0,b.useState)(!1),[k,A]=(0,b.useState)(!0),[j,M]=(0,b.useState)(`Ожидание команды`);return(0,x.jsxs)(m,{kind:`component`,route:`/components/action-bars`,description:`Панели группировки команд: закреплённая или плавающая ActionBar, контекстная панель массового выбора BulkActionBar, модальный список ActionSheet с отдельной отменой и клавиатурный список QuickActions.`,usage:(0,x.jsx)(g,{use:[`ActionBar — полоса подтверждения внизу формы или плавающая панель с нейтральной рамкой без теней.`,`BulkActionBar — появляется только при непустом выделении (count > 0) и даёт быстрый сброс выбора.`,`ActionSheet — компактный выбор действия с отделённой кнопкой «Отмена» и закрытием по Escape.`,`QuickActions — быстрые команды с клавиатурными сочетаниями KeyHint и навигацией стрелками с пропуском disabled.`],avoid:[{text:`Верхняя панель инструментов над реестром с поиском и фильтрами.`,instead:{label:`ToolbarRecipe`,href:`/recipes/toolbar`}},{text:`Полноценная палитра поиска по всему приложению.`,instead:{label:`Command`,href:`/components/command`}}]}),example:(0,x.jsx)(l,{title:`Закреплённая полоса (docked)`,code:S,gpuiCode:D,layout:`block`,children:(0,x.jsxs)(h,{label:`Закреплённая полоса (placement="docked")`,children:[(0,x.jsxs)(_,{border:!0,surface:`card`,children:[(0,x.jsx)(_,{padding:`md`,children:(0,x.jsx)(c,{tone:`muted`,children:`Несохранённые изменения формы параметров.`})}),(0,x.jsxs)(s,{placement:`docked`,children:[(0,x.jsx)(r,{size:`sm`,variant:`ghost`,onClick:()=>M(`Docked: Отмена`),children:`Отмена`}),(0,x.jsx)(r,{size:`sm`,onClick:()=>M(`Docked: Сохранить`),children:`Сохранить`})]})]}),(0,x.jsxs)(c,{tone:`muted`,"data-testid":`action-bars-status`,children:[`Последнее событие: `,j]})]})}),imports:(0,x.jsx)(v,{from:`@chucky23/design-system/react`,names:[`ActionBar`,`BulkActionBar`,`ActionSheet`,`QuickActions`,`Button`]}),api:(0,x.jsx)(d,{items:[{name:`ActionBar`,props:[{name:`placement`,type:`"docked" | "floating"`,defaultValue:`"docked"`,description:`Закреплённая полоса у нижней границы или плавающая панель с нейтральной рамкой.`},{name:`align`,type:`"start" | "center" | "end"`,defaultValue:`"end"`,description:`Горизонтальное выравнивание действий.`},{name:`open`,type:`boolean`,defaultValue:`true`,description:`Скрывает панель при значении false.`}]},{name:`BulkActionBar`,props:[{name:`count`,type:`number`,required:!0,description:`Число выбранных элементов; при 0 панель не монтируется.`},{name:`countLabel`,type:`(count: number) => string`,description:`Форматирует подпись счётчика выбранных элементов.`},{name:`onClear`,type:`() => void`,description:`Обработчик кнопки снятия выбора.`}]},{name:`ActionSheet`,props:[{name:`open`,type:`boolean`,required:!0,description:`Управляет видимостью листа действий.`},{name:`onOpenChange`,type:`(open: boolean) => void`,required:!0,description:`Вызывается при закрытии панели.`},{name:`actions`,type:`readonly ActionSheetAction[]`,required:!0,description:`Список действий листа.`},{name:`cancelLabel`,type:`string`,defaultValue:`"Отмена"`,description:`Подпись отделённой кнопки отмены.`}]},{name:`QuickActions`,props:[{name:`actions`,type:`readonly QuickActionItem[]`,required:!0,description:`Список быстрых действий с необязательными shortcut и disabled.`},{name:`onSelect`,type:`(action: QuickActionItem) => void`,description:`Общий обработчик активации пункта.`},{name:`searchable`,type:`boolean`,defaultValue:`false`,description:`Добавляет поле фильтрации над списком.`}]}]}),related:(0,x.jsx)(p,{links:[{href:`/components/action-buttons`,label:`ActionButtons`,description:`Плавающая кнопка, подтверждения и вспомогательные кнопки.`},{href:`/components/selection-area`,label:`SelectionArea`,description:`Выбор элементов для связки с BulkActionBar.`}]}),children:[(0,x.jsx)(u,{id:`action-bar`,label:`Панель действий (ActionBar)`,description:`Оба режима — docked и floating — используют слои поверхностей и нейтральную рамку без теней; open управляет видимостью панели.`,children:(0,x.jsx)(l,{code:C,layout:`block`,children:(0,x.jsxs)(f,{gap:`sm`,children:[(0,x.jsx)(y,{gap:`sm`,align:`center`,children:(0,x.jsx)(r,{size:`sm`,variant:`outline`,onClick:()=>A(e=>!e),children:k?`Скрыть панель`:`Показать панель`})}),(0,x.jsxs)(s,{open:k,placement:`floating`,children:[(0,x.jsx)(r,{size:`sm`,variant:`ghost`,onClick:()=>M(`ActionBar: Сбросить`),children:`Сбросить`}),(0,x.jsx)(r,{size:`sm`,onClick:()=>M(`ActionBar: Сохранить`),children:`Сохранить`})]})]})})}),(0,x.jsx)(u,{id:`bulk-action-bar`,label:`Панель массовых действий (BulkActionBar)`,description:`Появляется только при count > 0, отображает счётчик, набор команд и кнопку снятия выбора.`,children:(0,x.jsx)(l,{code:w,layout:`block`,children:(0,x.jsxs)(f,{gap:`sm`,children:[(0,x.jsxs)(y,{gap:`sm`,align:`center`,wrap:!0,children:[(0,x.jsx)(r,{size:`sm`,variant:`outline`,"data-testid":`bulk-set-3`,onClick:()=>t(3),children:`Выбрать 3`}),(0,x.jsx)(r,{size:`sm`,variant:`outline`,"data-testid":`bulk-set-0`,onClick:()=>t(0),children:`Очистить (0)`}),(0,x.jsxs)(c,{tone:`muted`,"data-testid":`bulk-count-status`,children:[`Выбрано сейчас: `,e]})]}),(0,x.jsxs)(a,{count:e,onClear:()=>t(0),children:[(0,x.jsx)(r,{size:`sm`,variant:`ghost`,onClick:()=>M(`Bulk: В архив`),children:`В архив`}),(0,x.jsx)(r,{size:`sm`,variant:`soft`,tone:`danger`,onClick:()=>M(`Bulk: Удалить`),children:`Удалить`})]})]})})}),(0,x.jsx)(u,{id:`action-sheet`,label:`Лист действий (ActionSheet)`,description:`Отделяет кнопку «Отмена» от списка действий, закрывается по Escape и возвращает фокус инициатору.`,children:(0,x.jsx)(l,{code:T,layout:`block`,children:(0,x.jsxs)(f,{gap:`sm`,children:[(0,x.jsx)(y,{gap:`sm`,align:`center`,children:(0,x.jsx)(r,{size:`sm`,variant:`outline`,"data-testid":`open-action-sheet`,onClick:()=>O(!0),children:`Открыть ActionSheet`})}),(0,x.jsx)(o,{open:n,onOpenChange:O,title:`Действия с документом`,description:`Выберите операцию или закройте лист клавишей Escape.`,actions:[{id:`duplicate`,label:`Дублировать`,onSelect:()=>M(`ActionSheet: Дублировать`)},{id:`export`,label:`Экспортировать`,onSelect:()=>M(`ActionSheet: Экспортировать`)},{id:`delete`,label:`Удалить документ`,destructive:!0,onSelect:()=>M(`ActionSheet: Удалить`)}],onCancel:()=>M(`ActionSheet: Отмена`)})]})})}),(0,x.jsx)(u,{id:`quick-actions`,label:`Быстрые действия (QuickActions)`,description:`Стрелки ArrowDown и ArrowUp перемещают активный пункт с пропуском отключённых действий, а Enter запускает выбранную команду.`,children:(0,x.jsx)(l,{code:E,layout:`block`,children:(0,x.jsx)(i,{"aria-label":`Быстрые команды`,actions:[{id:`new`,label:`Новая задача`,shortcut:`⌘N`},{id:`locked`,label:`Архивация недоступна`,disabled:!0},{id:`export`,label:`Экспорт JSON`,shortcut:`⌘E`}],onSelect:e=>M(`QuickActions: ${e.label}`)})})})]})}export{O as default};