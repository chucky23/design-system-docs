import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ct as t,Ht as n,I as r,Pt as i,gn as a,lt as o}from"./index-BnIMcdRg.js";var s=e();function c(){return(0,s.jsx)(i,{kind:`guide`,route:`/components/view`,description:`Приглушённая поверхность объединяет содержимое по фону. Для локального блока подходят элемент HTML и токены темы.`,related:(0,s.jsx)(n,{links:[{href:`/components/box`,label:`Box`,description:`Контейнер с рамкой.`}]}),children:(0,s.jsxs)(a,{id:`example`,label:`Пример`,description:`Приглушённая заливка отделяет вложенную область внутри панели.`,children:[(0,s.jsx)(o,{code:`<div className="h-16 w-32 rounded-2xl bg-muted p-2">Подробности</div>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, px, ParentElement, Styled};

let tokens = cx.design();
let sample = div()
    .w(px(128.))
    .h(px(64.))
    .p(tokens.spacing.md)
    .rounded(tokens.radius.lg)
    .bg(tokens.shadcn.muted)
    .child("Подробности");`,children:(0,s.jsx)(r,{padding:`sm`,surface:`muted`,className:`h-16 w-32 rounded-2xl`,children:`Подробности`})}),(0,s.jsx)(t,{code:`import "@chucky23/design-system/preset.css"`})]})})}export{c as default};