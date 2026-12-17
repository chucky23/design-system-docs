import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{En as t,Fn as n,Wa as r,Wi as i,_r as a,ci as o,ei as s,et as c,fi as l}from"./index-zicqrgCX.js";var u=e();function d(){return(0,u.jsx)(s,{kind:`component`,route:`/components/pressable`,description:`Кнопка показывает состояние нажатия и запускает основное действие при щелчке или активации с клавиатуры.`,usage:(0,u.jsx)(r,{use:[`Нажми кнопку мышью или активируй с клавиатуры через Enter и Space. Счётчик показывает способ активации.`],avoid:[{text:`Переход на другую страницу или к ресурсу.`,instead:{href:`/components/button`,label:`Button с href`}}]}),example:(0,u.jsx)(n,{code:`function PressableExample() {
  const [clicks, setClicks] = useState(0)
  const [source, setSource] = useState("ожидание")

  return (
    <div className="grid justify-items-start gap-4">
      <Button
        onClick={(event) => {
          setClicks((count) => count + 1)
          setSource(event.detail === 0 ? "клавиатура" : "указатель")
        }}
      >
        Выполнить действие
      </Button>
      <output>Активаций: {clicks} · Источник: {source}</output>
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
    });`,children:(0,u.jsx)(o,{})}),imports:(0,u.jsx)(a,{code:`import { useState } from "react"
import { Button } from "@chucky23/design-system/react"`}),api:(0,u.jsx)(c,{items:[{name:`Button`,props:[{name:`onClick`,type:`MouseEventHandler<HTMLButtonElement>`,description:`Основное действие кнопки. Срабатывает при коротком щелчке и при активации с клавиатуры.`},{name:`onLongPress`,type:`() => void`,description:`Дополнительное действие при удержании указателя.`}]}]}),related:(0,u.jsx)(l,{links:[{href:`/components/button`,label:`Button`,description:`Настройка кнопки, её состояний и действий.`},{href:`/components/long-press`,label:`LongPress`,description:`Порог, отмена и доступ к действию удержания.`}]}),children:(0,u.jsx)(i,{id:`double-click`,label:`Двойной щелчок и открытие по Enter`,description:`Одиночный щелчок только выделяет строку. Двойной щелчок (onDoubleClick / ClickEvent::click_count() == 2) и нажатие Enter на сфокусированной строке открывают элемент ровно один раз.`,children:(0,u.jsx)(n,{layout:`block`,code:`import { useState } from "react"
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
    .on_open(move |_, cx| open_row("A", cx));`,children:(0,u.jsx)(t,{})})})})}export{d as default};