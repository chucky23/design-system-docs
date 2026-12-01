import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fi as t,Kr as n,On as r,lr as i,ot as a,ri as o}from"./index-Dfj1zuQd.js";var s=e();function c(){return(0,s.jsx)(n,{kind:`guide`,route:`/components/box`,description:`Контейнер с рамкой отделяет небольшую группу содержимого. В React его собирают из обычного элемента и токенов темы.`,related:(0,s.jsx)(o,{links:[{href:`/components/view`,label:`View`,description:`Группа на приглушённой поверхности.`}]}),children:(0,s.jsxs)(t,{id:`example`,label:`Пример`,description:`Обводка отделяет содержимое от соседних элементов. Внутренний отступ оставляет место между текстом и границей.`,children:[(0,s.jsx)(r,{code:`<div className="size-16 rounded-2xl border border-border bg-background p-2">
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
    .child("Box");`,children:(0,s.jsx)(a,{border:!0,padding:`sm`,surface:`background`,className:`size-16 rounded-2xl`,children:`Box`})}),(0,s.jsx)(i,{code:`import "@chucky23/design-system/preset.css"`})]})})}export{c as default};