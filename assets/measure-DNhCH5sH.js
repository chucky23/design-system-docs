import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fa as t,Kr as n,On as r,Tr as i,lr as a,ri as o}from"./index-Dfj1zuQd.js";var s=e();function c(){return(0,s.jsx)(n,{kind:`component`,route:`/components/measure`,description:`Наблюдатель сообщает размеры элемента после раскладки и при их изменении. В браузере это работа ResizeObserver.`,usage:(0,s.jsx)(t,{use:[`Нажмите «Расширить», чтобы изменить размер блока и получить следующий замер. Перемещение без изменения размера ResizeObserver пропускает.`,`Передайте box: "border-box", чтобы получить размер с рамкой и внутренним отступом. При размонтировании отключите наблюдатель.`],avoid:[{text:`Нужно узнать, появилась ли метка в области прокрутки.`,instead:{href:`/components/intersection-observer`,label:`IntersectionObserver`}}]}),example:(0,s.jsx)(r,{layout:`block`,code:`function MeasureExample() {
  const target = useRef<HTMLDivElement>(null)
  const [wide, setWide] = useState(false)
  const [measurements, setMeasurements] = useState({ width: 0, height: 0, count: 0 })

  useEffect(() => {
    const element = target.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => {
      const [box] = entry.borderBoxSize
      const width = Math.round(box.inlineSize)
      const height = Math.round(box.blockSize)
      setMeasurements((last) => ({ width, height, count: last.count + 1 }))
    })
    observer.observe(element, { box: "border-box" })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="grid justify-items-start gap-4">
      <Button onClick={() => setWide((value) => !value)}>{wide ? "Сузить" : "Расширить"}</Button>
      <div ref={target} className={wide ? "w-96 max-w-full rounded-md border border-border p-2" : "w-44 max-w-full rounded-md border border-border p-2"}>
        Длина строки меняется вместе с шириной области.
      </div>
      <output>{measurements.width} × {measurements.height} px · Замеров: {measurements.count}</output>
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::components::ElementExt;
use gpui::{div, ParentElement};

let view = cx.entity();
let measured = div()
    .child("Измеряемая область")
    .on_bounds_change("measure", move |bounds, _, cx| {
        view.update(cx, |this, _| this.bounds = bounds);
    });`,children:(0,s.jsx)(i,{})}),imports:(0,s.jsx)(a,{code:`import { useEffect, useRef, useState } from "react"
import { Button } from "@chucky23/design-system/react"`}),related:(0,s.jsx)(o,{links:[{href:`/components/intersection-observer`,label:`IntersectionObserver`,description:`Геометрическое пересечение элемента с областью прокрутки.`}]})})}export{c as default};