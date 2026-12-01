import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{$r as t,Dn as n,Gr as r,Pa as i,Pi as a,Q as o,cr as s,ni as c,vn as l}from"./index-DgBZnAAY.js";var u=e();function d(){return(0,u.jsx)(r,{kind:`component`,route:`/components/pressable`,description:`Кнопка показывает состояние нажатия и запускает основное действие при щелчке или активации с клавиатуры.`,usage:(0,u.jsx)(i,{use:[`В примере кратко нажмите кнопку, затем удержите её. Счётчики показывают, какое действие выполнено.`],avoid:[{text:`Переход на другую страницу или к ресурсу.`,instead:{href:`/components/button`,label:`Button с href`}}]}),example:(0,u.jsx)(n,{code:`function PressableExample() {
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
    });`,children:(0,u.jsx)(t,{})}),imports:(0,u.jsx)(s,{code:`import { useState } from "react"
import { Button } from "@chucky23/design-system/react"`}),api:(0,u.jsx)(o,{items:[{name:`Button`,props:[{name:`onClick`,type:`MouseEventHandler<HTMLButtonElement>`,description:`Основное действие кнопки. Срабатывает при коротком щелчке и при активации с клавиатуры.`},{name:`onLongPress`,type:`() => void`,description:`Дополнительное действие при удержании указателя.`}]}]}),related:(0,u.jsx)(c,{links:[{href:`/components/button`,label:`Button`,description:`Настройка кнопки, её состояний и действий.`},{href:`/components/long-press`,label:`LongPress`,description:`Порог, отмена и доступ к действию удержания.`}]}),children:(0,u.jsx)(a,{id:`double-click`,label:`Двойной щелчок и открытие по Enter`,description:`Одиночный щелчок только выделяет строку. Двойной щелчок (onDoubleClick / ClickEvent::click_count() == 2) и нажатие Enter на сфокусированной строке открывают элемент ровно один раз.`,children:(0,u.jsx)(n,{layout:`block`,code:`import { useState } from "react"
import { FocusRing } from "@chucky23/design-system/react"

function ShapeRow({ id, title, selected, onSelect, onOpen }: {
  id: string; title: string; selected: boolean
  onSelect: (id: string) => void; onOpen: (id: string) => void
}) {
  return (
    <FocusRing
      role="button"
      tabIndex={0}
      data-selected={selected || undefined}
      onClick={() => onSelect(id)}
      onDoubleClick={() => onOpen(id)}
      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onOpen(id) } }}
    >
      {title}
    </FocusRing>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let row = DsEntityRow::new("shape-a", "Форма A — прямоугольник")
    .focus_handle(row_focus.clone())
    .selected(selected == "A")
    .on_click(move |_, _, cx| select_row("A", cx))
    .on_open(move |_, cx| open_row("A", cx));`,children:(0,u.jsx)(l,{})})})})}export{d as default};