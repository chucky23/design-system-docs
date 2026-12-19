import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Rd as t,vy as n}from"./chunk-C3GUITPO-D03fdxoB.js";import{$n as r,Fn as i,Hn as a,Jn as o,Ki as s,Qn as c,Un as l,Xn as u,Zn as d,et as f,fa as p,mi as m,ni as h,qa as g,qn as _,vr as v,yi as y}from"./index-C2krkJy9.js";var b=e();function x(){return(0,b.jsxs)(h,{kind:`component`,route:`/components/finance-markets`,description:`Рыночные и портфельные компоненты: списки наблюдения, тепловые карты секторов, скринер с фильтрами, обзор рынка, календари событий, аналитика портфеля, финансовая отчётность, конвертер валют и кошелёк.`,usage:(0,b.jsx)(g,{use:[`Списки наблюдения, поиск тикеров, рыночные карты и скринеры с фильтрами.`,`Сводка индексов, статус торговых сессий, календари макрособытий и отчётности.`,`Оценка портфеля, распределение активов, доходность с бенчмарком, дивиденды и операции.`],avoid:[{text:`Общие таблицы без финансовых форматов.`,instead:{href:`/components/table`,label:`DataTable`}},{text:`Универсальная панель фильтров вне финансового скринера.`,instead:{href:`/components/filter-panel`,label:`FilterPanel`}}]}),example:(0,b.jsx)(i,{layout:`block`,code:`<SymbolBadge symbol="NVDA" venue="NASDAQ" />
<SymbolBadge symbol="BTC-USD" venue="CRYPTO" />
<MarketStatus market="NYSE" state="open" nextSession="до закрытия 2 ч 14 м" />`,children:(0,b.jsxs)(p,{gap:`sm`,children:[(0,b.jsxs)(y,{align:`center`,gap:`sm`,children:[(0,b.jsx)(n,{symbol:`NVDA`,venue:`NASDAQ`}),(0,b.jsx)(n,{symbol:`BTC-USD`,venue:`CRYPTO`})]}),(0,b.jsx)(t,{market:`NYSE`,state:`open`,nextSession:`до закрытия 2 ч 14 м`})]})}),imports:(0,b.jsx)(v,{code:`import { FilterPanel, FilterGroup, FilterCheckbox } from "@chucky23/design-system/extended/filter-panel"
import {
  AssetAllocationChart,
  CandleCountdown,
  CryptoWalletCard,
  CurrencyConverter,
  DividendTable,
  EarningsCalendar,
  EconomicCalendar,
  FinancialStatementTable,
  IndexCard,
  MarketHeatmap,
  MarketOverview,
  MarketStatus,
  NewsFeed,
  PerformanceChart,
  PortfolioSummary,
  Screener,
  SectorTreemap,
  SentimentGauge,
  SymbolBadge,
  SymbolSearch,
  TradingSessionClock,
  TransactionList,
  Watchlist,
} from "@chucky23/design-system/react"`}),api:(0,b.jsx)(f,{items:[{name:`Watchlist / SymbolBadge / SymbolSearch`,props:[{name:`items / symbols`,type:`readonly WatchlistItem[] | FinanceSymbolEntry[]`,required:!0,description:`Список котировок или справочник инструментов с тикером и площадкой.`},{name:`redUp`,type:`boolean`,defaultValue:`false`,description:`Инверсия палитры роста и падения (красный — рост, зелёный — падение).`},{name:`onSelectSymbol / onPickSymbol`,type:`(symbol) => void`,description:`Выбор инструмента для открытия котировки.`}]},{name:`MarketHeatmap / SectorTreemap / Screener`,props:[{name:`tiles / rows`,type:`readonly MarketHeatmapTile[] | ScreenerRow[]`,required:!0,description:`Инструменты с весом, сектором и процентным изменением.`},{name:`defaultCriteria`,type:`ScreenerCriteria`,description:`Начальные критерии рыночного скринера.`}]},{name:`MarketOverview / PortfolioSummary / CurrencyConverter / CandleCountdown`,props:[{name:`indices / slices / portfolio`,type:`array`,required:!0,description:`Ключевые индексы, доли активов или кривая доходности портфеля.`},{name:`rate`,type:`number`,description:`Курс перевода валют для CurrencyConverter с поддержкой обмена направления.`},{name:`remainingSeconds`,type:`number`,description:`Оставшиеся секунды до закрытия текущей свечи.`}]}]}),related:(0,b.jsx)(m,{links:[{href:`/components/filter-panel`,label:`FilterPanel`,description:`Каноническая панель фильтров, переиспользуемая в скринере.`},{href:`/components/chart`,label:`Chart`,description:`Базовые и расширенные графики системы.`},{href:`/components/table`,label:`Table`,description:`Таблицы данных и Sparkline.`}]}),children:[(0,b.jsx)(s,{id:`watchlist-search`,label:`Список наблюдения и поиск тикеров`,description:`Watchlist сортирует инструменты по тикеру, цене и изменению с нецветовыми маркерами ▲/▼. SymbolBadge и SymbolSearch ищут и открывают инструменты по тикеру и площадке.`,children:(0,b.jsx)(i,{fragment:!0,layout:`block`,code:`<Watchlist items={items} />
<SymbolBadge symbol="AAPL" venue="NASDAQ" />
<SymbolSearch symbols={catalog} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let wl = DsWatchlist::new("wl", items).selected("NVDA");
let badge = DsSymbolBadge::new("AAPL").venue("NASDAQ");
let search = DsSymbolSearch::new("ss", entries).query("aa");`,children:(0,b.jsx)(r,{})})}),(0,b.jsx)(s,{id:`heatmaps`,label:`Карта рынка и секторная иерархия`,description:`MarketHeatmap задаёт размер плитки по весу и оттенок по изменению, а SectorTreemap группирует инструменты по секторам.`,children:(0,b.jsx)(i,{fragment:!0,layout:`block`,code:`<MarketHeatmap tiles={tiles} />
<SectorTreemap tiles={tiles} />`,children:(0,b.jsx)(l,{})})}),(0,b.jsx)(s,{id:`screener-filters`,label:`Скринер и панель фильтров`,description:`Screener фильтрует инструменты по рыночным критериям и работает в паре с каноническим FilterPanel без дублирования компонента.`,children:(0,b.jsx)(i,{fragment:!0,layout:`block`,code:`<FilterPanel>
  <FilterGroup title="Рыночные критерии">
    <FilterCheckbox label="Сектор: Технологии" checked={techOnly} onCheckedChange={setTechOnly} />
  </FilterGroup>
</FilterPanel>
<Screener rows={rows} defaultCriteria={{ sector: "all" }} />`,children:(0,b.jsx)(u,{})})}),(0,b.jsx)(s,{id:`market-overview`,label:`Обзор рынка, индексы и торговые сессии`,description:`MarketOverview, IndexCard, MarketStatus и TradingSessionClock показывают состояние площадок, индексы со спарклайнами и активные сессии в UTC.`,children:(0,b.jsx)(i,{fragment:!0,layout:`block`,code:`<MarketOverview indices={indices} movers={movers} />
<IndexCard symbol="SPX" name="S&P 500" value={5942.15} changePct={0.84} />
<MarketStatus market="NASDAQ" state="open" />
<TradingSessionClock currentHourUtc={14.5} sessions={sessions} />`,children:(0,b.jsx)(_,{})})}),(0,b.jsx)(s,{id:`calendars-news`,label:`Календари и финансовые новости`,description:`EconomicCalendar, EarningsCalendar и NewsFeed отображают макрорелизы по важности, квартальные отчёты EPS и ленту новостей с тикерами.`,children:(0,b.jsx)(i,{fragment:!0,layout:`block`,code:`<EconomicCalendar events={events} />
<EarningsCalendar items={earnings} />
<NewsFeed items={stories} />`,children:(0,b.jsx)(a,{})})}),(0,b.jsx)(s,{id:`portfolio-analytics`,label:`Портфель, распределение и настроения`,description:`PortfolioSummary, AssetAllocationChart, PerformanceChart и SentimentGauge показывают оценку активов, доли классов, сравнение с бенчмарком и индекс настроений.`,children:(0,b.jsx)(i,{fragment:!0,layout:`block`,code:`<PortfolioSummary totalValue={128450} dayChange={{ amount: 1420, pct: 1.12 }} totalReturn={{ amount: 18450, pct: 16.77 }} cashBalance={12400} />
<AssetAllocationChart slices={slices} />
<PerformanceChart labels={labels} portfolio={portfolio} benchmark={benchmark} />
<SentimentGauge value={52} />`,children:(0,b.jsx)(o,{})})}),(0,b.jsx)(s,{id:`dividends-statements`,label:`Дивиденды и финансовая отчётность`,description:`DividendTable и FinancialStatementTable выводят график дивидендных выплат и показатели компании по отчётным периодам.`,children:(0,b.jsx)(i,{fragment:!0,layout:`block`,code:`<DividendTable rows={dividends} />
<FinancialStatementTable periods={["Q1 2026", "Q2 2026"]} rows={statementRows} />`,children:(0,b.jsx)(d,{})})}),(0,b.jsx)(s,{id:`converter-wallet-countdown`,label:`Конвертер валют, кошелёк, операции и таймер свечи`,description:`CurrencyConverter меняет направление с инверсией курса, CryptoWalletCard сокращает и копирует адрес, TransactionList показывает статусы операций, а CandleCountdown отсчитывает закрытие свечи.`,children:(0,b.jsx)(i,{fragment:!0,layout:`block`,code:`<CurrencyConverter defaultAmount={100} defaultFrom="USD" defaultTo="EUR" rate={0.92} />
<CryptoWalletCard walletName="Казначейство" network="Ethereum" address="0x71C7656EC7ab88b098defB751B7401B5f6d89A4" balance={4.25} asset="ETH" fiatValue={13600} />
<TransactionList items={transactions} />
<CandleCountdown timeframe="15m" durationSeconds={900} remainingSeconds={245} />`,children:(0,b.jsx)(c,{})})})]})}export{x as default};