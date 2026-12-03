import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fi as t,Kr as n,On as r,ot as i,ri as a}from"./index-OyuUBOIV.js";var o=e();function s(){return(0,o.jsx)(n,{kind:`guide`,route:`/components/grid-item`,description:`Задаёт положение и занимаемое место элемента внутри сетки.`,related:(0,o.jsx)(a,{links:[{href:`/components/grid`,label:`Grid`,description:`Определяет строки и колонки родителя.`}]}),children:(0,o.jsx)(t,{id:`example`,label:`Пример`,description:`«Основные сведения» занимают две из трёх колонок. Вторая строка показывает ширину каждой колонки отдельно.`,children:(0,o.jsx)(r,{layout:`block`,code:`<div className="grid grid-cols-3 gap-2">
  <p className="col-span-2">Основные сведения</p>
  <p>Статус</p>
  <p>Автор</p><p>Дата</p><p>Доступ</p>
</div>`,gpuiCode:`use gpui::{div, ParentElement as _, Styled as _};

let grid = div().grid().grid_cols(3).gap_2()
    .child(div().col_span(2).child("Основные сведения"))
    .children(["Статус", "Автор", "Дата", "Доступ"]);`,children:(0,o.jsxs)(i,{className:`grid w-full grid-cols-3 gap-2`,children:[(0,o.jsx)(i,{border:!0,padding:`sm`,surface:`muted`,className:`col-span-2`,children:`Основные сведения`}),[`Статус`,`Автор`,`Дата`,`Доступ`].map(e=>(0,o.jsx)(i,{border:!0,padding:`sm`,surface:`card`,children:e},e))]})})})})}export{s as default};