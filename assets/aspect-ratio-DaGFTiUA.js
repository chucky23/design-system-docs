import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{c as t}from"./chunk-AB677L3A-hpTVJeKv.js";import{Ct as n,Gt as r,Ht as i,I as a,N as o,Pt as s,lt as c,tr as l}from"./index-BnIMcdRg.js";var u=e();function d(){return(0,u.jsx)(s,{kind:`component`,route:`/components/aspect-ratio`,description:`Занимает доступную ширину и вычисляет высоту по заданным пропорциям.`,usage:(0,u.jsx)(l,{use:[`Для предпросмотра, изображения или другой области, высота которой должна меняться вместе с шириной. Содержимое за пределами области обрезается. Для ряда или сетки помести контейнер внутрь рамки.`],avoid:[]}),example:(0,u.jsx)(c,{code:`<div className="w-[240px]">
  <AspectRatio ratio={16 / 9} className="rounded-lg">
    <div className="grid size-full place-items-center bg-muted text-muted-foreground">16 : 9</div>
  </AspectRatio>
</div>`,gpuiCode:`use anikin_lab_gpui::prelude::DsAspectRatio;
use gpui::{div, px, ParentElement, Styled};

let preview = div().w(px(240.0)).child(
    DsAspectRatio::new(16.0 / 9.0).child(
        div().size_full().flex().items_center().justify_center().child("16 : 9"),
    ),
);`,children:(0,u.jsxs)(r,{gap:`lg`,children:[(0,u.jsx)(r,{className:`w-[240px] max-w-full`,children:(0,u.jsx)(t,{ratio:16/9,className:`rounded-lg`,children:(0,u.jsx)(a,{surface:`muted`,className:`grid size-full place-items-center rounded-none text-muted-foreground`,children:`16 : 9`})})}),(0,u.jsx)(r,{className:`w-[120px] max-w-full`,children:(0,u.jsx)(t,{ratio:1,className:`rounded-lg`,children:(0,u.jsx)(a,{surface:`muted`,className:`grid size-full place-items-center rounded-none text-muted-foreground`,children:`1 : 1`})})})]})}),imports:(0,u.jsx)(n,{from:`@chucky23/design-system/react`,names:[`AspectRatio`]}),api:(0,u.jsx)(o,{items:[{name:`AspectRatio`,props:[{name:`ratio`,type:`number`,required:!0,description:`Конечное положительное отношение ширины к высоте. Невалидное значение вызывает RangeError.`},{name:`children`,type:`ReactNode`,description:`Содержимое области. Его размеры не влияют на высоту рамки.`}]}]}),related:(0,u.jsx)(i,{links:[{href:`/components/image`,label:`Image`,description:`Загрузка изображения и его размещение внутри рамки.`}]})})}export{d as default};