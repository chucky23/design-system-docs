import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ii as t,On as n,Wi as r,ii as i,qr as a,ur as o}from"./index-UdyeAx-g.js";var s=e();function c(){return(0,s.jsx)(a,{kind:`guide`,route:`/components/show`,description:`Условная ветвь появляется по логическому признаку. React добавляет её в дерево при true и удаляет при false.`,related:(0,s.jsx)(i,{links:[{href:`/components/when`,label:`When`,description:`Условие, которое передаёт значение дочерней ветви.`}]}),children:(0,s.jsxs)(t,{id:`example`,label:`Пример`,description:`Кнопка раскрывает подробности. Атрибут aria-expanded передаёт текущее состояние.`,children:[(0,s.jsx)(n,{layout:`block`,code:`function ShowExample() {
  const [visible, setVisible] = useState(false)

  return (
    <div className="grid justify-items-start gap-4">
      <Button aria-expanded={visible} onClick={() => setVisible((value) => !value)}>
        {visible ? "Скрыть детали" : "Показать детали"}
      </Button>
      {visible && <p>Проверка завершена, ошибок нет.</p>}
    </div>
  )
}`,gpuiCode:`use gpui::{div, FluentBuilder, ParentElement};

let details = div().when(visible, |element| {
    element.child("Проверка завершена, ошибок нет.")
});`,children:(0,s.jsx)(r,{})}),(0,s.jsx)(o,{code:`import { useState } from "react"
import { Button } from "@chucky23/design-system/react"`})]})})}export{c as default};