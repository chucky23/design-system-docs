import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fi as t,Kr as n,On as r,ha as i,ot as a,ri as o,ta as s}from"./index-Dfj1zuQd.js";var c=e();function l(){return(0,c.jsx)(n,{kind:`guide`,route:`/components/vstack`,description:`Размещает элементы друг под другом с одинаковыми промежутками.`,related:(0,c.jsx)(o,{links:[{href:`/components/hstack`,label:`HStack`,description:`Выстраивает элементы в один ряд.`}]}),children:(0,c.jsx)(t,{id:`example`,label:`Пример`,description:`В примере сообщения растут по высоте по мере добавления строк. Выравнивание по началу сохраняет ширину по содержимому.`,children:(0,c.jsx)(r,{layout:`block`,code:`<div className="flex flex-col items-start gap-2">
  <p>Черновик</p>
  <p>Принят на проверку<br />Редактор назначен</p>
</div>`,gpuiCode:`use anikin_lab_gpui::components::v_flex;
use gpui::{ParentElement as _, Styled as _};

let column = v_flex().items_start().gap_2()
    .child("Черновик")
    .child("Принят на проверку\\nРедактор назначен");`,children:(0,c.jsxs)(s,{className:`items-start`,gap:`sm`,children:[(0,c.jsx)(a,{border:!0,surface:`card`,padding:`sm`,children:`Черновик`}),(0,c.jsxs)(a,{border:!0,surface:`card`,padding:`sm`,children:[(0,c.jsx)(i,{children:`Принят на проверку`}),(0,c.jsx)(i,{children:`Редактор назначен`})]})]})})})})}export{l as default};