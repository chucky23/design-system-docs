import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{An as t,Ri as n,Yr as r,di as i,oi as a,ot as o}from"./index-BUDtlJ0F.js";var s=e();function c(){return(0,s.jsx)(r,{kind:`guide`,route:`/components/flex`,description:`Распределяет свободное место между дочерними элементами по основной оси.`,related:(0,s.jsx)(a,{links:[{href:`/components/grid`,label:`Grid`,description:`Выравнивает элементы по общим строкам и колонкам.`}]}),children:(0,s.jsx)(n,{id:`example`,label:`Пример`,description:`Слева ярлык сохраняет ширину. Правая область занимает всю оставшуюся ширину ряда.`,children:(0,s.jsx)(t,{layout:`block`,code:`<div className="flex gap-2">
  <p className="w-20 flex-none">Файлы</p>
  <p className="min-w-0 flex-1">Заметки команды</p>
</div>`,gpuiCode:`use anikin_lab_gpui::components::h_flex;
use gpui::{div, px, ParentElement as _, Styled as _};

let row = h_flex().w_full().gap_2()
    .child(div().w(px(80.)).flex_none().child("Файлы"))
    .child(div().min_w_0().flex_1().child("Заметки команды"));`,children:(0,s.jsxs)(i,{className:`w-full`,gap:`sm`,wrap:!1,children:[(0,s.jsx)(o,{border:!0,padding:`sm`,surface:`muted`,className:`w-20 flex-none`,children:`Файлы`}),(0,s.jsx)(o,{border:!0,padding:`sm`,surface:`card`,className:`flex-1`,children:`Заметки команды`})]})})})})}export{c as default};