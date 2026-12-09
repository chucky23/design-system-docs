import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{An as t,Ri as n,Yr as r,oi as i,ot as a}from"./index-DKOE653Z.js";var o=e();function s(){return(0,o.jsx)(r,{kind:`guide`,route:`/components/grid`,description:`Располагает содержимое по общим строкам и колонкам.`,related:(0,o.jsx)(i,{links:[{href:`/components/grid-item`,label:`GridItem`,description:`Объединяет соседние ячейки.`}]}),children:(0,o.jsx)(n,{id:`example`,label:`Пример`,description:`Шесть элементов образуют три равные колонки. Границы колонок совпадают в обеих строках.`,children:(0,o.jsx)(t,{layout:`block`,code:`<div className="grid grid-cols-3 gap-2">
  <p>Пн</p><p>Ср</p><p>Пт</p>
  <p>Правка</p><p>Ревью</p><p>Выпуск</p>
</div>`,gpuiCode:`use gpui::{div, ParentElement as _, Styled as _};

let grid = div().grid().grid_cols(3).gap_2()
    .children(["Пн", "Ср", "Пт", "Правка", "Ревью", "Выпуск"]);`,children:(0,o.jsx)(a,{className:`grid w-full grid-cols-3 gap-2`,children:[`Пн`,`Ср`,`Пт`,`Правка`,`Ревью`,`Выпуск`].map(e=>(0,o.jsx)(a,{border:!0,padding:`sm`,surface:`card`,children:e},e))})})})})}export{s as default};