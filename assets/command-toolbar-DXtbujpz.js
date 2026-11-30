import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ct as t,K as n,N as r,Pt as i,lt as a,tr as o}from"./index-Cf7dLlEq.js";var s=e();function c(){return(0,s.jsx)(i,{kind:`component`,route:`/components/command-toolbar`,description:`Горизонтальная панель команд. Связанные действия собраны в группы, между ними проходит тонкая линия.`,usage:(0,s.jsx)(o,{use:[`Для команд редактора или другой рабочей области. Дай имена панели и группам. Кнопке с одной иконкой задай подпись через IconButton.label.`],avoid:[{text:`Панель списка с названием и фильтрами.`,instead:{href:`/recipes/toolbar`,label:`ToolbarRecipe`}}]}),example:(0,s.jsx)(a,{layout:`block`,code:`import { Button, CommandToolbar, IconButton, ToolbarGroup, ToolbarSeparator } from "@chucky23/design-system/react"
import { BoldIcon, RedoIcon, UndoIcon } from "@chucky23/design-system/icons"

export function EditingTools({ run }: {
  run: (command: "undo" | "redo" | "bold" | "share") => void
}) {
  return (
    <CommandToolbar aria-label="Editing tools" end={
      <Button variant="outline" onClick={() => run("share")}>Share</Button>
    }>
      <ToolbarGroup aria-label="History">
        <IconButton label="Undo" onClick={() => run("undo")}><UndoIcon /></IconButton>
        <IconButton label="Redo" onClick={() => run("redo")}><RedoIcon /></IconButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Formatting">
        <IconButton label="Bold" onClick={() => run("bold")}><BoldIcon /></IconButton>
      </ToolbarGroup>
    </CommandToolbar>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::{DsActionCluster, DsToolbar, DsToolbarSeparator};
use gpui::ParentElement as _;

DsToolbar::new("editor-toolbar")
    .accessibility_label("Editing tools")
    .dense(true)
    .bordered(false)
    .child(DsActionCluster::new().id("history").accessibility_label("History").compact(true)
        .child(undo).child(redo))
    .child(DsToolbarSeparator::new("after-history"))
    .child(DsActionCluster::new().id("formatting").accessibility_label("Formatting").compact(true)
        .child(bold))
    .trailing(share)`,children:(0,s.jsx)(n,{})}),imports:(0,s.jsx)(t,{from:`@chucky23/design-system/react`,names:[`CommandToolbar`,`ToolbarGroup`,`ToolbarSeparator`]}),api:(0,s.jsx)(r,{items:[{name:`CommandToolbar`,props:[{name:`aria-label`,type:`string`,required:!0,description:`Доступное имя набора команд.`},{name:`end`,type:`ReactNode`,description:`Действие у правого края панели.`}]},{name:`ToolbarGroup`,props:[{name:`aria-label`,type:`string`,description:`Доступное имя группы связанных команд.`}]},{name:`ToolbarSeparator`,props:[]}]})})}export{c as default};