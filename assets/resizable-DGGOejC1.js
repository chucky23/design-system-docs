import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Dn as t,Gr as n,Pa as r,Pi as i,Q as a,ai as o,cr as s,ii as c,ni as l,oi as u}from"./index-Duso4UOL.js";var d=e();function f(){return(0,d.jsxs)(n,{kind:`component`,route:`/components/resizable`,description:`Панели с перетаскиваемым разделителем: человек сам решает, что важнее сейчас, список или подробности. Требует пакет react-resizable-panels.`,usage:(0,d.jsx)(r,{use:[`Две и более панели, ширину которых пользователь меняет сам: список и деталь, код и превью.`],avoid:[{text:`Инспектор типа экрана: раскладку задаёт тип.`,instead:{href:`/screens/registry`,label:`Реестр`}},{text:`Панель, которая открывается на время.`,instead:{href:`/components/sheet`,label:`Sheet`}}]}),example:(0,d.jsx)(t,{layout:`block`,code:`<ResizablePanelGroup orientation="horizontal">
  <ResizablePanel defaultSize="30%" minSize="15%">Список</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="70%" minSize="15%">Подробности</ResizablePanel>
</ResizablePanelGroup>`,gpuiCode:`use std::cell::RefCell;
use std::rc::Rc;
use anikin_lab_gpui::prelude::*;
use gpui::{div, ParentElement as _};

let state = Rc::new(RefCell::new(DsResizableState::with_limits(
    vec![166.0, 386.0], vec![96.0, 96.0], vec![None, None],
)));
let group = DsResizableGroup::new("split-view")
    .axis(DsResizableAxis::Horizontal)
    .state(state)
    .panel(DsResizablePanel::new("list").resize_label("Список").child(div()))
    .panel(DsResizablePanel::new("detail").child(div()))
    .on_resize(|sizes, _window, _cx| {
        let _ = sizes;
    });`,children:(0,d.jsx)(o,{withHandle:!0})}),imports:(0,d.jsx)(s,{code:`import { useState } from "react"
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@chucky23/design-system/extended/resizable"
import { ResizableBox, clampResizableSize, Rotatable, normalizeRotationAngle } from "@chucky23/design-system/react"`}),api:(0,d.jsx)(a,{items:[{name:`ResizablePanelGroup`,props:[{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Направление раскладки панелей.`}]},{name:`ResizablePanel`,props:[{name:`defaultSize`,type:`number | string`,defaultValue:`поровну`,description:`Начальный размер. Число — пиксели, строка с единицей: "30%", px, rem, em, vh, vw.`},{name:`minSize`,type:`number | string`,defaultValue:`"0%"`,description:`Наименьший размер в тех же единицах.`},{name:`maxSize`,type:`number | string`,defaultValue:`"100%"`,description:`Наибольший размер в тех же единицах.`}]},{name:`ResizableHandle`,props:[{name:`withHandle`,type:`boolean`,defaultValue:`false`,description:`Захват в середине разделителя.`}]},{name:`ResizableBox`,props:[{name:`size`,type:`ResizableSize`,description:`Управляемый размер { width, height } в пикселях.`},{name:`defaultSize`,type:`ResizableSize`,defaultValue:`{ width: 220, height: 120 }`,description:`Начальный размер в неуправляемом режиме.`},{name:`minSize`,type:`ResizableSize`,defaultValue:`{ width: 120, height: 72 }`,description:`Нижняя граница ширины и высоты.`},{name:`maxSize`,type:`ResizableSize`,defaultValue:`{ width: 640, height: 480 }`,description:`Верхняя граница ширины и высоты.`},{name:`onSizeChange`,type:`(size: ResizableSize) => void`,description:`Вызывается при изменении размера с зажатым clampResizableSize значением.`}]},{name:`Rotatable`,props:[{name:`angle`,type:`number`,description:`Управляемый угол поворота в градусах [0, 360), нормализуется через normalizeRotationAngle.`},{name:`defaultAngle`,type:`number`,defaultValue:`0`,description:`Начальный угол в неуправляемом режиме.`},{name:`onAngleChange`,type:`(angle: number) => void`,description:`Вызывается при перетаскивании круговой ручки или стрелками клавиатуры.`},{name:`size`,type:`number`,defaultValue:`120`,description:`Размер квадратной области в пикселях.`},{name:`step`,type:`number`,defaultValue:`5`,description:`Шаг поворота стрелками (с Shift — 15°).`}]}]}),related:(0,d.jsx)(l,{links:[{href:`/components/sidebar`,label:`Sidebar`,description:`Боковая панель оболочки со своей шириной.`},{href:`/screens/registry`,label:`Реестр`,description:`Список и инспектор рядом.`},{href:`/components/scroll-area`,label:`ScrollArea`,description:`Прокрутка внутри панели.`}]}),children:[(0,d.jsx)(i,{id:`vertical`,label:`Вертикальные панели`,description:`Когда панели делят высоту, например код и терминал: orientation="vertical" ставит их друг над другом.`,children:(0,d.jsx)(t,{layout:`block`,code:`<ResizablePanelGroup orientation="vertical">
  <ResizablePanel defaultSize="40%" minSize="15%">Список</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize="60%" minSize="15%">Подробности</ResizablePanel>
</ResizablePanelGroup>`,children:(0,d.jsx)(o,{layout:`vertical`})})}),(0,d.jsx)(i,{id:`nested`,label:`Вложенные группы`,description:`Когда нужна раскладка редактора: файлы слева, код и терминал справа. Вертикальная группа стоит внутри горизонтальной.`,children:(0,d.jsx)(t,{layout:`block`,code:`<ResizablePanelGroup orientation="horizontal">
  <ResizablePanel defaultSize="25%" minSize="15%">Файлы</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize="75%">
    <ResizablePanelGroup orientation="vertical">
      <ResizablePanel defaultSize="70%">Редактор</ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="30%" minSize="10%">Терминал</ResizablePanel>
    </ResizablePanelGroup>
  </ResizablePanel>
</ResizablePanelGroup>`,children:(0,d.jsx)(o,{layout:`ide`})})}),(0,d.jsx)(i,{id:`freeform`,label:`Свободный изменяемый блок`,description:`Когда нужно менять размеры отдельного объекта по правой грани, нижней грани или углу с жёсткими границами [min, max] и без сплит-панели.`,children:(0,d.jsx)(t,{layout:`block`,code:`function FreeformBoxDemo() {
  const min = { width: 160, height: 96 }
  const max = { width: 360, height: 220 }
  const [size, setSize] = useState({ width: 220, height: 120 })

  return (
    <ResizableBox
      size={size}
      minSize={min}
      maxSize={max}
      onSizeChange={(next) => setSize(clampResizableSize(next, min, max))}
    >
      Свободный блок
    </ResizableBox>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{px, size};

let box_el = DsResizableBox::new(
    "freeform-box",
    current_size,
    size(px(160.0), px(96.0)),
    size(px(360.0), px(220.0)),
    move |next, _, _| {
        let clamped = clamp_resizable_size(next, min, max);
        let _ = clamped;
    },
);`,children:(0,d.jsx)(c,{})})}),(0,d.jsx)(i,{id:`rotatable`,label:`Поворот SVG-элемента`,description:`Круговая ручка поворота с управляемым углом [0, 360), привязкой к 15° по Shift и стрелками клавиатуры. В GPUI нативный поворот доступен только для SVG (gpui::Transformation::rotate); произвольные контейнеры не вращаются.`,children:(0,d.jsx)(t,{layout:`block`,code:`function RotatableDemo() {
  const [angle, setAngle] = useState(0)

  return (
    <Rotatable
      angle={angle}
      onAngleChange={(next) => setAngle(normalizeRotationAngle(next))}
      size={120}
    >
      <svg viewBox="0 0 24 24" className="size-10" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </Rotatable>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::px;

let rotatable = DsRotatable::new(
    "svg-arrow",
    IconName::ArrowUp,
    px(120.0),
    normalize_rotation_angle(angle),
    move |next, _, _| {
        let _ = next;
    },
);`,children:(0,d.jsx)(u,{})})})]})}export{f as default};