import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ii as t,On as n,cr as r,ii as i,qr as a,ur as o}from"./index-D-h9dFuK.js";var s=e();function c(){return(0,s.jsx)(a,{kind:`guide`,route:`/components/hover-area`,description:`Область реагирует на вход и выход указателя. Наведите его на рамку и затем отведите в сторону.`,related:(0,s.jsx)(i,{links:[{href:`/components/pressable`,label:`Pressable`,description:`Нажатие с клавиатуры и указателем.`}]}),children:(0,s.jsxs)(t,{id:`example`,label:`Пример`,description:`Подсветка и подпись меняются вместе. Для действия внутри области используйте кнопку с поддержкой клавиатуры.`,children:[(0,s.jsx)(n,{code:`function HoverAreaExample() {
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
    .child(if self.inside { "Указатель внутри" } else { "Указатель снаружи" });`,children:(0,s.jsx)(r,{})}),(0,s.jsx)(o,{from:`react`,names:[`useState`]})]})})}export{c as default};