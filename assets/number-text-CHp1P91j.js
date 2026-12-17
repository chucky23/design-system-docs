import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{ip as t}from"./chunk-CXMEKEBD-CYCBH3h7.js";import{$r as n,Fn as r,Ui as i,Wa as a,Wi as o,_r as s,ei as c,et as l,fi as u}from"./index-zicqrgCX.js";var d=e();function f(){return(0,d.jsxs)(c,{kind:`component`,route:`/components/number-text`,description:`Показывает число с разделителями разрядов и табличными цифрами, а также объединяет специализированные числовые поля ввода: NumberInput, CurrencyInput, PercentInput, UnitInput и ScrubInput.`,usage:(0,d.jsx)(a,{use:[`Для счётчиков и значений в колонке таблицы. Формат использует запятую между тысячами и точку перед дробной частью.`,`Для ввода чисел с ограничениями min/max/step, валютой, процентами, переключаемой единицей и скрабом подписи.`],avoid:[{text:`Для статичной суммы с валютой.`,instead:{href:`/components/currency-text`,label:`CurrencyText`}}]}),example:(0,d.jsx)(r,{code:`<NumberText value={1_234_567.891} decimals={2} />`,children:(0,d.jsx)(t,{value:1234567.891,decimals:2})}),imports:(0,d.jsx)(s,{code:`import { useState } from "react"
import {
  CurrencyInput,
  NumberInput,
  NumberText,
  PercentInput,
  ScrubInput,
  UnitInput,
  clampNumberValue,
  formatNumberValue,
  parseNumericInput,
} from "@chucky23/design-system/react"`}),api:(0,d.jsx)(l,{items:[{name:`NumberText`,props:[{name:`value`,type:`number`,required:!0,description:`Исходное число.`},{name:`decimals`,type:`number`,description:`От 0 до 1074 знаков после точки. По умолчанию 0. На точной половине округляет к чётному разряду.`}]},{name:`NumberInput / CurrencyInput / PercentInput`,props:[{name:`value / defaultValue`,type:`number`,defaultValue:`0`,description:`Текущее или начальное число, ограничивается через clampNumberValue и разбирается parseNumericInput.`},{name:`min / max / step`,type:`number`,defaultValue:`step = 1`,description:`Границы и шаг для стрелок клавиатуры, stepper и скраба.`},{name:`precision`,type:`number`,description:`Число знаков после точки для formatNumberValue (у CurrencyInput по умолчанию 2).`},{name:`onValueChange / onValueCommit`,type:`(value: number) => void`,description:`Живое изменение и фиксация значения.`}]},{name:`UnitInput`,props:[{name:`units`,type:`readonly string[]`,required:!0,description:`Список переключаемых единиц измерения.`},{name:`unit`,type:`string`,description:`Управляемая активная единица измерения.`},{name:`defaultUnit`,type:`string`,description:`Начальная единица измерения в неуправляемом режиме.`},{name:`onUnitChange`,type:`(unit: string) => void`,description:`Вызывается при переключении единицы.`}]},{name:`ScrubInput`,props:[{name:`label`,type:`string`,required:!0,description:`Подпись слева, перетаскивание которой меняет число по горизонтали.`}]}]}),related:(0,d.jsx)(u,{links:[{href:`/components/currency-text`,label:`CurrencyText`,description:`Сумма в валюте.`},{href:`/components/percent-text`,label:`PercentText`,description:`Доля в процентах.`},{href:`/components/slider`,label:`Slider`,description:`Ползунок с живым предпросмотром.`}]}),children:[(0,d.jsx)(o,{id:`number-input`,label:`Числовые и форматированные поля`,description:`NumberInput, CurrencyInput, PercentInput и UnitInput поддерживают ввод, min/max/step, стрелки клавиатуры, кнопки stepper, скраб префикса и переключение единицы измерения.`,children:(0,d.jsx)(r,{layout:`block`,code:`function NumericFieldsDemo() {
  const [count, setCount] = useState(40)
  const [unit, setUnit] = useState("px")

  return (
    <>
      <NumberInput
        value={count}
        min={0}
        max={100}
        step={5}
        onValueChange={(next) => setCount(clampNumberValue(next, 0, 100, 0))}
      />
      <CurrencyInput currency="USD" defaultValue={125.5} />
      <PercentInput defaultValue={80} />
      <UnitInput defaultValue={240} units={["px", "%", "rem"]} unit={unit} onUnitChange={setUnit} />
    </>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let num = DsNumberInput::new("limit", 40.0).range(0.0, 100.0).step(5.0);
let money = DsNumberInput::new("budget", 125.5).currency("USD");
let pct = DsNumberInput::new("opacity", 80.0).percent();
let width = DsUnitInput::new("width", 240.0, ["px", "%", "rem"], "px");`,children:(0,d.jsx)(n,{})})}),(0,d.jsx)(o,{id:`scrub-input`,label:`Поле со скрабом подписи`,description:`ScrubInput позволяет менять число горизонтальным перетаскиванием подписи (Shift × 10, Alt × 0.1), сохраняя прямой ввод с клавиатуры.`,children:(0,d.jsx)(r,{layout:`block`,code:`function ScrubDemo() {
  const [x, setX] = useState(24)
  const formatted = formatNumberValue(parseNumericInput(String(x)) ?? x, 0)

  return <ScrubInput label={formatted ? "X" : "X"} value={x} min={-200} max={200} step={2} onValueChange={setX} />
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let scrub = DsScrubInput::new("offset-x", "X", 24.0)
    .range(-200.0, 200.0)
    .step(2.0);`,children:(0,d.jsx)(i,{})})})]})}export{f as default};