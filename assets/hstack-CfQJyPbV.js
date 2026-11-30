import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Gt as t,Ht as n,I as r,Pt as i,gn as a,lt as o}from"./index-BnIMcdRg.js";var s=e();function c(){return(0,s.jsx)(i,{kind:`guide`,route:`/components/hstack`,description:`Размещает элементы в одном ряду. Подходит для короткого набора ярлыков.`,related:(0,s.jsx)(n,{links:[{href:`/components/wrap`,label:`Wrap`,description:`Переносит элементы, если ряд переполнен.`}]}),children:(0,s.jsx)(a,{id:`example`,label:`Пример`,description:`У элементов одинаковые промежутки. Центрирование по поперечной оси выравнивает элементы разной высоты.`,children:(0,s.jsx)(o,{layout:`block`,code:`<div className="flex flex-row items-center gap-2">
  <p>Редакция</p>
  <p>Журнал</p>
  <p>Архив</p>
</div>`,gpuiCode:`use anikin_lab_gpui::components::h_flex;
use gpui::{ParentElement as _, Styled as _};

let row = h_flex().gap_2().children(["Редакция", "Журнал", "Архив"]);`,children:(0,s.jsxs)(t,{align:`center`,gap:`sm`,wrap:!1,children:[(0,s.jsx)(r,{border:!0,surface:`card`,padding:`sm`,children:`Редакция`}),(0,s.jsx)(r,{border:!0,surface:`card`,padding:`md`,children:`Журнал`}),(0,s.jsx)(r,{border:!0,surface:`card`,padding:`sm`,children:`Архив`})]})})})})}export{c as default};