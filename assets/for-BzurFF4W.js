import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ii as t,On as n,Xn as r,ii as i,qr as a,ur as o}from"./index-j55N72K5.js";var s=e();function c(){return(0,s.jsx)(a,{kind:`guide`,route:`/components/for`,description:`Данные определяют состав и порядок дочерних элементов. В React список строят через map и назначают ключ по идентификатору записи.`,related:(0,s.jsx)(i,{links:[{href:`/components/each`,label:`Each`,description:`Связь состояния и обработчика с записью.`}]}),children:(0,s.jsxs)(t,{id:`example`,label:`Пример`,description:`Нажмите «Переставить», чтобы перенести первую строку в конец.`,children:[(0,s.jsx)(n,{layout:`block`,code:`const rows = [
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
    .children(items.iter().map(|item| div().child(item.name.clone())));`,children:(0,s.jsx)(r,{})}),(0,s.jsx)(o,{code:`import { useState } from "react"
import { Button } from "@chucky23/design-system/react"`})]})})}export{c as default};