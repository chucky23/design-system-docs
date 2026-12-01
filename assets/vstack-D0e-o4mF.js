import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Dn as t,Gr as n,Pi as r,at as i,ea as a,ma as o,ni as s}from"./index-DgBZnAAY.js";var c=e();function l(){return(0,c.jsx)(n,{kind:`guide`,route:`/components/vstack`,description:`Размещает элементы друг под другом с одинаковыми промежутками.`,related:(0,c.jsx)(s,{links:[{href:`/components/hstack`,label:`HStack`,description:`Выстраивает элементы в один ряд.`}]}),children:(0,c.jsx)(r,{id:`example`,label:`Пример`,description:`В примере сообщения растут по высоте по мере добавления строк. Выравнивание по началу сохраняет ширину по содержимому.`,children:(0,c.jsx)(t,{layout:`block`,code:`<div className="flex flex-col items-start gap-2">
  <p>Черновик</p>
  <p>Принят на проверку<br />Редактор назначен</p>
</div>`,gpuiCode:`use anikin_lab_gpui::components::v_flex;
use gpui::{ParentElement as _, Styled as _};

let column = v_flex().items_start().gap_2()
    .child("Черновик")
    .child("Принят на проверку\\nРедактор назначен");`,children:(0,c.jsxs)(a,{className:`items-start`,gap:`sm`,children:[(0,c.jsx)(i,{border:!0,surface:`card`,padding:`sm`,children:`Черновик`}),(0,c.jsxs)(i,{border:!0,surface:`card`,padding:`sm`,children:[(0,c.jsx)(o,{children:`Принят на проверку`}),(0,c.jsx)(o,{children:`Редактор назначен`})]})]})})})})}export{l as default};