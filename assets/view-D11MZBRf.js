import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ii as t,On as n,ii as r,ot as i,qr as a,ur as o}from"./index-UdyeAx-g.js";var s=e();function c(){return(0,s.jsx)(a,{kind:`guide`,route:`/components/view`,description:`Приглушённая поверхность объединяет содержимое по фону. Для локального блока подходят элемент HTML и токены темы.`,related:(0,s.jsx)(r,{links:[{href:`/components/box`,label:`Box`,description:`Контейнер с рамкой.`}]}),children:(0,s.jsxs)(t,{id:`example`,label:`Пример`,description:`Приглушённая заливка отделяет вложенную область внутри панели.`,children:[(0,s.jsx)(n,{code:`<div className="h-16 w-32 rounded-2xl bg-muted p-2">Подробности</div>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, px, ParentElement, Styled};

let tokens = cx.design();
let sample = div()
    .w(px(128.))
    .h(px(64.))
    .p(tokens.spacing.md)
    .rounded(tokens.radius.lg)
    .bg(tokens.shadcn.muted)
    .child("Подробности");`,children:(0,s.jsx)(i,{padding:`sm`,surface:`muted`,className:`h-16 w-32 rounded-2xl`,children:`Подробности`})}),(0,s.jsx)(o,{code:`import "@chucky23/design-system/preset.css"`})]})})}export{c as default};