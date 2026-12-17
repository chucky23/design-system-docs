import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Xt as r}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{Zg as i,k_ as a}from"./chunk-7G5QIKRF-C6bEEIH8.js";import{Fn as o,Wa as s,Wi as c,_r as l,ei as u,et as d,fi as f,st as p,ua as m,wa as h}from"./index-CxmXYwmG.js";var g=e(t(),1),_=n(),v=`هذا نص عربي طويل جداً لا يتسع داخل السطر الواحد في العرض الضيق`,y=`<RtlLayout dir="rtl" className="items-center justify-between gap-2">
  <Tag>A</Tag>
  <Tag>B</Tag>
</RtlLayout>

<RtlLayout dir="rtl" layout="column" className="w-56">
  <span className="block min-w-0 truncate">
    هذا نص عربي طويل جداً لا يتسع داخل السطر الواحد في العرض الضيق
  </span>
</RtlLayout>`,b=`<RtlLayout dir="rtl" className="items-center gap-2 py-1">
  <span className="min-w-0 flex-1 truncate">Документы</span>
  <span className="shrink-0">12 КБ</span>
</RtlLayout>`,x=`use anikin_lab_gpui::prelude::{DsDirection, DsRtlLayout};
use gpui::{ParentElement as _, Styled as _, div, px};

let row = DsRtlLayout::new()
    .direction(DsDirection::Rtl)
    .w(px(280.))
    .justify_between()
    .child(div().child("A"))
    .child(div().child("B"));

let line = DsRtlLayout::new()
    .direction(DsDirection::Rtl)
    .column()
    .w(px(220.))
    .child(DsRtlLayout::ellipsis_line("هذا نص عربي طويل جداً لا يتسع داخل السطر الواحد"));`;function S(){let[e,t]=(0,g.useState)(`ltr`);return(0,_.jsx)(u,{kind:`component`,route:`/components/rtl-layout`,description:`Направленный контейнер раскладки (LTR / RTL). Зеркалит порядок элементов ряда, выравнивает текст по стороне чтения и сохраняет одно многоточие при усечении длинной строки.`,usage:(0,_.jsx)(s,{use:[`Оборачивай конкретные ряды и текстовые блоки, которые должны зеркалиться при переключении языка в RTL.`,`Без пропа dir контейнер берёт направление активной локали из I18nProvider.`],avoid:[{text:`Глобальное переключение всей страницы: как и в эталоне Ely, остальные компоненты вне RtlLayout остаются слева направо.`}]}),example:(0,_.jsx)(o,{layout:`block`,code:y,gpuiCode:x,children:(0,_.jsxs)(m,{gap:`md`,children:[(0,_.jsx)(a,{"aria-label":`Направление раскладки`,value:e,onValueChange:e=>t(e),options:[{value:`ltr`,label:`LTR`},{value:`rtl`,label:`RTL`}]}),(0,_.jsx)(p,{border:!0,className:`max-w-xs`,children:(0,_.jsxs)(m,{gap:`sm`,children:[(0,_.jsxs)(i,{dir:e,"data-testid":`rtl-ab-row`,className:`items-center justify-between gap-2`,children:[(0,_.jsx)(r,{"data-testid":`rtl-item-a`,children:`A`}),(0,_.jsx)(r,{"data-testid":`rtl-item-b`,children:`B`})]}),(0,_.jsx)(i,{dir:e,layout:`column`,className:`w-56`,children:(0,_.jsx)(h,{"data-testid":`rtl-arabic-line`,className:`block min-w-0 truncate`,children:v})})]})})]})}),imports:(0,_.jsx)(l,{from:`@chucky23/design-system/react`,names:[`RtlLayout`,`Tag`]}),api:(0,_.jsx)(d,{items:[{name:`RtlLayout`,props:[{name:`dir`,type:`"ltr" | "rtl"`,description:`Явное направление контейнера. Без пропа наследуется из I18nProvider (или ltr вне провайдера).`},{name:`layout`,type:`"row" | "column"`,defaultValue:`"row"`,description:`row зеркалит порядок элементов ряда, column выравнивает вертикальный стек по стороне чтения.`}]}]}),related:(0,_.jsx)(f,{links:[{href:`/components/i18n`,label:`I18nProvider`,description:`Активная локаль и её направление письма.`},{href:`/components/locale-number`,label:`LocaleNumber`,description:`Числа с маркером LRM перед минусом в RTL.`}]}),children:(0,_.jsx)(c,{id:`scope`,label:`Граница зеркалирования`,description:`В React переключение dir и логического выравнивания text-start действует внутри поддерева RtlLayout. В GPUI тот же контракт выполняют DsDirection::row, DsDirection::align и DsRtlLayout — остальные компоненты системы остаются слева направо, как в эталоне Ely.`,children:(0,_.jsx)(o,{layout:`block`,code:b,children:(0,_.jsx)(p,{border:!0,className:`max-w-xs`,children:(0,_.jsxs)(m,{gap:`xs`,children:[(0,_.jsxs)(i,{dir:e,className:`items-center gap-2 py-1`,children:[(0,_.jsx)(h,{className:`min-w-0 flex-1 truncate`,children:`Документы`}),(0,_.jsx)(h,{tone:`muted`,className:`shrink-0`,children:`12 КБ`})]}),(0,_.jsxs)(i,{dir:e,className:`items-center gap-2 py-1`,children:[(0,_.jsx)(h,{className:`min-w-0 flex-1 truncate`,children:`Фотографии`}),(0,_.jsx)(h,{tone:`muted`,className:`shrink-0`,children:`3,1 МБ`})]})]})})})})})}export{S as default};