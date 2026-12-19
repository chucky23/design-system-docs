import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{ci as r}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{C_ as i}from"./chunk-C3GUITPO-D03fdxoB.js";import{Ea as a,Fn as o,et as s,fa as c,mi as l,ni as u,qa as d,vr as f}from"./index-C2krkJy9.js";var p=e(t(),1),m=n(),h=`Редакторы готовят материалы и проверяют публикации.`,g=`<SectionBlock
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
    .child(DsText::body("Михаил Волков · автор"));`;function v(){let[e,t]=(0,p.useState)(!0);return(0,m.jsx)(u,{kind:`component`,route:`/components/section`,description:`Группирует содержимое раздела под одним заголовком. Пояснение или действия включают полную шапку.`,example:(0,m.jsx)(o,{layout:`block`,fragment:!0,code:g,gpuiCode:_,children:(0,m.jsxs)(c,{children:[(0,m.jsx)(r,{className:`self-start`,variant:`outline`,onClick:()=>t(e=>!e),children:e?`Скрыть пояснение`:`Показать пояснение`}),(0,m.jsxs)(i,{label:`Участники`,description:e?h:void 0,spacing:`none`,children:[(0,m.jsx)(a,{children:`Анна Орлова · редактор`}),(0,m.jsx)(a,{children:`Михаил Волков · автор`})]})]})}),imports:(0,m.jsx)(f,{from:`@chucky23/design-system/react`,names:[`SectionBlock`]}),usage:(0,m.jsx)(d,{use:[`Для тематической части документа, формы или панели. Если достаточно одного заголовка, SectionBlock показывает его на линии разделителя.`,`Вложенному блоку задай уровень заголовка на один ниже родительского. Используй spacing="none", если отступы между разделами задаёт родитель.`],avoid:[]}),api:(0,m.jsx)(s,{items:[{name:`SectionBlock`,props:[{name:`label`,type:`string`,required:!0,description:`Текст заголовка.`},{name:`description`,type:`ReactNode`,description:`Пояснение под заголовком.`},{name:`actions`,type:`ReactNode`,description:`Действия, относящиеся к разделу.`},{name:`children`,type:`ReactNode`,required:!0,description:`Содержимое под шапкой.`},{name:`headingLevel`,type:`2 | 3 | 4`,defaultValue:`2`,description:`Уровень заголовка в документе.`},{name:`spacing`,type:`"default" | "none"`,defaultValue:`"default"`,description:`Внешний отступ снизу.`}]}]}),related:(0,m.jsx)(l,{links:[{href:`/recipes/section-header`,label:`SectionHeaderRecipe`,description:`Шапка раздела с заголовком и действиями.`}]})})}export{v as default};