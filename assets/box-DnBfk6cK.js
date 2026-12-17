import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{$r as t,Pn as n,Ui as r,di as i,gr as a,ot as o}from"./index-CJ6ANy_h.js";var s=e();function c(){return(0,s.jsx)(t,{kind:`guide`,route:`/components/box`,description:`Контейнер с рамкой отделяет небольшую группу содержимого. В React его собирают из обычного элемента и токенов темы.`,related:(0,s.jsx)(i,{links:[{href:`/components/view`,label:`View`,description:`Группа на приглушённой поверхности.`}]}),children:(0,s.jsxs)(r,{id:`example`,label:`Пример`,description:`Обводка отделяет содержимое от соседних элементов. Внутренний отступ оставляет место между текстом и границей.`,children:[(0,s.jsx)(n,{code:`<div className="size-16 rounded-2xl border border-border bg-background p-2">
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
    .child("Box");`,children:(0,s.jsx)(o,{border:!0,padding:`sm`,surface:`background`,className:`size-16 rounded-2xl`,children:`Box`})}),(0,s.jsx)(a,{code:`import "@chucky23/design-system/preset.css"`})]})})}export{c as default};