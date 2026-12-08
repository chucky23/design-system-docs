import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{An as t,Ri as n,Yr as r,fr as i,ir as a}from"./index-BAhkJEHU.js";var o=e();function s(){return(0,o.jsx)(r,{kind:`guide`,route:`/components/fragment`,description:`React.Fragment группирует соседние узлы в JSX. Все три кнопки остаются прямыми детьми одного ряда и имеют одинаковые интервалы.`,children:(0,o.jsxs)(n,{id:`example`,label:`Пример`,description:`Перейдите по кнопкам А, Б и В клавишей Tab и активируйте каждую клавишей Enter. Порядок появится под рядом.`,children:[(0,o.jsx)(t,{layout:`block`,code:`function FragmentExample() {
  const [events, setEvents] = useState<string[]>([])
  const add = (name: string) => setEvents((current) => [...current, name])

  return (
    <div className="grid justify-items-start gap-4">
      <div className="flex flex-wrap gap-2">
        <Fragment>
          <Button onClick={() => add("А")}>А</Button>
          <Button onClick={() => add("Б")}>Б</Button>
        </Fragment>
        <Button onClick={() => add("В")}>В</Button>
      </div>
      <output>{events.join(", ")}</output>
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, ParentElement, Styled};

let row = div().flex().gap(cx.design().spacing.md)
    .children([DsButton::new("a").label("А"), DsButton::new("b").label("Б")])
    .child(DsButton::new("c").label("В"));`,children:(0,o.jsx)(a,{})}),(0,o.jsx)(i,{code:`import { Fragment, useState } from "react"
import { Button } from "@chucky23/design-system/react"`})]})})}export{s as default};