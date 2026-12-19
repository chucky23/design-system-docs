import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Sn as r,ci as i,vn as a}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{co as o,fo as s,lo as c,oo as l,so as u}from"./chunk-C3GUITPO-D03fdxoB.js";import{i as d,o as f,r as p,s as m,t as h}from"./chunk-2LWONE6V-BJz0UONJ.js";import{$o as g,Ea as _,Fn as v,Ki as y,Oo as b,at as x,et as S,fa as C,mi as w,ni as T,qa as E,vr as D,yi as O}from"./index-C9Nott8Z.js";var k=e(t(),1),A=n(),j=[{id:`progress`,title:`В работе`},{id:`done`,title:`Готово`}],M=[{id:`TM-202`,title:`Описать типы экрана`,columnId:`progress`},{id:`TM-203`,title:`Собрать снимки тёмной темы`,columnId:`progress`},{id:`TM-204`,title:`Выпустить версию 9.0.0`,columnId:`done`}],N=`import { useRef, useState } from "react"

type Move = { itemId: string; fromColumnId: string; toColumnId: string }

function BoardExample() {
  const [tasks, setTasks] = useState(initialTasks)
  const [announcement, setAnnouncement] = useState("")
  const focusItem = useRef<string | null>(null)

  function move({ itemId, fromColumnId, toColumnId }: Move, focusAfter = false) {
    const destination = columns.find((column) => column.id === toColumnId)
    if (!destination || fromColumnId === toColumnId) return

    if (focusAfter) focusItem.current = itemId
    setTasks((items) => items.map((item) => item.id === itemId ? { ...item, columnId: toColumnId } : item))
    setAnnouncement(\`\${itemId}: \${destination.title}\`)
  }

  return (
    <>
      <BoardSurface
        aria-label="Задачи спринта"
        columns={columns}
        items={tasks}
        getColumnId={(column) => column.id}
        getItemId={(item) => item.id}
        getItemColumnId={(item) => item.columnId}
        onMove={move}
        renderColumn={(column, children, state) => (
          <Card>
            <CardHeader>
              <CardTitle>{column.title} ({state.items.length})</CardTitle>
              <CardDescription>Карточек в колонке</CardDescription>
            </CardHeader>
            <CardContent>
              {state.items.length ? children : <EmptyState><EmptyStateTitle>Нет задач</EmptyStateTitle></EmptyState>}
            </CardContent>
          </Card>
        )}
        renderCard={(item, state) => {
          const destination = item.columnId === "progress" ? columns[1] : columns[0]
          return (
            <BoardCardRecipe
              title={item.id}
              description={item.title}
              meta={state.dragging ? "Перемещение" : undefined}
              footer={
                <Button
                  ref={(node) => {
                    if (node && focusItem.current === item.id) {
                      focusItem.current = null
                      node.focus()
                    }
                  }}
                  size="xs"
                  tone="neutral"
                  variant="outline"
                  onClick={() => move({ itemId: item.id, fromColumnId: item.columnId, toColumnId: destination.id }, true)}
                >
                  Переместить {item.id} в «{destination.title}»
                </Button>
              }
            />
          )
        }}
      />
      <span className="sr-only" role="status">{announcement}</span>
    </>
  )
}`,P=[{id:`A`,title:`Задача A`,columnId:`col-x`},{id:`B`,title:`Задача B`,columnId:`col-x`}],F=[{id:`col-x`,label:`Колонка X`},{id:`col-y`,label:`Колонка Y`}];function I(){let[e,t]=(0,k.useState)(M),[n,I]=(0,k.useState)(``),L=(0,k.useRef)(null),[R,z]=(0,k.useState)(P),[B,V]=(0,k.useState)(`preview`),[H,U]=(0,k.useState)(null),[W,G]=(0,k.useState)(null),[K,q]=(0,k.useState)(0),J=e=>t=>{z(n=>n.map(n=>n.id===t.id?{...n,columnId:e}:n)),G(`${t.id} → ${e}`),q(e=>e+1)},Y=()=>{z(P),U(null),G(null),q(0)};function X({itemId:e,fromColumnId:n,toColumnId:r},i=!1){let a=j.find(e=>e.id===r);!a||n===r||(i&&(L.current=e),t(t=>t.map(t=>t.id===e?{...t,columnId:r}:t)),I(`${e}: ${a.title}`))}return(0,A.jsxs)(T,{kind:`component`,route:`/surfaces/board-surface`,description:`Доска колонок с переносом карточек мышью или кнопкой. Данные хранит приложение. Бери её для небольшой доски внутри раздела, когда целый экран доски не нужен.`,example:(0,A.jsxs)(v,{fragment:!0,layout:`block`,code:N,children:[(0,A.jsx)(g,{"aria-label":`Задачи спринта`,columns:j,items:e,getColumnId:e=>e.id,getItemId:e=>e.id,getItemColumnId:e=>e.columnId,onMove:X,renderColumn:(e,t,n)=>(0,A.jsxs)(h,{children:[(0,A.jsxs)(f,{children:[(0,A.jsxs)(m,{children:[e.title,` (`,n.items.length,`)`]}),(0,A.jsx)(d,{children:`Карточек в колонке`})]}),(0,A.jsx)(p,{children:n.items.length?t:(0,A.jsx)(a,{children:(0,A.jsx)(r,{children:`Нет задач`})})})]}),renderCard:(e,t)=>{let n=e.columnId===`progress`?j[1]:j[0];return(0,A.jsx)(b,{title:e.id,description:e.title,meta:t.dragging?`Перемещение`:void 0,footer:(0,A.jsxs)(i,{ref:t=>{t&&L.current===e.id&&(L.current=null,t.focus())},size:`xs`,tone:`neutral`,variant:`outline`,onClick:()=>X({itemId:e.id,fromColumnId:e.columnId,toColumnId:n.id},!0),children:[`Переместить `,e.id,` в «`,n.title,`»`]})})}}),(0,A.jsx)(_,{as:`span`,className:`sr-only`,role:`status`,children:n})]}),imports:(0,A.jsx)(D,{code:`import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, EmptyState, EmptyStateTitle } from "@chucky23/design-system/react"
import { BoardSurface } from "@chucky23/design-system/surfaces/board-surface"
import { BoardCardRecipe } from "@chucky23/design-system/recipes/board-card"`}),usage:(0,A.jsx)(E,{placement:[{screen:{href:`/screens/document`,label:`Документ`},slot:`sections[].content`},{screen:{href:`/screens/overview`,label:`Обзор`},slot:`sections[].content`}],use:[`Подзадачи эпика по колонкам статусов в разделе документа.`,`Короткая доска ревью в разделе обзора: ждут, в работе, готово.`],avoid:[{text:`Доска спринта на весь экран с поиском, фильтрами и порядком внутри колонки.`,instead:{href:`/screens/board`,label:`Доска`}},{text:`Карточка внутри колонки.`,instead:{href:`/recipes/board-card`,label:`BoardCardRecipe`}}]}),api:(0,A.jsx)(S,{items:[{name:`BoardSurface`,props:[{name:`columns`,type:`TColumn[]`,required:!0,description:`Колонки слева направо, обычно статусы задачи.`},{name:`items`,type:`TItem[]`,required:!0,description:`Карточки всех колонок.`},{name:`getColumnId`,type:`(column) => string`,required:!0,description:`Стабильный идентификатор колонки.`},{name:`getItemId`,type:`(item) => string`,required:!0,description:`Стабильный идентификатор карточки.`},{name:`getItemColumnId`,type:`(item) => string`,required:!0,description:`Колонка, в которой лежит карточка.`},{name:`renderColumn`,type:`(column, children, { columnId, column, items }) => ReactNode`,required:!0,description:`Рамка колонки. children — отрисованные карточки.`},{name:`renderCard`,type:`(item, { columnId, dragging }) => ReactNode`,required:!0,description:`Карточка. dragging истинно, пока её тянут.`},{name:`onMove`,type:`({ itemId, fromColumnId, toColumnId }) => void`,description:`Намерение перенести карточку. Данные обновляет приложение.`}]}]}),related:(0,A.jsx)(w,{links:[{href:`/recipes/board-card`,label:`BoardCardRecipe`,description:`Карточка для слота renderCard.`},{href:`/screens/board`,label:`Доска`,description:`Тип экрана с порядком внутри колонки и переносом с клавиатуры.`},{href:`/components/kanban`,label:`KanbanBoard`,description:`Готовая доска на dnd-kit.`}]}),children:[(0,A.jsx)(y,{id:`without-mouse`,label:`Перенос без мыши`,description:`Когда карточку переносят с клавиатуры или скринридером: кнопка переносит её в другую колонку, фокус остаётся на кнопке, пустая колонка говорит, что задач нет.`,children:(0,A.jsx)(v,{fragment:!0,layout:`block`,code:`<BoardSurface
  aria-label="Доска задач"
  columns={columns}
  items={tasks}
  getColumnId={(column) => column.id}
  getItemId={(task) => task.id}
  getItemColumnId={(task) => task.columnId}
  onMove={move}
  renderColumn={(column, children, state) => (
    <Card>
      <CardHeader><CardTitle>{column.title} ({state.items.length})</CardTitle></CardHeader>
      <CardContent>
        {state.items.length ? children : <EmptyState><EmptyStateTitle>Нет задач</EmptyStateTitle></EmptyState>}
      </CardContent>
    </Card>
  )}
  renderCard={(task) => (
    <BoardCardRecipe
      title={task.id}
      description={task.title}
      footer={
        <Button size="xs" tone="neutral" variant="outline" onClick={() => move({ itemId: task.id, fromColumnId: task.columnId, toColumnId: "done" }, true)}>
          Переместить {task.id} в «Готово»
        </Button>
      }
    />
  )}
/>`,children:(0,A.jsx)(x,{})})}),(0,A.jsx)(y,{id:`drag-drop`,label:`Примитивы переноса: Draggable, DropTarget и DragOverlay`,description:`Повторно используемый типизированный перенос по ID, отделённый от файлового DropZone. Цель проверяет тип и canDrop, предпросмотр следует за указателем без тени и исчезает после отмены или принятия.`,children:(0,A.jsx)(v,{fragment:!0,layout:`block`,code:`import {
  DragDropProvider,
  Draggable,
  DropTarget,
  DragOverlay,
  DragPreview,
  useDragDrop,
} from "@chucky23/design-system/react"

// Внутри DragDropProvider состояние текущей сессии доступно через useDragDrop().
<DragDropProvider>
  <DropTarget targetId="col-x" accept={["task"]} canDrop={(item) => item.sourceId !== "col-x"} onDrop={handleDrop}>
    <Draggable dragId="A" dragType="task" sourceId="col-x" label="Задача A">Задача A</Draggable>
  </DropTarget>
  <DropTarget targetId="col-y" accept={["task"]} canDrop={(item) => item.sourceId !== "col-y"} onDrop={handleDrop}>
    Колонка Y
  </DropTarget>
  <DragOverlay>{(item) => <DragPreview>{item.label ?? item.id}</DragPreview>}</DragOverlay>
</DragDropProvider>`,gpuiCode:`use anikin_lab_gpui::prelude::{
    DsDragPayload, DsDragPreview, DsDragPreviewVariant, DsDraggable, DsDropTarget,
};
use gpui::ParentElement as _;

let payload = DsDragPayload::new("A", "task", "Задача A").source_id("col-x");
let card = DsDraggable::new("drag-a", payload).preview_variant(DsDragPreviewVariant::Ghost);
let target = DsDropTarget::new("target-y", "col-y")
    .accept_kind("task")
    .on_drop_payload(|item, _window, _cx| {
        let _id = &item.id;
    })
    .child(card);`,children:(0,A.jsxs)(l,{onDragStart:e=>U(e.id),onDragEnd:()=>U(null),children:[(0,A.jsxs)(C,{gap:`sm`,children:[(0,A.jsxs)(O,{align:`center`,children:[(0,A.jsx)(i,{size:`xs`,tone:`neutral`,variant:B===`preview`?`secondary`:`outline`,onClick:()=>V(`preview`),children:`DragPreview`}),(0,A.jsx)(i,{size:`xs`,tone:`neutral`,variant:B===`ghost`?`secondary`:`outline`,onClick:()=>V(`ghost`),children:`DragGhost`}),(0,A.jsx)(i,{size:`xs`,tone:`neutral`,variant:`ghost`,onClick:Y,children:`Сбросить`}),(0,A.jsx)(_,{as:`span`,tone:`muted`,"data-testid":`dnd-live-status`,children:H?`Перенос: ${H}`:W?`Последний перенос: ${W} (${K})`:`Перетащи задачу A или B в колонку Y либо нажми Space.`})]}),(0,A.jsx)(O,{align:`stretch`,gap:`md`,children:F.map(e=>{let t=R.filter(t=>t.columnId===e.id);return(0,A.jsxs)(s,{targetId:e.id,accept:[`task`],canDrop:t=>t.sourceId!==e.id,onDrop:J(e.id),className:`flex min-h-28 flex-1 flex-col gap-2`,children:[(0,A.jsxs)(_,{as:`span`,tone:`strong`,children:[e.label,` (`,t.length,`)`]}),t.length>0?t.map(e=>(0,A.jsx)(c,{dragId:e.id,dragType:`task`,sourceId:e.columnId,label:e.title,children:e.title},e.id)):(0,A.jsx)(_,{as:`span`,tone:`muted`,children:`Перетащи сюда задачу`})]},e.id)})})]}),(0,A.jsx)(u,{children:e=>(0,A.jsx)(o,{variant:B,children:e.label??e.id})})]})})})]})}export{I as default};