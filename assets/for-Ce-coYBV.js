import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fi as t,Kr as n,On as r,Xn as i,lr as a,ri as o}from"./index-anwOiMyD.js";var s=e();function c(){return(0,s.jsx)(n,{kind:`guide`,route:`/components/for`,description:`Данные определяют состав и порядок дочерних элементов. В React список строят через map и назначают ключ по идентификатору записи.`,related:(0,s.jsx)(o,{links:[{href:`/components/each`,label:`Each`,description:`Связь состояния и обработчика с записью.`}]}),children:(0,s.jsxs)(t,{id:`example`,label:`Пример`,description:`Нажмите «Переставить», чтобы перенести первую строку в конец.`,children:[(0,s.jsx)(r,{layout:`block`,code:`const rows = [
  { id: "a", name: "А" },
  { id: "b", name: "Б" },
  { id: "c", name: "В" },
]

function ForExample() {
  const [items, setItems] = useState(rows)

  return (
    <div className="grid justify-items-start gap-4">
      <Button onClick={() => setItems((current) => [...current.slice(1), ...current.slice(0, 1)])}>
        Переставить
      </Button>
      <ul className="grid gap-1">
        {items.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
    </div>
  )
}`,gpuiCode:`use gpui::{div, ParentElement, Styled};

let list = div().flex().flex_col()
    .children(items.iter().map(|item| div().child(item.name.clone())));`,children:(0,s.jsx)(i,{})}),(0,s.jsx)(a,{code:`import { useState } from "react"
import { Button } from "@chucky23/design-system/react"`})]})})}export{c as default};