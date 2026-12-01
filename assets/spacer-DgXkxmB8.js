import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{$i as t,Dn as n,Gr as r,Pi as i,cr as a}from"./index-Duso4UOL.js";var o=e();function s(){return(0,o.jsx)(r,{kind:`guide`,route:`/components/spacer`,description:`Гибкий промежуток занимает свободное место в ряду. В широком ряду он растёт, а ширина кнопок остаётся прежней.`,children:(0,o.jsxs)(i,{id:`example`,label:`Пример`,description:`Сравните расстояние между кнопками в двух рядах. Пустой элемент скрыт из дерева доступности.`,children:[(0,o.jsx)(n,{layout:`stack`,code:`function SpacerRow({ wide }: { wide: boolean }) {
  const [action, setAction] = useState("")
  return (
    <div className="grid justify-items-start gap-2">
      <div className={wide ? "flex w-60 max-w-full" : "flex w-50 max-w-full"}>
        <Button className="w-10 shrink-0" onClick={() => setAction("А")}>А</Button>
        <span aria-hidden="true" className="flex-1" />
        <Button className="w-10 shrink-0" onClick={() => setAction("Б")}>Б</Button>
      </div>
      <output>{action && "Нажата кнопка " + action}</output>
    </div>
  )
}

function SpacerExample() {
  return (
    <div className="grid justify-items-start gap-4">
      <SpacerRow wide={false} />
      <SpacerRow wide />
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, px, ParentElement, Styled};

let row = div()
    .flex()
    .w(px(200.))
    .child(DsButton::new("a").label("А"))
    .child(div().flex_1())
    .child(DsButton::new("b").label("Б"));`,children:(0,o.jsx)(t,{})}),(0,o.jsx)(a,{code:`import { useState } from "react"
import { Button } from "@chucky23/design-system/react"`})]})})}export{s as default};