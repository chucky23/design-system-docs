import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{An as t,Ra as n,Yr as r,fr as i,hr as a,oi as o}from"./index-DKOE653Z.js";var s=e();function c(){return(0,s.jsx)(r,{kind:`component`,route:`/components/intersection-observer`,description:`Наблюдатель сообщает, когда метка появляется в области прокрутки и когда покидает её.`,usage:(0,s.jsx)(n,{use:[`Прокрутите область до метки и дальше. При пересечении с ненулевой площадью статус меняется на «Внутри».`,`Назначьте фактическую область прокрутки как root. Пороги 0 и Number.EPSILON позволяют отличить касание границы от появления части метки.`],avoid:[{text:`Нужно получить ширину или высоту самой метки.`,instead:{href:`/components/measure`,label:`Measure`}}]}),example:(0,s.jsx)(t,{layout:`block`,code:`function IntersectionObserverExample() {
  const viewport = useRef<HTMLDivElement>(null)
  const marker = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const root = viewport.current
    const target = marker.current
    if (!root || !target) return
    const observer = new IntersectionObserver(([entry]) => {
      const { width, height } = entry.intersectionRect
      setVisible(width > 0 && height > 0)
    }, { root, threshold: [0, Number.EPSILON] })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="grid justify-items-start gap-4">
      <ScrollArea ref={viewport} aria-label="Область с меткой" className="h-30 w-65 max-w-full rounded-md border border-border">
        <div className="h-35" aria-hidden="true" />
        <div ref={marker} className="flex h-8 items-center bg-muted px-2">Метка</div>
        <div className="h-50" aria-hidden="true" />
      </ScrollArea>
      <output>{visible ? "Внутри" : "Снаружи"}</output>
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::components::ElementExt;
use gpui::{div, ParentElement};

let view = cx.entity();
let marker = div().child("Метка")
    .on_intersection_change("marker", move |visible, _, cx| {
        view.update(cx, |this, _| this.visible = visible);
    });`,children:(0,s.jsx)(a,{})}),imports:(0,s.jsx)(i,{code:`import { useEffect, useRef, useState } from "react"
import { ScrollArea } from "@chucky23/design-system/react"`}),related:(0,s.jsx)(o,{links:[{href:`/components/scroll-area`,label:`ScrollArea`,description:`Прокручиваемая область с доступом с клавиатуры.`}]})})}export{c as default};