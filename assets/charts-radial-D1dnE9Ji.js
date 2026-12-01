import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Da as r,Wp as i,fn as a,kg as o,mh as s,tn as c,wc as l}from"./chunk-PFQMYMZI-DLteYh4V.js";import{Dn as u,Gr as d,Pa as f,Pi as p,Q as m,cr as h,ea as g,ma as _,ni as v,si as y}from"./index-DgBZnAAY.js";var b=e(t(),1),x=n(),S=`<PieChart
  data={[
    { id: "fe", label: "Фронтенд", value: 30 },
    { id: "be", label: "Бэкенд", value: 50 },
    { id: "infra", label: "Инфра", value: 20 },
  ]}
/>`,C=`const slices = computePieSlices(
  [
    { id: "fe", label: "Фронтенд", value: 30 },
    { id: "be", label: "Бэкенд", value: 50 },
    { id: "infra", label: "Инфра", value: 20 },
  ],
  110,
  110,
  96,
  58
)

<DonutChart
  totalLabel="Всего задач"
  data={[
    { id: "fe", label: "Фронтенд", value: 30 },
    { id: "be", label: "Бэкенд", value: 50 },
    { id: "infra", label: "Инфра", value: 20 },
  ]}
/>`,w=`const radius = computeBubbleRadius(55, 10, 100, 6, 22)

<ScatterChart
  series={[
    { id: "g1", label: "Команда A", points: [{ x: 2, y: 5, label: "A1" }, { x: 6, y: 8, label: "A2" }] },
    { id: "g2", label: "Команда B", points: [{ x: 3, y: 3, label: "B1" }, { x: 8, y: 6, label: "B2" }] },
  ]}
/>
<BubbleChart
  minRadius={6}
  maxRadius={22}
  points={[
    { id: "p1", label: "Модуль A", x: 2, y: 4, z: 12 },
    { id: "p2", label: "Модуль B", x: 5, y: 7, z: 64 },
    { id: "p3", label: "Модуль C", x: 8, y: 5, z: 120 },
  ]}
/>`,T=`<RadarChart
  axes={["Скорость", "Качество", "Покрытие", "Отклик", "Стабильность"]}
  series={[
    { id: "r1", label: "Релиз 12.2", values: [70, 78, 68, 74, 80] },
    { id: "r2", label: "Релиз 12.3", values: [90, 88, 92, 86, 94] },
  ]}
/>`,E=`<HeatmapChart
  rows={["Пн", "Вт", "Ср"]}
  columns={["Утро", "День", "Вечер"]}
  cells={[
    { row: 0, col: 0, value: 2 },
    { row: 0, col: 1, value: 8 },
    { row: 0, col: 2, value: 5 },
    { row: 1, col: 0, value: 4 },
    { row: 1, col: 1, value: 10 },
    { row: 1, col: 2, value: 1 },
    { row: 2, col: 0, value: 0 },
    { row: 2, col: 1, value: 6 },
    { row: 2, col: 2, value: 9 },
  ]}
/>`,D=`<CalendarHeatmap
  defaultMonth="2026-03"
  days={[
    { date: "2026-03-03", value: 2 },
    { date: "2026-03-05", value: 7 },
    { date: "2026-03-11", value: 10 },
    { date: "2026-04-02", value: 5 },
  ]}
/>`,O=`use anikin_lab_gpui::prelude::{
    DsBubbleChart, DsCalendarHeatmap, DsDonutChart, DsHeatmapChart, DsPieChart, DsPieDatum,
    DsRadarChart, DsScatterChart,
};

let donut = DsDonutChart::new("donut", vec![DsPieDatum::new("a", "Фронтенд", 30.0)]).total_label("Итого");`,k=[{id:`fe`,label:`Фронтенд`,value:30},{id:`be`,label:`Бэкенд`,value:50},{id:`infra`,label:`Инфра`,value:20}];function A(){let[e,t]=(0,b.useState)(`be`);return(0,x.jsxs)(d,{kind:`component`,route:`/components/charts-radial`,description:`Радиальные, координатные и матричные визуализации: PieChart, DonutChart, ScatterChart, BubbleChart, RadarChart, HeatmapChart и CalendarHeatmap. Используют ахроматические слои, палитру --chart-* и ступени бирюзы --heatmap-*.`,usage:(0,x.jsx)(f,{use:[`PieChart и DonutChart — доли целого с выбором сектора и центральным итогом.`,`ScatterChart и BubbleChart — связь двух координат и дополнительной третьей величины через радиус computeBubbleRadius.`,`RadarChart — сравнение нескольких серий по радиальным показателям.`,`HeatmapChart и CalendarHeatmap — матричная плотность и ежедневная активность по месяцам.`],avoid:[{text:`Динамика рядов по категориям, пороги и масштабирование`,instead:{label:`LineChart и BarChart`,href:`/components/charts-cartesian`}},{text:`Единичный показатель с трендом`,instead:{label:`Statistic`,href:`/components/data-metrics`}}]}),example:(0,x.jsx)(u,{code:S,layout:`block`,children:(0,x.jsxs)(y,{gap:`md`,align:`start`,children:[(0,x.jsx)(i,{data:k,selectedId:e,onSelectSlice:t}),(0,x.jsx)(r,{data:k,totalLabel:`Всего задач`,selectedId:e,onSelectSlice:t})]})}),imports:(0,x.jsx)(h,{from:`@chucky23/design-system/react`,names:[`PieChart`,`DonutChart`,`ScatterChart`,`BubbleChart`,`RadarChart`,`HeatmapChart`,`CalendarHeatmap`,`computePieSlices`,`computeBubbleRadius`]}),api:(0,x.jsx)(m,{items:[{name:`PieChart`,props:[{name:`data`,type:`readonly PieDatum[]`,required:!0,description:`Секторы с id, label и положительным value.`},{name:`size`,type:`number`,defaultValue:`220`,description:`Размер SVG в пикселях.`},{name:`selectedId`,type:`string | null`,description:`Выбранный сектор (контролируемый режим).`},{name:`onSelectSlice`,type:`(id: string | null) => void`,description:`Колбэк выбора сектора.`},{name:`showLabels`,type:`boolean`,defaultValue:`true`,description:`Показывать проценты внутри секторов.`},{name:`showLegend`,type:`boolean`,defaultValue:`true`,description:`Показывать интерактивную легенду.`}]},{name:`DonutChart`,props:[{name:`data`,type:`readonly PieDatum[]`,required:!0,description:`Секторы кольцевой диаграммы.`},{name:`innerRadiusRatio`,type:`number`,defaultValue:`0.6`,description:`Отношение внутреннего радиуса к внешнему.`},{name:`totalLabel`,type:`string`,defaultValue:`"Итого"`,description:`Подпись центрального итога.`},{name:`showLabels`,type:`boolean`,defaultValue:`false`,description:`Показывать проценты на дугах.`}]},{name:`ScatterChart`,props:[{name:`series`,type:`readonly ScatterSeries[]`,required:!0,description:`Серии точек (x, y) с различимой формой маркеров.`},{name:`width`,type:`number`,defaultValue:`520`,description:`Ширина SVG.`},{name:`height`,type:`number`,defaultValue:`260`,description:`Высота SVG.`},{name:`showGrid`,type:`boolean`,defaultValue:`true`,description:`Показывать сетку.`},{name:`showLegend`,type:`boolean`,defaultValue:`true`,description:`Показывать легенду.`}]},{name:`BubbleChart`,props:[{name:`points`,type:`readonly BubblePoint[]`,required:!0,description:`Точки (x, y, z), где z определяет размер пузырька.`},{name:`minRadius`,type:`number`,defaultValue:`6`,description:`Минимальный радиус пузырька.`},{name:`maxRadius`,type:`number`,defaultValue:`24`,description:`Максимальный радиус пузырька.`},{name:`zLabel`,type:`string`,defaultValue:`"Размер"`,description:`Название третьей величины.`}]},{name:`RadarChart`,props:[{name:`axes`,type:`readonly string[]`,required:!0,description:`Названия радиальных осей.`},{name:`series`,type:`readonly RadarSeries[]`,required:!0,description:`Сравниваемые серии показателей.`},{name:`size`,type:`number`,defaultValue:`280`,description:`Размер SVG.`},{name:`levels`,type:`number`,defaultValue:`4`,description:`Число колец сетки.`},{name:`showLegend`,type:`boolean`,defaultValue:`true`,description:`Показывать легенду.`}]},{name:`HeatmapChart`,props:[{name:`rows`,type:`readonly string[]`,required:!0,description:`Подписи строк матрицы.`},{name:`columns`,type:`readonly string[]`,required:!0,description:`Подписи столбцов матрицы.`},{name:`cells`,type:`readonly HeatmapCell[]`,required:!0,description:`Значения ячеек.`},{name:`cellSize`,type:`number`,defaultValue:`28`,description:`Размер ячейки в пикселях.`},{name:`showScale`,type:`boolean`,defaultValue:`true`,description:`Показывать легенду шкалы.`}]},{name:`CalendarHeatmap`,props:[{name:`days`,type:`readonly CalendarHeatmapDay[]`,required:!0,description:`Ежедневные значения YYYY-MM-DD.`},{name:`defaultMonth`,type:`string`,description:`Начальный период YYYY-MM.`},{name:`month`,type:`string`,description:`Контролируемый период YYYY-MM.`},{name:`onMonthChange`,type:`(month: string) => void`,description:`Колбэк смены месяца.`}]}]}),related:(0,x.jsx)(v,{links:[{href:`/components/charts-cartesian`,label:`LineChart и BarChart`,description:`Линейные, областные и столбчатые графики с осями, масштабом и экспортом.`},{href:`/components/chart`,label:`Chart`,description:`Обёртка Recharts.`},{href:`/components/data-metrics`,label:`Statistic`,description:`Показатели и тренды.`}]}),children:[(0,x.jsx)(p,{id:`donut`,label:`Кольцевая диаграмма`,description:`DonutChart вычисляет секторы через computePieSlices и выводит центральный итог с обновлением при наведении или выборе.`,children:(0,x.jsx)(u,{fragment:!0,code:C,layout:`block`,children:(0,x.jsx)(r,{data:k,totalLabel:`Всего задач`})})}),(0,x.jsx)(p,{id:`scatter-bubble`,label:`Точечная и пузырьковая диаграммы`,description:`ScatterChart отображает серии по двум координатам с разными формами маркеров, а BubbleChart масштабирует третью величину z через computeBubbleRadius.`,children:(0,x.jsx)(u,{fragment:!0,code:w,layout:`block`,children:(0,x.jsxs)(g,{gap:`md`,children:[(0,x.jsx)(o,{series:[{id:`g1`,label:`Команда A`,points:[{x:2,y:5,label:`A1`},{x:6,y:8,label:`A2`},{x:9,y:7,label:`A3`}]},{id:`g2`,label:`Команда B`,points:[{x:3,y:3,label:`B1`},{x:7,y:4,label:`B2`},{x:8,y:6,label:`B3`}]}]}),(0,x.jsx)(c,{minRadius:6,maxRadius:22,points:[{id:`p1`,label:`Модуль A`,x:2,y:4,z:12},{id:`p2`,label:`Модуль B`,x:5,y:7,z:64},{id:`p3`,label:`Модуль C`,x:8,y:5,z:120}]})]})})}),(0,x.jsx)(p,{id:`radar`,label:`Радарная диаграмма`,description:`RadarChart сравнивает несколько серий по радиальным осям с различимыми штрихами контура и интерактивной легендой.`,children:(0,x.jsx)(u,{code:T,layout:`block`,children:(0,x.jsx)(s,{axes:[`Скорость`,`Качество`,`Покрытие`,`Отклик`,`Стабильность`],series:[{id:`r1`,label:`Релиз 12.2`,values:[70,78,68,74,80]},{id:`r2`,label:`Релиз 12.3`,values:[90,88,92,86,94]}]})})}),(0,x.jsx)(p,{id:`heatmap`,label:`Тепловая карта`,description:`HeatmapChart раскрашивает матрицу ступенями бирюзы (--heatmap-in-process / --heatmap-done) и показывает подсказку при наведении или выборе ячейки.`,children:(0,x.jsx)(u,{code:E,layout:`block`,children:(0,x.jsx)(l,{rows:[`Пн`,`Вт`,`Ср`],columns:[`Утро`,`День`,`Вечер`],cells:[{row:0,col:0,value:2},{row:0,col:1,value:8},{row:0,col:2,value:5},{row:1,col:0,value:4},{row:1,col:1,value:10},{row:1,col:2,value:1},{row:2,col:0,value:0},{row:2,col:1,value:6},{row:2,col:2,value:9}]})})}),(0,x.jsx)(p,{id:`calendar-heatmap`,label:`Календарная тепловая карта`,description:`CalendarHeatmap раскладывает ежедневные значения по календарной сетке с переключением периодов (месяцев).`,children:(0,x.jsx)(u,{code:D,layout:`block`,children:(0,x.jsx)(a,{defaultMonth:`2026-03`,days:[{date:`2026-03-03`,value:2},{date:`2026-03-05`,value:7},{date:`2026-03-11`,value:10},{date:`2026-03-18`,value:4},{date:`2026-04-02`,value:5},{date:`2026-04-09`,value:9}]})})}),(0,x.jsx)(p,{id:`gpui`,label:`Нативный GPUI`,description:`В crate anikin-lab-gpui доступны DsPieChart, DsDonutChart, DsScatterChart, DsBubbleChart, DsRadarChart, DsHeatmapChart и DsCalendarHeatmap.`,children:(0,x.jsx)(u,{code:O,codeLanguage:`rust`,layout:`block`,defaultCodeOpen:!0,children:(0,x.jsx)(_,{tone:`muted`,children:`Экспорт из anikin_lab_gpui::prelude::* с едиными функциями compute_pie_slices, compute_bubble_radius и shift_period.`})})})]})}export{A as default};