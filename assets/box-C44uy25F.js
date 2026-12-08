import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{An as t,Ri as n,Yr as r,fr as i,oi as a,ot as o}from"./index-BAhkJEHU.js";var s=e();function c(){return(0,s.jsx)(r,{kind:`guide`,route:`/components/box`,description:`Контейнер с рамкой отделяет небольшую группу содержимого. В React его собирают из обычного элемента и токенов темы.`,related:(0,s.jsx)(a,{links:[{href:`/components/view`,label:`View`,description:`Группа на приглушённой поверхности.`}]}),children:(0,s.jsxs)(n,{id:`example`,label:`Пример`,description:`Обводка отделяет содержимое от соседних элементов. Внутренний отступ оставляет место между текстом и границей.`,children:[(0,s.jsx)(t,{code:`<div className="size-16 rounded-2xl border border-border bg-background p-2">
  Box
</div>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, px, ParentElement, Styled};

let tokens = cx.design();
let sample = div()
    .size(px(64.))
    .p(tokens.spacing.md)
    .rounded(tokens.radius.lg)
    .border_1()
    .border_color(tokens.border)
    .bg(tokens.background)
    .child("Box");`,children:(0,s.jsx)(o,{border:!0,padding:`sm`,surface:`background`,className:`size-16 rounded-2xl`,children:`Box`})}),(0,s.jsx)(i,{code:`import "@chucky23/design-system/preset.css"`})]})})}export{c as default};