import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Bt as t,Ct as n,Ht as r,N as i,Pt as a,lt as o,tr as s}from"./index-CZRb4J_a.js";var c=e();function l(){return(0,c.jsx)(a,{kind:`component`,route:`/components/pressable`,description:`Кнопка показывает состояние нажатия и запускает основное действие при щелчке или активации с клавиатуры.`,usage:(0,c.jsx)(s,{use:[`В примере кратко нажмите кнопку, затем удержите её. Счётчики показывают, какое действие выполнено.`],avoid:[{text:`Переход на другую страницу или к ресурсу.`,instead:{href:`/components/button`,label:`Button с href`}}]}),example:(0,c.jsx)(o,{code:`function PressableExample() {
  const [clicks, setClicks] = useState(0)
  const [holds, setHolds] = useState(0)
  const markHeld = () => setHolds((count) => count + 1)

  return (
    <div className="grid justify-items-start gap-4">
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() => setClicks((count) => count + 1)}
          onLongPress={markHeld}
        >
          Нажать или удержать
        </Button>
        <Button variant="ghost" onClick={markHeld}>Выполнить действие удержания</Button>
      </div>
      <output>Нажатия: {clicks} · Удержания: {holds}</output>
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let view = cx.entity();
let button = DsButton::new("action")
    .label("Нажать или удержать")
    .on_click(cx.listener(|this, _, _, cx| {
        this.clicks += 1;
        cx.notify();
    }))
    .on_long_press(move |_, cx| {
        view.update(cx, |this, cx| {
            this.holds += 1;
            cx.notify();
        });
    });`,children:(0,c.jsx)(t,{})}),imports:(0,c.jsx)(n,{code:`import { useState } from "react"
import { Button } from "@chucky23/design-system/react"`}),api:(0,c.jsx)(i,{items:[{name:`Button`,props:[{name:`onClick`,type:`MouseEventHandler<HTMLButtonElement>`,description:`Основное действие кнопки. Срабатывает при коротком щелчке и при активации с клавиатуры.`},{name:`onLongPress`,type:`() => void`,description:`Дополнительное действие при удержании указателя.`}]}]}),related:(0,c.jsx)(r,{links:[{href:`/components/button`,label:`Button`,description:`Настройка кнопки, её состояний и действий.`},{href:`/components/long-press`,label:`LongPress`,description:`Порог, отмена и доступ к действию удержания.`}]})})}export{l as default};