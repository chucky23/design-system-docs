import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{An as t,Ri as n,Yr as r,oi as i,ot as a}from"./index-AeIHd5Ef.js";var o=e();function s(){return(0,o.jsx)(r,{kind:`guide`,route:`/components/padding`,description:`Управляет внутренними отступами по каждой стороне рамки.`,related:(0,o.jsx)(i,{links:[{href:`/components/inset`,label:`Inset`,description:`Оставляет одинаковое пространство по четырём сторонам.`}]}),children:(0,o.jsx)(n,{id:`example`,label:`Пример`,description:`В примере слева 4 px, справа 12 px, сверху и снизу по 8 px.`,children:(0,o.jsx)(t,{layout:`block`,code:`<div className="rounded-sm border border-border bg-muted py-2 pr-3 pl-1">
  <p className="rounded-sm bg-card">Содержимое</p>
</div>`,gpuiCode:`use anikin_lab_gpui::design_system::ActiveDesign as _;
use gpui::{div, ParentElement as _, Styled as _};

let spacing = cx.design().spacing;
let frame = div().py(spacing.md).pr(spacing.lg).pl(spacing.xs)
    .child("Содержимое");`,children:(0,o.jsx)(a,{border:!0,surface:`muted`,className:`w-48 max-w-full py-2 pr-3 pl-1`,children:(0,o.jsx)(a,{surface:`card`,padding:`sm`,children:`Содержимое`})})})})})}export{s as default};