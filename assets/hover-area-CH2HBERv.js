import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{$r as t,Hi as n,Pn as r,gr as i,mr as a,ui as o}from"./index-CWGqEok5.js";var s=e();function c(){return(0,s.jsx)(t,{kind:`guide`,route:`/components/hover-area`,description:`Область реагирует на вход и выход указателя. Наведите его на рамку и затем отведите в сторону.`,related:(0,s.jsx)(o,{links:[{href:`/components/pressable`,label:`Pressable`,description:`Нажатие с клавиатуры и указателем.`}]}),children:(0,s.jsxs)(n,{id:`example`,label:`Пример`,description:`Подсветка и подпись меняются вместе. Для действия внутри области используйте кнопку с поддержкой клавиатуры.`,children:[(0,s.jsx)(r,{code:`function HoverAreaExample() {
  const [inside, setInside] = useState(false)

  return (
    <div
      className="grid h-16 w-52 max-w-full place-items-center rounded-md border border-border hover:bg-hover"
      onPointerEnter={() => setInside(true)}
      onPointerLeave={() => setInside(false)}
    >
      <output>{inside ? "Указатель внутри" : "Указатель снаружи"}</output>
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, InteractiveElement, ParentElement, StatefulInteractiveElement, Styled};

let color = cx.design().shadcn.accent;
let area = div()
    .id("hover-area")
    .hover(move |style| style.bg(color))
    .on_hover(cx.listener(|this, inside: &bool, _, cx| {
        this.inside = *inside;
        cx.notify();
    }))
    .child(if self.inside { "Указатель внутри" } else { "Указатель снаружи" });`,children:(0,s.jsx)(a,{})}),(0,s.jsx)(i,{from:`react`,names:[`useState`]})]})})}export{c as default};