import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Bc as t,Hc as n,Uc as r,Vc as i,Wc as a}from"./chunk-3QXG3GHX-Ezd-nGK0.js";import{$ as o,$r as s,Pn as c,Ua as l,di as u,gr as d,la as f}from"./index-CJ6ANy_h.js";var p=e(),m=`"default" | "muted" | "ghost" | "ok" | "warn" | "err" | "info"`,h=`"start" | "center" | "end"`;function g(){return(0,p.jsx)(s,{kind:`component`,route:`/components/document-editor/headings`,description:`H1–H6 задают структуру страницы. Выбирай уровень по вложенности раздела. По заголовкам читатель может перейти к нужной части страницы с помощью скринридера.`,example:(0,p.jsx)(c,{layout:`block`,code:`<>
  <H2>Название сущности</H2>
  <H3>Раздел</H3>
  <H4>Подраздел</H4>
  <H5>Группа</H5>
  <H6>Служебная подпись</H6>
</>`,gpuiCode:`use anikin_lab_gpui::prelude::DsHeading;
use gpui::{div, px, ParentElement as _, Styled as _};

let headings = div()
    .flex()
    .flex_col()
    .gap(px(8.0))
    .child(DsHeading::h2("Название сущности"))
    .child(DsHeading::h3("Раздел"))
    .child(DsHeading::h4("Подраздел"))
    .child(DsHeading::h5("Группа"))
    .child(DsHeading::h6("Служебная подпись"));`,children:(0,p.jsxs)(f,{id:`headings`,gap:`sm`,children:[(0,p.jsx)(t,{children:`Название сущности`}),(0,p.jsx)(i,{children:`Раздел`}),(0,p.jsx)(n,{children:`Подраздел`}),(0,p.jsx)(r,{children:`Группа`}),(0,p.jsx)(a,{children:`Служебная подпись`})]})}),imports:(0,p.jsx)(d,{from:`@chucky23/design-system/react`,names:[`H1`,`H2`,`H3`,`H4`,`H5`,`H6`]}),usage:(0,p.jsx)(l,{use:[`WorkspacePage уже выводит H1. Для первого раздела используй H2, для раздела внутри него H3.`,`Задай id, если на заголовок должна вести ссылка или он даёт доступное имя области через aria-labelledby.`],avoid:[{text:`Заголовок блока в DocumentView с выделением отдельных слов или заполнителем.`,instead:{href:`/components/document-editor/text`,label:`DocHeading`}},{text:`Название подраздела с пояснением и кнопкой.`,instead:{href:`/components/document-editor/section-labels`,label:`SubsectionHeader`}}]}),api:(0,p.jsx)(o,{items:[{name:`H1, H2, H3, H4, H5, H6`,props:[{name:`children`,type:`ReactNode`,description:`Текст заголовка в SF Pro: H1 32/40 (500), H2 24/32 (500), H3 20/28 (500), H4 14/22 (600), H5 13/18 (600), H6 11/16 (500, с исходным регистром).`},{name:`tone`,type:m,defaultValue:`"default"`,description:`Цветовая роль. Тона ok, warn, err и info обозначают состояние данных.`},{name:`align`,type:h,defaultValue:`"start"`,description:`Горизонтальное выравнивание текста внутри контейнера.`},{name:`id`,type:`string`,description:`Идентификатор для якоря или aria-labelledby.`},{name:`className`,type:`LayoutClassName`,description:`Только утилиты раскладки через layoutClassName(). Цветовые классы запрещены.`},{name:`style`,type:`SafeStyle`,description:`Встроенный стиль без цветовых свойств.`}]}]}),related:(0,p.jsx)(u,{links:[{href:`/components/document-editor/page`,label:`DocPageHeader`,description:`Название документа, обложка и свойства.`},{href:`/components/document-editor/body`,label:`Body`,description:`Основной текст и пояснения под заголовком.`},{href:`/foundations/typography`,label:`Типографика`,description:`Шрифты, размеры и межстрочные интервалы.`}]})})}export{g as default};