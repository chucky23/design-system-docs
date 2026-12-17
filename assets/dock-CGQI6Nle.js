import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,Wa as n,_r as r,ei as i,et as a,gn as o}from"./index-zicqrgCX.js";var s=e();function c(){return(0,s.jsx)(i,{kind:`component`,route:`/components/dock`,description:`Рабочая область с группами вкладок на четырёх краях и одной плавающей группой. Перетащите вкладку в зону или выберите новое место через меню «Переместить вкладку» рядом со списком вкладок. Escape отменяет перенос.`,usage:(0,s.jsx)(n,{use:[`Редактор, где пользователь сам размещает панели инструментов рядом с основным содержимым.`],avoid:[]}),example:(0,s.jsx)(t,{layout:`block`,code:`export function EditorDock() {
  const panels = [{ id: "files", label: "Файлы", content: "Список файлов" }]
  const [layout, setLayout] = useState(() => createDockLayout([{ id: "files", initial: "left" }]))

  return (
    <div className="h-[380px]">
      <Dock label="Редактор" panels={panels} layout={layout} onLayoutChange={setLayout}>
        Редактор
      </Dock>
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::{DsDock, DsDockDestination, DsDockLayout, DsDockPanel};
use gpui::{AppContext, IntoElement};

let dock = cx.new(|cx| {
    let layout = DsDockLayout::from_placements([("files", DsDockDestination::Left)])
        .expect("уникальный идентификатор");
    DsDock::new(
        "editor", "Редактор",
        vec![DsDockPanel::new("files", "Файлы", |_, _| "Список файлов".into_any_element())],
        layout, |_, _| "Редактор".into_any_element(), window, cx,
    ).expect("у каждой панели есть место в раскладке")
});`,children:(0,s.jsx)(o,{})}),imports:(0,s.jsx)(r,{code:`import { useState } from "react"
import { Dock, createDockLayout } from "@chucky23/design-system/react"`}),api:(0,s.jsx)(a,{items:[{name:`Dock`,props:[{name:`panels`,type:`readonly DockPanelItem[]`,description:`Список панелей с устойчивыми id, подписями и содержимым.`},{name:`layout`,type:`DockLayout`,description:`Раскладка вкладок. Каждая панель входит в одну группу.`},{name:`onLayoutChange`,type:`(layout: DockLayout) => void`,description:`Обновляет раскладку после выбора вкладки или завершённого переноса.`},{name:`label`,type:`string`,description:`Доступное имя рабочей области.`},{name:`labels`,type:`Partial<Record<DockDestination, string>>`,description:`Доступные имена групп вкладок.`},{name:`children`,type:`ReactNode`,description:`Основная область между панелями.`}]},{name:`DockPanel`,props:[{name:`value`,type:`string`,description:`Значение вкладки в группе Tabs. Dock сам строит панели по списку panels.`},{name:`children`,type:`ReactNode`,description:`Содержимое области вкладки с прокруткой.`}]},{name:`DockZone`,props:[{name:`destination`,type:`DockDestination`,description:`Край или центральная зона плавающей группы.`},{name:`active`,type:`boolean`,description:`Включает подсветку, когда зона принимает перенос.`}]},{name:`DropIndicator`,props:[]},{name:`createDockLayout`,props:[{name:`panels`,type:`{ id: string, initial: DockDestination }[]`,description:`Создаёт исходную раскладку по порядку панелей.`}]},{name:`activateDockPanel`,props:[{name:`layout, id`,type:`DockLayout, string`,description:`Возвращает раскладку с выбранной вкладкой указанной группы.`}]},{name:`moveDockPanel`,props:[{name:`layout, id, destination, position?`,type:`DockLayout, string, DockDestination, DockPosition`,description:`Возвращает раскладку с перенесённой вкладкой. position задаёт положение плавающей группы.`}]},{name:`validDockLayout`,props:[{name:`layout, panelIds`,type:`unknown, readonly string[]`,description:`Проверяет сохранённую раскладку перед восстановлением.`}]}]})})}export{c as default};