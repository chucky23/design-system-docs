import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,_a as n,mi as r,ni as i,qa as a,vr as o}from"./index-C9Nott8Z.js";import{t as s}from"./diamond-Djer4ecW.js";var c=e();function l(){return(0,c.jsx)(i,{kind:`component`,route:`/components/svg`,description:`Внешний SVG сохраняет пропорции в разных размерах и наследует цвет текста темы через currentColor.`,usage:(0,c.jsx)(a,{use:[`Собственный векторный знак приложения. Разместите SVG по указанному URL. Переключите тему, чтобы увидеть, как меняется цвет одного и того же SVG.`],avoid:[{text:`Растровое изображение или загружаемое фото.`,instead:{href:`/components/image`,label:`Image`}}]}),example:(0,c.jsx)(t,{code:`function SvgExample() {
  const diamondUrl = "/icons/diamond.svg"
  return (
    <div className="flex items-center gap-4 text-muted-foreground">
      {[16, 32].map((size) => (
        <svg key={size} width={size} height={size} viewBox="0 0 24 24"
          role="img" aria-label={"Ромб, " + size + " пикселей"}>
          <use href={diamondUrl + "#diamond"} />
        </svg>
      ))}
      <ThemeToggle />
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, px, ParentElement, Styled};

let row = div()
    .flex()
    .text_color(cx.design().muted_foreground)
    .children([16., 32.].map(|size| {
        Icon::empty().path("icons/diamond.svg").size(px(size))
    }));`,children:(0,c.jsx)(n,{diamondUrl:s})}),imports:(0,c.jsx)(o,{from:`@chucky23/design-system/react`,names:[`ThemeToggle`]}),related:(0,c.jsx)(r,{links:[{href:`/components/canvas`,label:`Canvas`,description:`Рисование по вычисляемой геометрии.`}]})})}export{l as default};