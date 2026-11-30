import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ct as t,Ht as n,Pt as r,gn as i,lt as a,pt as o}from"./index-I_N8lsUq.js";var s=e();function c(){return(0,s.jsx)(r,{kind:`guide`,route:`/components/for`,description:`Данные определяют состав и порядок дочерних элементов. В React список строят через map и назначают ключ по идентификатору записи.`,related:(0,s.jsx)(n,{links:[{href:`/components/each`,label:`Each`,description:`Связь состояния и обработчика с записью.`}]}),children:(0,s.jsxs)(i,{id:`example`,label:`Пример`,description:`Нажмите «Переставить», чтобы перенести первую строку в конец.`,children:[(0,s.jsx)(a,{layout:`block`,code:`const rows = [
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
    .children(items.iter().map(|item| div().child(item.name.clone())));`,children:(0,s.jsx)(o,{})}),(0,s.jsx)(t,{code:`import { useState } from "react"
import { Button } from "@chucky23/design-system/react"`})]})})}export{c as default};