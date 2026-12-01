import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Dn as t,Gr as n,Pi as r,cr as i,ni as a,st as o}from"./index-Duso4UOL.js";var s=e();function c(){return(0,s.jsx)(n,{kind:`guide`,route:`/components/canvas`,description:`Холст рисует по текущим границам. Измените размер, чтобы увидеть, как диагональ снова соединит углы.`,related:(0,s.jsx)(a,{links:[{href:`/components/svg`,label:`Svg`,description:`Масштабируемый векторный ресурс приложения.`}]}),children:(0,s.jsxs)(r,{id:`example`,label:`Пример`,description:`Умножьте размеры буфера на плотность экрана. При смене темы перечитайте цвет и перерисуйте холст. Значимому рисунку дайте текстовое описание.`,children:[(0,s.jsx)(t,{layout:`block`,code:`function CanvasExample() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [large, setLarge] = useState(false)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    function paint() {
      if (!canvas || !ctx) return
      const { width, height } = canvas.getBoundingClientRect()
      if (!width || !height) return
      const ratio = window.devicePixelRatio
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.scale(canvas.width / width, canvas.height / height)
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(width, height)
      ctx.lineWidth = 1.5
      ctx.strokeStyle = getComputedStyle(canvas).color
      ctx.stroke()
    }

    const size = new ResizeObserver(paint)
    size.observe(canvas)
    const theme = new MutationObserver(paint)
    for (let ancestor = canvas.parentElement; ancestor; ancestor = ancestor.parentElement) {
      theme.observe(ancestor, { attributes: true, attributeFilter: ["class", "data-theme"] })
    }

    let resolution = window.matchMedia("(resolution: " + window.devicePixelRatio + "dppx)")
    function onResolutionChange() {
      resolution.removeEventListener("change", onResolutionChange)
      resolution = window.matchMedia("(resolution: " + window.devicePixelRatio + "dppx)")
      resolution.addEventListener("change", onResolutionChange)
      paint()
    }
    resolution.addEventListener("change", onResolutionChange)
    paint()

    return () => {
      size.disconnect()
      theme.disconnect()
      resolution.removeEventListener("change", onResolutionChange)
    }
  }, [])

  return (
    <div className="grid justify-items-start gap-4">
      <Button onClick={() => setLarge((value) => !value)}>Изменить размер</Button>
      <canvas
        ref={ref}
        role="img"
        aria-label="Диагональ"
        className={large ? "h-20 w-40 bg-muted text-foreground" : "h-10 w-20 bg-muted text-foreground"}
      />
    </div>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{canvas, div, px, ParentElement, PathBuilder, Styled};

let color = cx.design().foreground;
let diagonal = canvas(|_, _, _| (), move |bounds, _, window, _| {
    let mut line = PathBuilder::stroke(px(1.5));
    line.move_to(bounds.origin);
    line.line_to(bounds.bottom_right());
    if let Ok(path) = line.build() {
        window.paint_path(path, color);
    }
}).size_full();
let area = div().w(px(80.)).h(px(40.)).overflow_hidden().child(diagonal);`,children:(0,s.jsx)(o,{})}),(0,s.jsx)(i,{code:`import { useEffect, useRef, useState } from "react"
import { Button } from "@chucky23/design-system/react"`})]})})}export{c as default};