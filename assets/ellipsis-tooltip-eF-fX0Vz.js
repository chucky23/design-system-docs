import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ei as t}from"./chunk-PZGEDZXQ-q0OQ8wnO.js";import{Nt as n,eo as r}from"./chunk-AOYWLETM-D1gMLydD.js";import{$ as i,Fa as a,Kr as o,On as s,lr as c,ri as l}from"./index-Dfj1zuQd.js";var u=e(),d=`Design review · Tuesday, with the full product team and guests`;function f(){return(0,u.jsx)(o,{kind:`component`,route:`/components/ellipsis-tooltip`,description:`Показывает полный текст по наведению или при переходе клавишей Tab, если подпись не поместилась в строку.`,usage:(0,u.jsx)(a,{use:[`Для длинного названия в узком столбце, если важно прочитать его целиком.`],avoid:[{text:`Для текста, который должен быть виден целиком сразу.`,instead:{href:`/components/typography`,label:`Body`}}]}),example:(0,u.jsx)(s,{code:`<Body className={layoutClassName("max-w-64")}>
  <EllipsisTooltip>${d}</EllipsisTooltip>
</Body>`,gpuiCode:`use anikin_lab_gpui::prelude::DsEllipsisTooltip;
use gpui::{div, px, ParentElement, Styled};

let label = div().w(px(256.)).child(DsEllipsisTooltip::new(
    "review-title",
    "${d}",
));`,children:(0,u.jsx)(n,{className:t(`max-w-64`),children:(0,u.jsx)(r,{children:d})})}),imports:(0,u.jsx)(c,{from:`@chucky23/design-system/react`,names:[`EllipsisTooltip`]}),api:(0,u.jsx)(i,{items:[{name:`EllipsisTooltip`,props:[{name:`children`,type:`string`,required:!0,description:`Полный текст подписи. Escape закрывает подсказку и сохраняет фокус.`}]}]}),related:(0,u.jsx)(l,{links:[{href:`/components/middle-ellipsis`,label:`MiddleEllipsis`,description:`Сохраняет начало и конец пути в узкой колонке.`}]})})}export{f as default};