import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,Wa as n,_r as r,ci as i,ei as a,et as o,fi as s}from"./index-CxmXYwmG.js";var c=e();function l(){return(0,c.jsx)(a,{kind:`component`,route:`/components/long-press`,description:`Удержание запускает отдельное действие по истечении порога. Отпускание после срабатывания удержания пропускает обычный щелчок.`,usage:(0,c.jsx)(n,{use:[`Удержите кнопку 700 мс, затем отпустите. Нажмите снова и отведите указатель до истечения порога, чтобы отменить жест.`,`Действие удержания доступно отдельной кнопкой, которую можно активировать с клавиатуры.`],avoid:[{text:`Единственный способ выполнить основное действие.`,instead:{href:`/components/button`,label:`Button с обычным нажатием`}}]}),example:(0,c.jsx)(t,{code:`function PressableExample() {
  const [clicks, setClicks] = useState(0)
  const [holds, setHolds] = useState(0)
  const markHeld = () => setHolds((count) => count + 1)

  return (
    <div className="grid justify-items-start gap-4">
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() => setClicks((count) => count + 1)}
          onLongPress={markHeld}
          longPressDelay={700}
        >
          Нажать или удержать
        </Button>
        <Button variant="ghost" onClick={markHeld}>Выполнить действие удержания</Button>
      </div>
      <output>Нажатия: {clicks} · Удержания: {holds}</output>
    </div>
  )
}`,gpuiCode:`use std::time::Duration;
use anikin_lab_gpui::prelude::*;

let view = cx.entity();
let button = DsButton::new("action")
    .label("Нажать или удержать")
    .long_press_delay(Duration::from_millis(700))
    .on_long_press(move |_, cx| {
        view.update(cx, |this, cx| {
            this.holds += 1;
            cx.notify();
        });
    });`,children:(0,c.jsx)(i,{mode:`long-press`,longPressDelay:700})}),imports:(0,c.jsx)(r,{code:`import { useState } from "react"
import { Button } from "@chucky23/design-system/react"`}),api:(0,c.jsx)(o,{items:[{name:`Button`,props:[{name:`onLongPress`,type:`() => void`,description:`Срабатывает один раз за удержание основной кнопки указателя. До порога жест отменяют отпускание, выход за границу или смещение больше 8 CSS-пикселей.`},{name:`longPressDelay`,type:`number`,defaultValue:`500`,description:`Порог удержания в миллисекундах.`}]}]}),related:(0,c.jsx)(s,{links:[{href:`/components/pressable`,label:`Pressable`,description:`Обычная активация и нажатие с клавиатуры.`}]})})}export{l as default};