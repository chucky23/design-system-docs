import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fi as t,Kr as n,On as r,ha as i,ot as a,ri as o}from"./index-anwOiMyD.js";var s=e();function c(){return(0,s.jsx)(n,{kind:`guide`,route:`/components/positioned`,description:`Задаёт собственную систему координат для дочерних элементов с абсолютным позиционированием.`,related:(0,s.jsx)(o,{links:[{href:`/components/absolute`,label:`Absolute`,description:`Привязывает элементы к краям этой рамки.`}]}),children:(0,s.jsx)(t,{id:`offsets`,label:`Локальная рамка`,description:`Метка находится в 8 px от правого и в 4 px от нижнего края внутренней рамки. Внешняя область показывает, от какой границы отсчитываются координаты.`,children:(0,s.jsx)(r,{layout:`block`,code:`<div className="p-4">
  <div className="relative min-h-24 w-48 p-2">
    <p>Готовность</p>
    <span className="absolute right-2 bottom-1">Готово</span>
  </div>
</div>`,gpuiCode:`use gpui::{div, px, ParentElement as _, Styled as _};

let frame = div().relative().w(px(192.)).min_h(px(96.)).p_2()
    .child("Готовность")
    .child(div().absolute().right_2().bottom_1().child("Готово"));`,children:(0,s.jsx)(a,{surface:`muted`,padding:`lg`,className:`max-w-fit`,children:(0,s.jsxs)(a,{border:!0,surface:`card`,className:`relative min-h-24 w-48 max-w-full p-2`,children:[(0,s.jsx)(i,{children:`Готовность`}),(0,s.jsx)(a,{surface:`muted`,padding:`sm`,className:`absolute right-2 bottom-1`,children:`Готово`})]})})})})})}export{c as default};