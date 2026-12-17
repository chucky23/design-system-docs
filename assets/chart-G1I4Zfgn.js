import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ct as t,Fn as n,Gn as r,Kn as i,St as a,Tt as o,Wa as s,Wi as c,Wn as l,Yn as u,_a as d,_r as f,bt as p,ei as m,et as h,fi as g,ht as _,mt as v,vt as y,wt as b,xt as x,yt as S}from"./index-CxmXYwmG.js";var C=e(),w=`<ChartContainer config={chartConfig} size="default">
  <AreaChart accessibilityLayer data={data}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="week" tickLine={false} axisLine={false} interval="preserveStartEnd" padding={{ left: 0, right: 12 }} />
    <YAxis tickLine={false} axisLine={false} width={32} domain={[0, 30]} ticks={[0, 10, 20, 30]} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <ChartLegend content={<ChartLegendContent />} />
    <Area type="linear" dataKey="created" stroke="var(--color-created)" strokeWidth={2} fill="none" />
    <Area type="linear" dataKey="completed" stroke="var(--color-completed)" strokeWidth={2} fill="var(--color-completed)" fillOpacity={0.16} />
  </AreaChart>
</ChartContainer>`;function T(){return(0,C.jsxs)(m,{kind:`component`,route:`/components/chart`,description:`Основа для своего графика: цвета серий, подсказка и легенда в стиле системы. Бери её, когда нужного графика нет среди готовых рецептов. Требует пакет recharts.`,usage:(0,C.jsx)(s,{use:[`Свой график на Recharts, которого нет среди готовых рецептов.`],avoid:[{text:`График с областями в карточке.`,instead:{href:`/recipes/chart-area`,label:`ChartAreaRecipe`}},{text:`График сгорания спринта.`,instead:{href:`/recipes/burndown`,label:`BurndownChartRecipe`}},{text:`Одно число с трендом.`,instead:{href:`/recipes/metric`,label:`MetricRecipe`}}]}),example:(0,C.jsx)(n,{layout:`block`,code:`const chartConfig = {
  completed: { label: "Закрыто", color: "var(--chart-1)" },
  created: { label: "Создано", color: "var(--chart-2)" },
} satisfies ChartConfig

${w}`,children:(0,C.jsx)(v,{})}),imports:(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(f,{from:`@chucky23/design-system/extended/chart`,names:[`ChartContainer`,`ChartTooltip`,`ChartTooltipContent`,`ChartLegend`,`ChartLegendContent`,`ChartLegendInline`,`ChartStyle`]}),(0,C.jsx)(f,{from:`@chucky23/design-system/react`,names:`CandlestickChart.OHLCChart.HeikinAshiChart.LineQuoteChart.VolumeChart.ChartTypeSwitcher.TimeRangeSelector.IntervalSelector.IndicatorOverlay.IndicatorPane.IndicatorSelector.CompareSymbol.PriceAlertLine.DrawingTools.DrawingToolbar.DepthChart.MarketProfile.VolumeProfile.RenkoChart.PointAndFigure.MultiChartLayout.ChartSync.useChartSync.computeCandleGeometry.computeHeikinAshi.computeSma.computeEma.computeRsi.computeNormalizedPercent.computeDepthCumulative.computeMarketVolumeProfile.computeRenkoBricks.computePointAndFigureColumns.formatPrice.Treemap.Sunburst.SankeyChart.FunnelChart.WaterfallChart.Histogram.BoxPlot.ViolinPlot.GanttChart.NetworkGraph.ForceGraph.ChordDiagram.ParallelCoordinates.BulletChart.ProgressChart.RealtimeChart.Brush.Sparkline.SparkBar.SparkArea`.split(`.`)})]}),api:(0,C.jsx)(h,{items:[{name:`ChartContainer`,props:[{name:`config`,type:`ChartConfig`,required:!0,description:`Подпись, значок и цвет каждой серии по её ключу. Цвет задаётся как color или theme для светлой и тёмной темы.`},{name:`size`,type:`"sm" | "default" | "lg"`,description:`Высота 240, 320 или 480 px по токенам chart-height-*. Без size график растягивается по соотношению 16:9.`},{name:`initialDimension`,type:`{ width: number; height: number }`,description:`Размер до первого измерения, например при серверной отрисовке.`}]},{name:`ChartTooltip`,props:[{name:`content`,type:`ReactElement`,description:`Это Tooltip из Recharts. Передай ChartTooltipContent, чтобы подсказка совпала с системой.`}]},{name:`ChartTooltipContent`,props:[{name:`indicator`,type:`"line" | "dot" | "dashed"`,defaultValue:`"dot"`,description:`Вид маркера серии.`},{name:`hideLabel`,type:`boolean`,defaultValue:`false`,description:`Скрывает подпись точки.`},{name:`hideIndicator`,type:`boolean`,defaultValue:`false`,description:`Скрывает маркер.`},{name:`nameKey`,type:`string`,description:`Поле данных, которое называет серию.`},{name:`labelKey`,type:`string`,description:`Поле данных для подписи точки.`}]},{name:`ChartLegend`,props:[{name:`content`,type:`ReactElement`,description:`Это Legend из Recharts. Передай ChartLegendContent.`}]},{name:`ChartLegendContent`,props:[{name:`hideIcon`,type:`boolean`,defaultValue:`false`,description:`Показывает только подписи.`},{name:`nameKey`,type:`string`,description:`Поле данных, которое называет серию.`}]},{name:`ChartLegendInline`,props:[{name:`items`,type:`{ label: string; color?: "1" | "2" | "3" | "other" | "plan"; signal?: "ok" | "warn" | "err" | "info" | "neutral" }[]`,required:!0,description:`Элементы слева направо, маркер 8 px. color — цвет серии из палитры графиков, signal — только для отклонения от плана.`},{name:`ariaLabel`,type:`string`,description:`Имя списка для скринридера.`}]},{name:`ChartStyle`,props:[{name:`id`,type:`string`,required:!0,description:`Идентификатор графика. ChartContainer ставит ChartStyle сам, отдельно нужен для собственного контейнера.`},{name:`config`,type:`ChartConfig`,required:!0,description:`Цвета серий, из которых строятся переменные --color-*.`}]}]}),related:(0,C.jsx)(g,{links:[{href:`/recipes/chart-area`,label:`ChartAreaRecipe`,description:`Карточка с областным графиком: серии с сигналом, статистика, размер.`},{href:`/recipes/burndown`,label:`BurndownRecipe`,description:`График сгорания спринта.`},{href:`/recipes/metric`,label:`MetricRecipe`,description:`Число вместо графика.`}]}),children:[(0,C.jsxs)(c,{id:`sizes`,label:`Размеры`,description:`Когда график стоит рядом с другими: три фиксированные высоты делают их одинаковыми на всех экранах.`,children:[(0,C.jsx)(d,{label:`Высоты графика`,columns:[{label:`Размер`,kind:`name`},{label:`Токен`,kind:`code`},{label:`Высота`}],rows:[[`sm`,`chart-height-sm`,`240 px`],[`default`,`chart-height-default`,`320 px`],[`lg`,`chart-height-lg`,`480 px`]]}),(0,C.jsx)(n,{fragment:!0,layout:`block`,title:`sm`,code:`<ChartContainer config={chartConfig} size="sm">…</ChartContainer>`,children:(0,C.jsx)(v,{size:`sm`,legend:!1})}),(0,C.jsx)(n,{fragment:!0,layout:`block`,title:`lg`,code:`<ChartContainer config={chartConfig} size="lg">…</ChartContainer>`,children:(0,C.jsx)(v,{size:`lg`,legend:!1})})]}),(0,C.jsx)(c,{id:`legend-inline`,label:`Легенда в шапке`,description:`Когда серий мало и легенду читают до графика: ChartLegendInline стоит над ним. Маркер серии берёт цвет палитры графиков, план — серый пунктир. Пунктирная серия получает dashed, и маркер тоже становится пунктиром.`,children:(0,C.jsx)(n,{layout:`block`,code:`<ChartLegendInline ariaLabel="Серии" items={[
  { label: "Закрыто", color: "1" },
  { label: "Создано", color: "2" },
  { label: "Просрочено", color: "3" },
  { label: "План", color: "plan", dashed: true },
]} />`,children:(0,C.jsx)(_,{})})}),(0,C.jsx)(c,{id:`advanced-charts-hierarchy`,label:`Иерархические диаграммы`,description:`Treemap и Sunburst показывают доли и вложенные уровни с клавиатурным выбором узла.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<Treemap data={[{ id: "core", label: "Ядро", value: 48 }, { id: "ui", label: "UI", value: 32 }]} />
<Sunburst data={[{ id: "react", label: "React", children: [{ id: "forms", label: "Формы", value: 35 }] }]} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let tm = DsTreemap::new("tm", vec![DsTreemapTile::new("core", "Ядро", 48.0)]).selected("core");
let sb = DsSunburst::new("sb", vec![DsSunburstSlice::new("w", "Веб", 0, 40.0)]);`,children:(0,C.jsx)(p,{})})}),(0,C.jsx)(c,{id:`advanced-charts-flows`,label:`Потоки, воронка и каскад`,description:`SankeyChart, FunnelChart и WaterfallChart показывают перераспределение потоков, конверсию этапов и нарастающий итог.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<SankeyChart nodes={nodes} links={links} />
<FunnelChart stages={stages} />
<WaterfallChart steps={steps} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let sk = DsSankeyChart::new("sk", vec!["Вход".into(), "Успех".into()]).link(0, 1, 75.0);
let fn_chart = DsFunnelChart::new("fn").stage("Визиты", 1000.0).stage("Покупки", 240.0);
let wf = DsWaterfallChart::new("wf").step("Старт", 100.0).step("Расход", -20.0).total("Итог");`,children:(0,C.jsx)(S,{})})}),(0,C.jsx)(c,{id:`advanced-charts-distributions`,label:`Распределения`,description:`Histogram, BoxPlot и ViolinPlot отображают частоты интервалов, квартили с выбросами и оценку плотности.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<Histogram values={[12, 15, 18, 22, 29]} bins={5} />
<BoxPlot groups={[{ id: "api", label: "API", values: [10, 14, 15, 18, 39] }]} />
<ViolinPlot groups={[{ id: "eu", label: "EU", values: [11, 14, 15, 17, 22] }]} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let hs = DsHistogram::new("hs", vec![10.0, 14.0, 16.0, 22.0]).bins(4);
let bp = DsBoxPlot::new("bp").group("API", vec![10.0, 14.0, 15.0, 39.0]);
let vp = DsViolinPlot::new("vp").group("EU", vec![11.0, 14.0, 17.0, 22.0]);`,children:(0,C.jsx)(y,{})})}),(0,C.jsx)(c,{id:`advanced-charts-schedule`,label:`Временная шкала Ганта`,description:`GanttChart раскладывает задачи по датам с прогрессом, зависимостями и маркером текущей даты.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<GanttChart tasks={tasks} today="2026-12-07" />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let gn = DsGanttChart::new("gn")
    .task(DsGanttTask { id: "t1".into(), label: "Сборка".into(), start_day: 0.0, end_day: 5.0, progress: 80, depends_on: vec![] })
    .today(3.0);`,children:(0,C.jsx)(t,{})})}),(0,C.jsx)(c,{id:`advanced-charts-relations`,label:`Графы и многомерные связи`,description:`NetworkGraph и ForceGraph поддерживают выбор узла, масштаб и панорамирование. ChordDiagram и ParallelCoordinates показывают матрицу связей и многомерные профили.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<NetworkGraph nodes={nodes} edges={edges} />
<ForceGraph nodes={nodes} edges={edges} />
<ChordDiagram labels={labels} matrix={matrix} />
<ParallelCoordinates axes={axes} records={records} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let ng = DsNetworkGraph::new("ng").node("Шлюз", 0).node("БД", 1).edge(0, 1).camera(1.2, 8.0, 0.0);
let fg = DsForceGraph::new("fg").node("API", 0).node("Кэш", 1).edge(0, 1);
let cd = DsChordDiagram::new("cd", vec!["Веб".into(), "API".into()], vec![vec![0.0, 12.0], vec![12.0, 0.0]]);
let pc = DsParallelCoordinates::new("pc", vec!["Задержка".into(), "ОЗУ".into()]).record("Стандарт", vec![18.0, 32.0]);`,children:(0,C.jsx)(a,{})})}),(0,C.jsx)(c,{id:`advanced-charts-targets`,label:`Цели и прогресс`,description:`BulletChart сравнивает факт с целью на фоне качественных диапазонов, а ProgressChart показывает кольца достижения целей.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<BulletChart items={items} />
<ProgressChart goals={goals} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let bl = DsBulletChart::new("bl").bullet(DsBulletItem { label: "SLA".into(), actual: 94.0, target: 96.0, ranges: [65.0, 85.0, 100.0] });
let pr = DsProgressChart::new("pr").goal("Покрытие", 92.0, 100.0);`,children:(0,C.jsx)(o,{})})}),(0,C.jsx)(c,{id:`advanced-charts-realtime`,label:`Потоковые данные и выбор диапазона`,description:`RealtimeChart обновляет скользящее окно без сброса закреплённой точки и паузы. Brush выделяет диапазон категорий и возвращает полный диапазон по двойному клику.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<RealtimeChart samples={samples} maxWindow={8} paused={paused} onPausedChange={setPaused} />
<Brush categories={["A", "B", "C", "D", "E"]} values={[14, 28, 22, 36, 19]} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let rt = DsRealtimeChart::new("rt", vec![20.0, 26.0, 31.0], 8).pinned(1).push_sample(34.0);
let br = DsBrush::new("br", vec!["A".into(), "B".into(), "C".into(), "D".into(), "E".into()]).select_range(1, 3);`,children:(0,C.jsx)(x,{})})}),(0,C.jsx)(c,{id:`advanced-charts-sparklines`,label:`Компактные мини-графики`,description:`Sparkline, SparkBar и SparkArea строят компактные линейные, столбцовые и областные тренды поверх единого примитива без дублирования.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<Sparkline values={[12, 18, 15, 24, 29]} />
<SparkBar values={[12, 18, 15, 24, 29]} />
<SparkArea values={[12, 18, 15, 24, 29]} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let line = DsSparkline::new("sl", vec![12.0, 18.0, 15.0, 24.0, 29.0]);
let bar = DsSparkBar::new("sb", vec![12.0, 18.0, 15.0, 24.0, 29.0]);
let area = DsSparkArea::new("sa", vec![12.0, 18.0, 15.0, 24.0, 29.0]);`,children:(0,C.jsx)(b,{})})}),(0,C.jsx)(c,{id:`finance-market`,label:`Рыночные графики и переключатели`,description:`CandlestickChart (с панорамированием и возвратом к новейшей свече двойным нажатием), OHLCChart, HeikinAshiChart, LineQuoteChart, VolumeChart, ChartTypeSwitcher, TimeRangeSelector и IntervalSelector.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<ChartTypeSwitcher value="candle" onChange={() => undefined} />
<TimeRangeSelector value="1M" onChange={() => undefined} />
<IntervalSelector value="1h" onChange={() => undefined} />
<CandlestickChart title="ELY · 1h" candles={[]} />
<VolumeChart candles={[]} />`,children:(0,C.jsx)(r,{})})}),(0,C.jsx)(c,{id:`finance-indicators`,label:`Индикаторы, сравнение, оповещения и рисование`,description:`IndicatorOverlay, IndicatorPane (RSI), IndicatorSelector, CompareSymbol, PriceAlertLine, DrawingToolbar и DrawingTools.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<IndicatorOverlay candles={[]} overlays={[{ id: "sma4", kind: "sma", period: 4 }]} />
<IndicatorPane candles={[]} period={5} />
<CompareSymbol baseSymbol="ELY" series={[]} />
<PriceAlertLine alert={{ id: "a1", price: 115, label: "Пробой" }} />
<DrawingToolbar tool="trendline" onToolChange={() => undefined} />
<DrawingTools activeTool="trendline" drawings={[]} />`,children:(0,C.jsx)(l,{})})}),(0,C.jsx)(c,{id:`finance-orderbook-profile`,label:`Глубина стакана и профили рынка`,description:`DepthChart с двумя сторонами стакана, MarketProfile (TPO) и VolumeProfile с точкой контроля POC.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<DepthChart bids={[]} asks={[]} />
<MarketProfile candles={[]} buckets={6} />
<VolumeProfile candles={[]} buckets={6} />`,children:(0,C.jsx)(i,{})})}),(0,C.jsx)(c,{id:`finance-renko-multichart`,label:`Renko, Point & Figure, мультиграфик и синхронизация`,description:`RenkoChart по порогу изменения цены, PointAndFigure с колонками X/O, MultiChartLayout и ChartSync.`,children:(0,C.jsx)(n,{fragment:!0,layout:`block`,code:`<RenkoChart candles={[]} brickSize={2} />
<PointAndFigure candles={[]} boxSize={2} reversal={2} />
<ChartSync><MultiChartLayout panes={[]} /></ChartSync>`,children:(0,C.jsx)(u,{})})})]})}export{T as default};