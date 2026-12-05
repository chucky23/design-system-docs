import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{ui as t}from"./chunk-S67SVWVX-COYlsTQH.js";import{$ as n,Ia as r,On as i,ii as a,ot as o,qr as s,ur as c}from"./index-Bc6cUhRK.js";var l=e();function u(){return(0,l.jsx)(s,{kind:`component`,route:`/components/content-container`,description:`Центрирует вложенную область и ограничивает её внешнюю ширину токеном.`,usage:(0,l.jsx)(r,{use:[`Для содержимого внутри секции или слота, которому нужна своя центрированная колонка.`],avoid:[{text:`Для целого экрана используй WorkspacePage внутри WorkspaceShell.`,instead:{href:`/screens/shell`,label:`WorkspacePage`}}]}),example:(0,l.jsx)(i,{code:`<div className="w-full rounded-md border border-border py-3">
  <ContentContainer size="sm">
    <div className="h-10 rounded-md bg-muted" />
  </ContentContainer>
</div>`,gpuiCode:`use anikin_lab_gpui::prelude::{ContentContainerSize, DesignTheme, DsContentContainer};
use gpui::{div, px, App, IntoElement, ParentElement, Styled};

fn preview(cx: &App) -> impl IntoElement {
    let theme = cx.theme();
    div().w_full().py(px(12.)).rounded(theme.radius).border_1().border_color(theme.border)
        .child(DsContentContainer::new(ContentContainerSize::Sm).child(
            div().h(px(40.)).rounded(theme.radius).bg(theme.muted),
        ))
}`,children:(0,l.jsx)(o,{border:!0,className:`w-full py-3`,children:(0,l.jsx)(t,{size:`sm`,children:(0,l.jsx)(o,{surface:`muted`,className:`h-10 rounded-md`})})})}),imports:(0,l.jsx)(c,{from:`@chucky23/design-system/react`,names:[`ContentContainer`]}),api:(0,l.jsx)(n,{items:[{name:`ContentContainer`,props:[{name:`size`,type:`"sm" | "md" | "lg"`,required:!0,description:`Предел внешней ширины: 640, 960 или 1200 px. Поля по 24 px входят в предел и уменьшаются поровну при ширине меньше 48 px.`},{name:`children`,type:`ReactNode`,description:`Содержимое в порядке чтения и клавиатурного обхода.`}]}]}),related:(0,l.jsx)(a,{links:[{href:`/screens/shell`,label:`WorkspacePage`,description:`Оболочка целого экрана.`}]})})}export{u as default};