import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fi as t,Kr as n,On as r,Sn as i,lr as a,ri as o}from"./index-anwOiMyD.js";var s=e();function c(){return(0,s.jsx)(n,{kind:`guide`,route:`/components/each`,description:`Стабильный ключ связывает локальное состояние строки с записью. При перестановке черновик переезжает вместе со строкой.`,related:(0,s.jsx)(o,{links:[{href:`/components/for`,label:`For`,description:`Вывод последовательности записей.`}]}),children:(0,s.jsxs)(t,{id:`example`,label:`Пример`,description:`Введите текст в поле «Б», переставьте строки и нажмите «Применить Б» рядом с его новой позицией.`,children:[(0,s.jsx)(r,{layout:`block`,code:`const rows = [
  { id: "a", name: "А" },
  { id: "b", name: "Б" },
  { id: "c", name: "В" },
]

function EditableRow({ name, onApply }: { name: string; onApply: (value: string) => void }) {
  const [draft, setDraft] = useState("")

  return (
    <div className="flex flex-wrap items-end gap-2">
      <label className="grid gap-1">
        Поле {name}
        <Input value={draft} onChange={(event) => setDraft(event.target.value)} />
      </label>
      <Button onClick={() => onApply(draft)}>Применить {name}</Button>
    </div>
  )
}

function EachExample() {
  const [items, setItems] = useState(rows)
  const [applied, setApplied] = useState("")

  return (
    <div className="grid justify-items-start gap-4">
      <Button onClick={() => setItems((current) => [...current.slice(1), ...current.slice(0, 1)])}>
        Переставить
      </Button>
      {items.map(({ id, name }) => (
        <EditableRow key={id} name={name} onApply={(draft) => setApplied(name + " = " + draft)} />
      ))}
      <output>{applied}</output>
    </div>
  )
}`,gpuiCode:`use gpui::{div, InteractiveElement, ParentElement};

let list = div().children(rows.iter().map(|row| {
    div().id(row.id.clone()).child(row.editor.clone())
}));`,children:(0,s.jsx)(i,{})}),(0,s.jsx)(a,{code:`import { useState } from "react"
import { Button, Input } from "@chucky23/design-system/react"`})]})})}export{c as default};