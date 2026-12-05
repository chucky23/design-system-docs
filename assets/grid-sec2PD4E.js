import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ii as t,On as n,ii as r,ot as i,qr as a}from"./index-Bc6cUhRK.js";var o=e();function s(){return(0,o.jsx)(a,{kind:`guide`,route:`/components/grid`,description:`Располагает содержимое по общим строкам и колонкам.`,related:(0,o.jsx)(r,{links:[{href:`/components/grid-item`,label:`GridItem`,description:`Объединяет соседние ячейки.`}]}),children:(0,o.jsx)(t,{id:`example`,label:`Пример`,description:`Шесть элементов образуют три равные колонки. Границы колонок совпадают в обеих строках.`,children:(0,o.jsx)(n,{layout:`block`,code:`<div className="grid grid-cols-3 gap-2">
  <p>Пн</p><p>Ср</p><p>Пт</p>
  <p>Правка</p><p>Ревью</p><p>Выпуск</p>
</div>`,gpuiCode:`use gpui::{div, ParentElement as _, Styled as _};

let grid = div().grid().grid_cols(3).gap_2()
    .children(["Пн", "Ср", "Пт", "Правка", "Ревью", "Выпуск"]);`,children:(0,o.jsx)(i,{className:`grid w-full grid-cols-3 gap-2`,children:[`Пн`,`Ср`,`Пт`,`Правка`,`Ревью`,`Выпуск`].map(e=>(0,o.jsx)(i,{border:!0,padding:`sm`,surface:`card`,children:e},e))})})})})}export{s as default};