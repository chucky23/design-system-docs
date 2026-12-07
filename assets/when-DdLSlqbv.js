import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{An as t,Ha as n,Ri as r,Yr as i,fr as a,oi as o}from"./index-B4SOGw9p.js";var s=e();function c(){return(0,s.jsx)(i,{kind:`guide`,route:`/components/when`,description:`Условная ветвь получает значение, если оно есть. Поле «Заметка» остаётся в дереве при появлении и удалении соседнего блока.`,related:(0,s.jsx)(o,{links:[{href:`/components/show`,label:`Show`,description:`Ветка по логическому признаку.`}]}),children:(0,s.jsxs)(r,{id:`example`,label:`Пример`,description:`Введите заметку, затем подставьте и уберите А. Текст заметки сохраняется.`,children:[(0,s.jsx)(t,{layout:`block`,code:`function WhenExample() {
  const [value, setValue] = useState<string | null>(null)

  return (
    <div className="grid justify-items-start gap-4">
      <label className="grid gap-1">
        Заметка
        <Input valueStorage="dom" />
      </label>
      <Button onClick={() => setValue((current) => current === null ? "А" : null)}>
        {value === null ? "Подставить А" : "Убрать А"}
      </Button>
      {value !== null && <p>Выбрано: {value}</p>}
    </div>
  )
}`,gpuiCode:`use gpui::{div, FluentBuilder, ParentElement};

let content = div()
    .child(note_input)
    .when_some(value, |element, label| element.child(label));`,children:(0,s.jsx)(n,{})}),(0,s.jsx)(a,{code:`import { useState } from "react"
import { Button, Input } from "@chucky23/design-system/react"`})]})})}export{c as default};