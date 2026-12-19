import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{mi as t}from"./chunk-C3GUITPO-D03fdxoB.js";import{Fn as n,et as r,mi as i,ni as a,qa as o,st as s,vr as c}from"./index-C2krkJy9.js";var l=e();function u(){return(0,l.jsx)(a,{kind:`component`,route:`/components/content-container`,description:`Центрирует вложенную область и ограничивает её внешнюю ширину токеном.`,usage:(0,l.jsx)(o,{use:[`Для содержимого внутри секции или слота, которому нужна своя центрированная колонка.`],avoid:[{text:`Для целого экрана используй WorkspacePage внутри WorkspaceShell.`,instead:{href:`/screens/shell`,label:`WorkspacePage`}}]}),example:(0,l.jsx)(n,{code:`<div className="w-full rounded-lg border border-border py-3">
  <ContentContainer size="sm">
    <div className="h-10 rounded-lg bg-muted" />
  </ContentContainer>
</div>`,gpuiCode:`use anikin_lab_gpui::prelude::{ContentContainerSize, DesignTheme, DsContentContainer};
use gpui::{div, px, App, IntoElement, ParentElement, Styled};

fn preview(cx: &App) -> impl IntoElement {
    let theme = cx.theme();
    div().w_full().py(px(12.)).rounded(theme.radius).border_1().border_color(theme.border)
        .child(DsContentContainer::new(ContentContainerSize::Sm).child(
            div().h(px(40.)).rounded(theme.radius).bg(theme.muted),
        ))
}`,children:(0,l.jsx)(s,{border:!0,className:`w-full py-3`,children:(0,l.jsx)(t,{size:`sm`,children:(0,l.jsx)(s,{surface:`muted`,className:`h-10 rounded-lg`})})})}),imports:(0,l.jsx)(c,{from:`@chucky23/design-system/react`,names:[`ContentContainer`]}),api:(0,l.jsx)(r,{items:[{name:`ContentContainer`,props:[{name:`size`,type:`"sm" | "md" | "lg"`,required:!0,description:`Предел внешней ширины: 640, 960 или 1200 px. Поля по 24 px входят в предел и уменьшаются поровну при ширине меньше 48 px.`},{name:`children`,type:`ReactNode`,description:`Содержимое в порядке чтения и клавиатурного обхода.`}]}]}),related:(0,l.jsx)(i,{links:[{href:`/screens/shell`,label:`WorkspacePage`,description:`Оболочка целого экрана.`}]})})}export{u as default};