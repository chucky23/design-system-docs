import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{ci as r,qt as i}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{Fn as a,Ki as o,Zo as s,Zt as c,et as l,mi as u,ni as d,qa as f,vr as p}from"./index-C9Nott8Z.js";var m=e(t(),1),h=n(),g=[{value:`TM-1036`,label:`TM-1036 Перенос реестра на тип экрана`},{value:`TM-1041`,label:`TM-1041 Проверка переходов статуса`}];function _(){let[e,t]=(0,m.useState)(!0),[n,_]=(0,m.useState)(5058),v=(0,m.useRef)(null),y=(0,m.useRef)(null),b=(0,m.useRef)(!1);(0,m.useEffect)(()=>{if(b.current&&=((e?y:v).current?.focus(),!1),!e)return;let t=Date.now(),n=0,r=window.setInterval(()=>{let e=Math.floor((Date.now()-t)/1e3);if(e<=n)return;let r=e-n;n=e,_(e=>e+r)},1e3);return()=>window.clearInterval(r)},[e]);function x(e){b.current=!0,t(e)}return(0,h.jsx)(d,{kind:`component`,route:`/patterns/timer-panel`,description:`Панель таймера: прошедшее время, выбор задачи и пара команд «Старт» и «Стоп». Бери её, когда время на задачу списывают по ходу работы.`,example:(0,h.jsx)(a,{layout:`stack`,code:`import { useEffect, useRef, useState } from "react"
import { Button, Select } from "@chucky23/design-system/react"
import { TimerPanelPattern } from "@chucky23/design-system/patterns/timer-panel"

const tasks = [
  { value: "TM-1036", label: "TM-1036 Перенос реестра на тип экрана" },
  { value: "TM-1041", label: "TM-1041 Проверка переходов статуса" },
]

function TimerExample() {
  const [running, setRunning] = useState(true)
  const [elapsedSeconds, setElapsedSeconds] = useState(84 * 60 + 18)
  const startRef = useRef<HTMLButtonElement>(null)
  const stopRef = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)

  useEffect(() => {
    if (moveFocus.current) {
      (running ? stopRef : startRef).current?.focus()
      moveFocus.current = false
    }
    if (!running) return

    const startedAt = Date.now()
    let previousTick = 0
    const interval = window.setInterval(() => {
      const tick = Math.floor((Date.now() - startedAt) / 1000)
      if (tick <= previousTick) return
      const seconds = tick - previousTick
      previousTick = tick
      setElapsedSeconds((elapsed) => elapsed + seconds)
    }, 1000)
    return () => window.clearInterval(interval)
  }, [running])

  function changeRunning(value: boolean) {
    moveFocus.current = true
    setRunning(value)
  }

  const elapsed = [
    Math.floor(elapsedSeconds / 3600),
    Math.floor(elapsedSeconds / 60) % 60,
    elapsedSeconds % 60,
  ].map((part) => String(part).padStart(2, "0")).join(":")

  return (
    <TimerPanelPattern
      label="Таймер"
      elapsed={elapsed}
      running={running}
      taskSelect={<Select ariaLabel="Задача таймера" defaultValue="TM-1036" options={tasks} />}
      taskDescription="Отсчёт в этом примере ведётся локально."
      startAction={<Button ref={startRef} disabled={running} onClick={() => changeRunning(true)}>Старт</Button>}
      stopAction={<Button ref={stopRef} tone="neutral" variant="outline" disabled={!running} onClick={() => changeRunning(false)}>Стоп</Button>}
    />
  )
}`,children:(0,h.jsx)(s,{label:`Таймер`,elapsed:[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(e=>String(e).padStart(2,`0`)).join(`:`),running:e,taskSelect:(0,h.jsx)(i,{ariaLabel:`Задача таймера`,defaultValue:`TM-1036`,options:g}),taskDescription:`Отсчёт в этом примере ведётся локально.`,startAction:(0,h.jsx)(r,{ref:v,disabled:e,onClick:()=>x(!0),children:`Старт`}),stopAction:(0,h.jsx)(r,{ref:y,tone:`neutral`,variant:`outline`,disabled:!e,onClick:()=>x(!1),children:`Стоп`})})}),imports:(0,h.jsx)(p,{code:`import { TimerPanelPattern } from "@chucky23/design-system/patterns/timer-panel"
import { Button, Countdown, Select, Timer, formatClockSeconds } from "@chucky23/design-system/react"`}),usage:(0,h.jsx)(f,{placement:[{screen:{href:`/screens/overview`,label:`Обзор`},slot:`sections[].content`},{screen:{href:`/screens/shell`,label:`WorkspaceShell`},slot:`bottomDock`}],use:[`Учёт времени по текущей задаче, пока открыт обзор дня.`,`Таймер в нижнем доке, который виден на любом экране.`],avoid:[{text:`Списанные часы за неделю по дням.`,instead:{href:`/patterns/calendar-grid`,label:`CalendarGridPattern`}},{text:`Ход долгой операции: сборки или выгрузки.`,instead:{href:`/components/progress`,label:`Progress`}}]}),api:(0,h.jsx)(l,{items:[{name:`TimerPanelPattern`,props:[{name:`label`,type:`ReactNode`,required:!0,description:`Видимый заголовок панели: «Таймер», «Учёт времени».`},{name:`elapsed`,type:`ReactNode`,required:!0,description:`Прошедшее время, например 01:24:18.`},{name:`running`,type:`boolean`,required:!0,description:`Идёт ли отсчёт. Во время записи видна пульсирующая метка REC.`},{name:`startAction`,type:`ReactNode`,required:!0,description:`Кнопка запуска. Пока отсчёт идёт, сделай её недоступной.`},{name:`stopAction`,type:`ReactNode`,required:!0,description:`Кнопка остановки. Фокус переходит на неё после запуска.`},{name:`taskSelect`,type:`ReactNode`,description:`Выбор задачи, обычно Select.`},{name:`taskDescription`,type:`ReactNode`,description:`Пояснение под выбором задачи: куда уйдёт время.`},{name:`ariaLabel`,type:`string`,description:`Доступное имя панели, если оно отличается от label.`},{name:`id`,type:`string`,description:`Якорь для ссылки на панель с другой части страницы.`}]}]}),related:(0,h.jsx)(u,{links:[{href:`/patterns/calendar-grid`,label:`CalendarGridPattern`,description:`Часы по дням недели.`},{href:`/components/select`,label:`Select`,description:`Выбор задачи.`}]}),children:(0,h.jsx)(o,{id:`countdown-timer`,label:`Countdown и Timer`,description:`Автономные компоненты обратного отсчёта и прошедшего времени с управлением Старт/Стоп/Сброс, форматированием formatClockSeconds и спокойным режимом при reduced motion.`,children:(0,h.jsx)(a,{layout:`block`,code:`<>
  <Countdown initialSeconds={120} />
  <Timer initialSeconds={0} />
</>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let countdown = DsCountdown::new("session-cd", DsClockState::new(120));
let timer = DsTimer::new("session-timer", DsClockState::new(0));`,children:(0,h.jsx)(c,{})})})})}export{_ as default};