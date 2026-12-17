import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,Wa as n,Wi as r,_r as i,ei as a,et as o,fi as s,ri as c}from"./index-zicqrgCX.js";var l=e();function u(){return(0,l.jsxs)(a,{kind:`component`,route:`/components/pane-group`,description:`Рабочая область с панелями, которые можно разделять, закрывать и восстанавливать вместе с их размерами. При закрытии панели остальные сохраняют соотношение долей вдоль оси деления.`,usage:(0,l.jsx)(n,{use:[`Редактор, терминал или другая область, где пользователь сам меняет число и раскладку панелей.`],avoid:[]}),example:(0,l.jsx)(t,{layout:`block`,code:`export function EditorWorkspace() {
  const group = useRef<PaneGroupHandle>(null)
  const nextId = useRef(3)

  return (
    <div className="h-[300px] w-full max-w-[760px]">
      <PaneGroup
        ref={group}
        initialLayout={{
          type: "split", direction: "right", ratio: 0.5,
          first: { type: "pane", id: "1" },
          second: { type: "pane", id: "2" },
        }}
        paneLabel={id => \`Панель \${id}\`}
        renderPane={id => (
          <>
            <header>
              <Button onClick={() => group.current?.split(id, String(nextId.current++), "right")}>
                Разделить вправо
              </Button>
              <Button onClick={() => group.current?.split(id, String(nextId.current++), "down")}>
                Разделить вниз
              </Button>
              <Button onClick={() => group.current?.close(id)}>Закрыть</Button>
            </header>
            <Input aria-label={\`Содержимое панели \${id}\`} />
          </>
        )}
      />
    </div>
  )
}`,gpuiCode:`let group = cx.new(|_| {
    DsPaneGroup::new("editor", DsPaneLayout::pane("A"), |id, _, _| {
        div().child(SharedString::from(id.to_owned())).into_any_element()
    }).expect("корректная раскладка")
});
group.update(cx, |group, cx| {
    group.split("A", "B", DsPaneDirection::Right, window, cx);
});`,children:(0,l.jsx)(c,{})}),imports:(0,l.jsx)(i,{code:`import { useRef } from "react"
import { Button, Input } from "@chucky23/design-system/react"
import { PaneGroup, type PaneGroupHandle } from "@chucky23/design-system/extended/pane-group"`}),api:(0,l.jsx)(o,{items:[{name:`PaneGroup`,props:[{name:`initialLayout`,type:`PaneLayout`,description:`Дерево первого показа. У каждого листа свой устойчивый идентификатор.`},{name:`renderPane`,type:`(id: string) => ReactNode`,description:`Отображает содержимое по идентификатору.`},{name:`paneLabel`,type:`(id: string) => string`,description:`Имя панели и её разделителя для скринридера.`},{name:`ref`,type:`Ref<PaneGroupHandle>`,description:`Операции split, close, focus, layout и restore.`}]}]}),related:(0,l.jsx)(s,{links:[{href:`/components/resizable`,label:`Resizable`,description:`Панели с фиксированным составом и изменяемыми размерами.`}]}),children:[(0,l.jsx)(r,{id:`nested`,label:`Вложенные панели`,description:`Ветвь дерева делит ширину или высоту на две доли. Ограничения каждой стороны задаются в пикселях. У разделителя работают стрелки вдоль оси деления.`,children:(0,l.jsx)(t,{layout:`block`,children:(0,l.jsx)(c,{nested:!0})})}),(0,l.jsx)(r,{id:`master-detail`,label:`Список и подробности`,description:`Выберите встречу слева. Перетащите разделитель, чтобы изменить ширину списка и области подробностей.`,children:(0,l.jsx)(t,{layout:`block`,gpuiCode:`let layout = DsPaneLayout::Split {
    direction: DsPaneDirection::Right,
    ratio: 0.36,
    limits: Some([DsPaneSizeLimits { min_size: 160.0, max_size: None }; 2]),
    first: Box::new(DsPaneLayout::pane("list")),
    second: Box::new(DsPaneLayout::pane("detail")),
};
let group = cx.new(|_| DsPaneGroup::new("meetings", layout, render_pane)
    .expect("корректная раскладка")
    .pane_label(|id| if id == "list" { "Встречи".into() } else { "Выбранная встреча".into() }));`,children:(0,l.jsx)(c,{masterDetail:!0})})})]})}export{u as default};