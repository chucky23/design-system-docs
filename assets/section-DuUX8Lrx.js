import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{ei as r}from"./chunk-PLRC2EL5-BGONCHmR.js";import{qg as i}from"./chunk-S67SVWVX-COYlsTQH.js";import{$ as a,Ia as o,On as s,ga as c,ii as l,na as u,qr as d,ur as f}from"./index-Bc6cUhRK.js";var p=e(t(),1),m=n(),h=`Редакторы готовят материалы и проверяют публикации.`,g=`<SectionBlock
  label="Участники"
  description={showDescription ? "Редакторы готовят материалы и проверяют публикации." : undefined}
  spacing="none"
>
  <p>Анна Орлова · редактор</p>
  <p>Михаил Волков · автор</p>
</SectionBlock>`,_=`use anikin_lab_gpui::design_system::{section_label, ActiveDesign as _};
use anikin_lab_gpui::prelude::{DsHeadingLevel, DsSectionHeader, DsSectionStack, DsText};
use gpui::{IntoElement as _, ParentElement as _};

let header = if show_description {
    DsSectionHeader::new("Участники")
        .heading_level(DsHeadingLevel::H2)
        .description("Редакторы готовят материалы и проверяют публикации.")
        .into_any_element()
} else {
    section_label(cx.design(), "Участники").into_any_element()
};
let members = DsSectionStack::new().child(header)
    .child(DsText::body("Анна Орлова · редактор"))
    .child(DsText::body("Михаил Волков · автор"));`;function v(){let[e,t]=(0,p.useState)(!0);return(0,m.jsx)(d,{kind:`component`,route:`/components/section`,description:`Группирует содержимое раздела под одним заголовком. Пояснение или действия включают полную шапку.`,example:(0,m.jsx)(s,{layout:`block`,fragment:!0,code:g,gpuiCode:_,children:(0,m.jsxs)(u,{children:[(0,m.jsx)(r,{className:`self-start`,variant:`outline`,onClick:()=>t(e=>!e),children:e?`Скрыть пояснение`:`Показать пояснение`}),(0,m.jsxs)(i,{label:`Участники`,description:e?h:void 0,spacing:`none`,children:[(0,m.jsx)(c,{children:`Анна Орлова · редактор`}),(0,m.jsx)(c,{children:`Михаил Волков · автор`})]})]})}),imports:(0,m.jsx)(f,{from:`@chucky23/design-system/react`,names:[`SectionBlock`]}),usage:(0,m.jsx)(o,{use:[`Для тематической части документа, формы или панели. Если достаточно одного заголовка, SectionBlock показывает его на линии разделителя.`,`Вложенному блоку задай уровень заголовка на один ниже родительского. Используй spacing="none", если отступы между разделами задаёт родитель.`],avoid:[]}),api:(0,m.jsx)(a,{items:[{name:`SectionBlock`,props:[{name:`label`,type:`string`,required:!0,description:`Текст заголовка.`},{name:`description`,type:`ReactNode`,description:`Пояснение под заголовком.`},{name:`actions`,type:`ReactNode`,description:`Действия, относящиеся к разделу.`},{name:`children`,type:`ReactNode`,required:!0,description:`Содержимое под шапкой.`},{name:`headingLevel`,type:`2 | 3 | 4`,defaultValue:`2`,description:`Уровень заголовка в документе.`},{name:`spacing`,type:`"default" | "none"`,defaultValue:`"default"`,description:`Внешний отступ снизу.`}]}]}),related:(0,m.jsx)(l,{links:[{href:`/recipes/section-header`,label:`SectionHeaderRecipe`,description:`Шапка раздела с заголовком и действиями.`}]})})}export{v as default};