import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Bc as t,Hc as n,Jp as r,Uc as i,Vc as a,Wc as o,Yc as s}from"./chunk-CXMEKEBD-CYCBH3h7.js";import{Fn as c,Wa as l,Wi as u,_r as d,ei as f,et as p,fi as m,ua as h}from"./index-zicqrgCX.js";import{n as g,r as _,t as v}from"./typography-context-B2p-bOEr.js";var y=e(),b=`"default" | "muted" | "ghost" | "ok" | "warn" | "err" | "info"`,x=`"start" | "center" | "end"`;function S(){return(0,y.jsx)(f,{kind:`component`,route:`/components/document-editor/headings`,description:`Heading задаёт уровень раздела от H1 до H6. В документе заголовок сохраняет размер, а текст под ним получает увеличенный межстрочный интервал. Для заголовка из фрагментов используй DocHeading.`,example:_({preview:(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(s,{level:2,children:`Итоги недели`}),(0,y.jsx)(r,{children:`Команда закрыла восемь задач.`})]}),code:`<Heading level={2}>Итоги недели</Heading>
<Paragraph>Команда закрыла восемь задач.</Paragraph>`,gpuiCode:e=>`use anikin_lab_gpui::prelude::{DsHeading, DsText, DsTextContext};
use gpui::{div, ParentElement as _, Styled as _};

let section = div().flex().flex_col()
    .child(DsHeading::h2("Итоги недели"))
    .child(DsText::new("Команда закрыла восемь задач.").context(DsTextContext::${e}));`}),imports:(0,y.jsx)(d,{from:`@chucky23/design-system/react`,names:[`TypographyProvider`,`DocHeading`,`Heading`,`Paragraph`,`H1`,`H2`,`H3`,`H4`,`H5`,`H6`]}),usage:(0,y.jsx)(l,{use:[`WorkspacePage уже выводит H1. Для первого раздела используй H2, для раздела внутри него H3.`,`В DocumentView используй Heading для готового текста. DocHeading нужен, если заголовок содержит фрагменты runs или подсказку пустого блока.`,`Задай id, если на заголовок должна вести ссылка или он даёт доступное имя области через aria-labelledby.`],avoid:[{text:`Название подраздела с пояснением и кнопкой.`,instead:{href:`/components/document-editor/section-labels`,label:`SubsectionHeader`}}]}),api:(0,y.jsx)(p,{items:[{name:`Heading`,props:[{name:`level`,type:`1 | 2 | 3 | 4 | 5 | 6`,required:!0,description:`Семантический уровень заголовка от h1 до h6. Выбирай его по вложенности раздела.`},...g]},{name:`H1, H2, H3, H4, H5, H6`,props:[{name:`children`,type:`ReactNode`,description:`Текст заголовка в SF Pro: H1 32/40 (500), H2 24/32 (500), H3 20/28 (500), H4 14/22 (600), H5 13/18 (600), H6 11/16 (500, с исходным регистром).`},{name:`tone`,type:b,defaultValue:`"default"`,description:`Цветовая роль. Тона ok, warn, err и info обозначают состояние данных.`},{name:`align`,type:x,defaultValue:`"start"`,description:`Горизонтальное выравнивание текста внутри контейнера.`},{name:`id`,type:`string`,description:`Идентификатор для якоря или aria-labelledby.`},{name:`className`,type:`LayoutClassName`,description:`Только утилиты раскладки через layoutClassName(). Цветовые классы запрещены.`},{name:`style`,type:`SafeStyle`,description:`Встроенный стиль без цветовых свойств.`}]},{name:`DocHeading`,props:[{name:`level`,type:`2 | 3 | 4 | 5 | 6`,defaultValue:`2`,description:`Определяет тег от h2 до h6 и размер заголовка. В блоке модели вида heading уровень обязателен.`},{name:`placeholder`,type:`string`,defaultValue:`Заголовок N`,description:`Подсказка пустого заголовка. По умолчанию вместо N подставляется уровень.`},...v]}]}),related:(0,y.jsx)(m,{links:[{href:`/components/document-editor/page`,label:`DocPageHeader`,description:`Название документа, обложка и свойства.`},{href:`/components/document-editor/body`,label:`Body`,description:`Основной текст и пояснения под заголовком.`},{href:`/foundations/typography`,label:`Типографика`,description:`Шрифты, размеры и межстрочные интервалы.`}]}),children:(0,y.jsx)(u,{id:`levels`,label:`Заголовки фиксированного уровня`,children:(0,y.jsx)(c,{layout:`block`,code:`<>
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
    .child(DsHeading::h6("Служебная подпись"));`,children:(0,y.jsxs)(h,{id:`headings`,gap:`sm`,children:[(0,y.jsx)(t,{children:`Название сущности`}),(0,y.jsx)(a,{children:`Раздел`}),(0,y.jsx)(n,{children:`Подраздел`}),(0,y.jsx)(i,{children:`Группа`}),(0,y.jsx)(o,{children:`Служебная подпись`})]})})})})}export{S as default};