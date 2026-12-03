import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ii as t,On as n,ii as r,li as i,ot as a,qr as o}from"./index-j55N72K5.js";var s=e();function c(){return(0,s.jsx)(o,{kind:`guide`,route:`/components/wrap`,description:`Переносит элементы на следующий ряд, когда доступная ширина заканчивается.`,related:(0,s.jsx)(r,{links:[{href:`/components/hstack`,label:`HStack`,description:`Размещает элементы в одном ряду.`}]}),children:(0,s.jsx)(t,{id:`example`,label:`Пример`,description:`При изменении ширины страницы элементы переходят между рядами, сохраняя собственную ширину и порядок.`,children:(0,s.jsx)(n,{layout:`block`,code:`<div className="flex max-w-[24rem] flex-wrap gap-2">
  <p className="w-40 flex-none">В работе</p>
  <p className="w-40 flex-none">На проверке</p>
  <p className="w-40 flex-none">Выпущено</p>
</div>`,gpuiCode:`use anikin_lab_gpui::components::h_flex;
use gpui::{div, px, ParentElement as _, Styled as _};

let tiles = h_flex().flex_wrap().gap_2().max_w(px(384.))
    .children(["В работе", "На проверке", "Выпущено"].map(|label| {
        div().w(px(160.)).flex_none().child(label)
    }));`,children:(0,s.jsx)(i,{className:`w-full max-w-[24rem]`,gap:`sm`,children:[`В работе`,`На проверке`,`Выпущено`].map(e=>(0,s.jsx)(a,{border:!0,surface:`card`,padding:`sm`,className:`w-40 max-w-full flex-none`,children:e},e))})})})})}export{c as default};