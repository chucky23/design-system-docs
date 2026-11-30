import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ht as t,I as n,Pt as r,gn as i,lt as a}from"./index-CZRb4J_a.js";var o=e();function s(){return(0,o.jsx)(r,{kind:`guide`,route:`/components/stack`,description:`Меняет направление потока при изменении ширины области.`,related:(0,o.jsx)(t,{links:[{href:`/components/hstack`,label:`HStack`,description:`Элементы всегда стоят в одном ряду.`},{href:`/components/vstack`,label:`VStack`,description:`Элементы всегда стоят друг под другом.`}]}),children:(0,o.jsx)(i,{id:`example`,label:`Пример`,description:`В узкой области элементы стоят в ряду. При ширине области от 24 rem они образуют колонку и сохраняют порядок чтения.`,children:(0,o.jsx)(a,{layout:`block`,code:`<div className="@container">
  <div className="flex items-start gap-2 @min-[24rem]:flex-col">
    <p>Правка</p>
    <p>Ревью</p>
    <p>Выпуск</p>
  </div>
</div>`,gpuiCode:`use anikin_lab_gpui::components::{h_flex, v_flex};
use gpui::{px, ParentElement as _, Styled as _};

let stack = if window.viewport_size().width >= px(440.) {
    v_flex()
} else {
    h_flex()
};
let status = stack.items_start().gap_2().children(["Правка", "Ревью", "Выпуск"]);`,children:(0,o.jsx)(n,{className:`@container w-full`,children:(0,o.jsxs)(n,{className:`flex items-start gap-2 @min-[24rem]:flex-col`,children:[(0,o.jsx)(n,{border:!0,surface:`card`,padding:`sm`,children:`Правка`}),(0,o.jsx)(n,{border:!0,surface:`card`,padding:`sm`,children:`Ревью`}),(0,o.jsx)(n,{border:!0,surface:`card`,padding:`sm`,children:`Выпуск`})]})})})})})}export{s as default};