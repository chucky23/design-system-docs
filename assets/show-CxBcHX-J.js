import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{An as t,Ki as n,Ri as r,Yr as i,fr as a,oi as o}from"./index-AeIHd5Ef.js";var s=e();function c(){return(0,s.jsx)(i,{kind:`guide`,route:`/components/show`,description:`Условная ветвь появляется по логическому признаку. React добавляет её в дерево при true и удаляет при false.`,related:(0,s.jsx)(o,{links:[{href:`/components/when`,label:`When`,description:`Условие, которое передаёт значение дочерней ветви.`}]}),children:(0,s.jsxs)(r,{id:`example`,label:`Пример`,description:`Кнопка раскрывает подробности. Атрибут aria-expanded передаёт текущее состояние.`,children:[(0,s.jsx)(t,{layout:`block`,code:`function ShowExample() {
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
});`,children:(0,s.jsx)(n,{})}),(0,s.jsx)(a,{code:`import { useState } from "react"
import { Button } from "@chucky23/design-system/react"`})]})})}export{c as default};