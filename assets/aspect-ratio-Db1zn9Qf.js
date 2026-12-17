import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{J as t}from"./chunk-3QXG3GHX-BfWtjviu.js";import{$ as n,$r as r,Ha as i,Pn as a,gr as o,hi as s,ot as c,ui as l}from"./index-DoexrUUg.js";var u=e();function d(){return(0,u.jsx)(r,{kind:`component`,route:`/components/aspect-ratio`,description:`Занимает доступную ширину и вычисляет высоту по заданным пропорциям.`,usage:(0,u.jsx)(i,{use:[`Для предпросмотра, изображения или другой области, высота которой должна меняться вместе с шириной. Содержимое за пределами области обрезается. Для ряда или сетки помести контейнер внутрь рамки.`],avoid:[]}),example:(0,u.jsx)(a,{code:`<div className="w-[240px]">
  <AspectRatio ratio={16 / 9} className="rounded-lg">
    <div className="grid size-full place-items-center bg-muted text-muted-foreground">16 : 9</div>
  </AspectRatio>
</div>`,gpuiCode:`use anikin_lab_gpui::prelude::DsAspectRatio;
use gpui::{div, px, ParentElement, Styled};

let preview = div().w(px(240.0)).child(
    DsAspectRatio::new(16.0 / 9.0).child(
        div().size_full().flex().items_center().justify_center().child("16 : 9"),
    ),
);`,children:(0,u.jsxs)(s,{gap:`lg`,children:[(0,u.jsx)(s,{className:`w-[240px] max-w-full`,children:(0,u.jsx)(t,{ratio:16/9,className:`rounded-lg`,children:(0,u.jsx)(c,{surface:`muted`,className:`grid size-full place-items-center rounded-none text-muted-foreground`,children:`16 : 9`})})}),(0,u.jsx)(s,{className:`w-[120px] max-w-full`,children:(0,u.jsx)(t,{ratio:1,className:`rounded-lg`,children:(0,u.jsx)(c,{surface:`muted`,className:`grid size-full place-items-center rounded-none text-muted-foreground`,children:`1 : 1`})})})]})}),imports:(0,u.jsx)(o,{from:`@chucky23/design-system/react`,names:[`AspectRatio`]}),api:(0,u.jsx)(n,{items:[{name:`AspectRatio`,props:[{name:`ratio`,type:`number`,required:!0,description:`Конечное положительное отношение ширины к высоте. Невалидное значение вызывает RangeError.`},{name:`children`,type:`ReactNode`,description:`Содержимое области. Его размеры не влияют на высоту рамки.`}]}]}),related:(0,u.jsx)(l,{links:[{href:`/components/image`,label:`Image`,description:`Загрузка изображения и его размещение внутри рамки.`}]})})}export{d as default};