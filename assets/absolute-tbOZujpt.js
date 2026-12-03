import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fi as t,Kr as n,On as r,ha as i,ot as a,ri as o}from"./index-OyuUBOIV.js";var s=e();function c(){return(0,s.jsx)(n,{kind:`guide`,route:`/components/absolute`,description:`Размещает элемент с заданными отступами от границ позиционированного предка.`,related:(0,s.jsx)(o,{links:[{href:`/components/positioned`,label:`Positioned`,description:`Задаёт рамку отсчёта для абсолютных координат.`}]}),children:(0,s.jsx)(t,{id:`corners`,label:`Метки в противоположных углах`,description:`Метки привязаны к углам рамки. Основной текст остаётся в обычном потоке. Высоту рамки задаёт родитель.`,children:(0,s.jsx)(r,{layout:`block`,code:`<div className="relative min-h-32 px-2 py-12">
  <span className="absolute top-2 left-2">Черновик</span>
  <p>Предпросмотр документа</p>
  <span className="absolute right-2 bottom-2">1 из 4</span>
</div>`,gpuiCode:`use gpui::{div, px, ParentElement as _, Styled as _};

let preview = div().relative().min_h(px(128.)).px_2().py_12()
    .child(div().absolute().top_2().left_2().child("Черновик"))
    .child("Предпросмотр документа")
    .child(div().absolute().right_2().bottom_2().child("1 из 4"));`,children:(0,s.jsxs)(a,{border:!0,surface:`muted`,className:`relative min-h-32 w-full max-w-sm px-2 py-12`,children:[(0,s.jsx)(a,{border:!0,surface:`card`,padding:`sm`,className:`absolute top-2 left-2`,children:`Черновик`}),(0,s.jsx)(i,{children:`Предпросмотр документа`}),(0,s.jsx)(a,{border:!0,surface:`card`,padding:`sm`,className:`absolute right-2 bottom-2`,children:`1 из 4`})]})})})})}export{c as default};