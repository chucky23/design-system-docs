import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,Ka as n,Ki as r,et as i,ni as a,qa as o,qt as s,vr as c}from"./index-C9Nott8Z.js";var l=e();function u(){return(0,l.jsx)(a,{kind:`component`,route:`/components/command-toolbar`,description:`Горизонтальная панель команд. Связанные действия собраны в группы, между ними проходит тонкая линия.`,usage:(0,l.jsx)(o,{use:[`Для команд редактора или другой рабочей области. Дай имена панели и группам. Кнопке с одной иконкой задай подпись через IconButton.label.`],avoid:[{text:`Панель списка с названием и фильтрами.`,instead:{href:`/recipes/toolbar`,label:`ToolbarRecipe`}}]}),example:(0,l.jsx)(t,{layout:`block`,code:`import { Button, CommandToolbar, IconButton, ToolbarGroup, ToolbarSeparator } from "@chucky23/design-system/react"
import { BoldIcon, RedoIcon, ShareIcon, UndoIcon } from "@chucky23/design-system/icons"

export function EditingTools({ run }: {
  run: (command: "undo" | "redo" | "bold" | "share") => void
}) {
  return (
    <CommandToolbar aria-label="Инструменты редактирования" end={
      <Button variant="outline" onClick={() => run("share")}><ShareIcon />Поделиться</Button>
    }>
      <ToolbarGroup aria-label="История">
        <IconButton label="Отменить" onClick={() => run("undo")}><UndoIcon /></IconButton>
        <IconButton label="Повторить" onClick={() => run("redo")}><RedoIcon /></IconButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Форматирование">
        <IconButton label="Полужирный" onClick={() => run("bold")}><BoldIcon /></IconButton>
      </ToolbarGroup>
    </CommandToolbar>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::{DsActionCluster, DsToolbar, DsToolbarSeparator};
use gpui::ParentElement as _;

DsToolbar::new("editor-toolbar")
    .accessibility_label("Инструменты редактирования")
    .dense(true)
    .bordered(false)
    .child(DsActionCluster::new().id("history").accessibility_label("История").compact(true)
        .child(undo).child(redo))
    .child(DsToolbarSeparator::new("after-history"))
    .child(DsActionCluster::new().id("formatting").accessibility_label("Форматирование").compact(true)
        .child(bold))
    .trailing(share)`,children:(0,l.jsx)(s,{})}),imports:(0,l.jsx)(c,{from:`@chucky23/design-system/react`,names:[`CommandToolbar`,`ToolbarGroup`,`ToolbarSeparator`,`useHistory`,`createHistory`]}),api:(0,l.jsx)(i,{items:[{name:`CommandToolbar`,props:[{name:`aria-label`,type:`string`,required:!0,description:`Доступное имя набора команд.`},{name:`end`,type:`ReactNode`,description:`Действие у правого края панели.`}]},{name:`ToolbarGroup`,props:[{name:`aria-label`,type:`string`,description:`Доступное имя группы связанных команд.`}]},{name:`ToolbarSeparator`,props:[]},{name:`useHistory(initialValue, options)`,props:[{name:`initialValue`,type:`T`,required:!0,description:`Начальный снимок состояния.`},{name:`options.maxSteps`,type:`number`,defaultValue:`100`,description:`Бюджет хранимых шагов истории: сначала удаляются старые undo, при пустом undo — дальние redo.`},{name:`options.coalesceWindowMs`,type:`number`,defaultValue:`500`,description:`Окно объединения серии ввода в один шаг.`}]},{name:`createHistory(initialValue, options)`,props:[{name:`initialValue`,type:`T`,required:!0,description:`Создаёт headless-менеджер истории (push, undo, redo, commit, reset, setMaxSteps).`}]}]}),children:(0,l.jsx)(r,{id:`undo-redo`,label:`История снимков: Undo и Redo Manager`,description:`Менеджер истории хранит снимки состояния, объединяет серию ввода в один шаг, очищает будущую ветку после новой правки и соблюдает бюджет шагов.`,children:(0,l.jsx)(t,{layout:`block`,code:`import { IconButton, Input, useHistory } from "@chucky23/design-system/react"
import { RedoIcon, UndoIcon } from "@chucky23/design-system/icons"

function NoteHistory() {
  const history = useHistory("Черновик", { maxSteps: 10, coalesceWindowMs: 500 })
  return (
    <>
      <Input value={history.value} onChange={(e) => history.set(e.target.value, { coalesce: true })} />
      <IconButton label="Отменить" disabled={!history.canUndo} onClick={history.undo}><UndoIcon /></IconButton>
      <IconButton label="Повторить" disabled={!history.canRedo} onClick={history.redo}><RedoIcon /></IconButton>
    </>
  )
}`,gpuiCode:`use std::time::{Duration, Instant};
use anikin_lab_gpui::prelude::DsHistory;

let mut history = DsHistory::new("Черновик".to_owned())
    .with_max_steps(10)
    .with_coalesce_window(Duration::from_millis(500));
history.push_coalesced("Черновик 1".to_owned(), Instant::now());
history.undo();
history.redo();`,children:(0,l.jsx)(n,{})})})})}export{u as default};