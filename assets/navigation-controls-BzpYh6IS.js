import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Jo as r,_o as i,ci as a,qo as o}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{g as s,h as c,il as l,od as u}from"./chunk-C3GUITPO-D03fdxoB.js";import{Ea as d,Fn as f,Ki as p,et as m,fa as h,mi as g,ni as _,qa as v,vr as y,yi as b}from"./index-C2krkJy9.js";var x=e(t(),1),S=n(),C=`import { useState } from "react"

function TaskListLoadMore() {
  const [loaded, setLoaded] = useState(10)
  const [loading, setLoading] = useState(false)
  const handleLoad = () => {
    setLoading(true)
    window.setTimeout(() => {
      setLoaded((prev) => Math.min(40, prev + 10))
      setLoading(false)
    }, 350)
  }
  return <LoadMore loaded={loaded} total={40} loading={loading} onLoad={handleLoad} />
}`,w=`<ActivityBar
  items={[
    { id: "files", label: "Файлы", icon: <FolderIcon />, badge: 3 },
    { id: "search", label: "Поиск", icon: <SearchIcon /> },
  ]}
  footerItems={[{ id: "settings", label: "Настройки", icon: <SettingsIcon /> }]}
  value="files"
  onSelect={(id) => console.log(id)}
/>
<ActivityBarItem icon={<FolderIcon />} label="Файлы" active badge={3} />`,T=`<HistoryNavigation
  entries={[
    { id: "inbox", label: "Входящие" },
    { id: "draft", label: "Черновик" },
    { id: "release", label: "Релиз" },
  ]}
  index={1}
  onNavigate={(ix) => console.log(ix)}
/>`,E=`use anikin_lab_gpui::prelude::{
    DsActivityBar, DsActivityBarItem, DsHistoryEntry, DsHistoryNavigation, DsLoadMore, IconName,
};

let lm = DsLoadMore::new("lm", 10, 40);
let bar = DsActivityBar::new("rail").item(DsActivityBarItem::new("files", IconName::Inbox, "Файлы").badge(3));`;function D(){let[e,t]=(0,x.useState)(10),[n,r]=(0,x.useState)(!1),i=(0,x.useRef)(null);return(0,x.useEffect)(()=>()=>{i.current!==null&&window.clearTimeout(i.current)},[]),{loaded:e,loading:n,handleLoad:()=>{n||e>=40||(r(!0),i.current=window.setTimeout(()=>{i.current=null,t(e=>Math.min(40,e+10)),r(!1)},350))},handleReset:()=>{i.current!==null&&(window.clearTimeout(i.current),i.current=null),r(!1),t(10)}}}function O(){let e=D(),[t,n]=(0,x.useState)(`files`),[O,k]=(0,x.useState)(1),A=[{id:`inbox`,label:`Входящие`},{id:`draft`,label:`Черновик`},{id:`release`,label:`Релиз`}];return(0,S.jsxs)(_,{kind:`component`,route:`/components/navigation-controls`,description:`Навигационные контролы: пошаговая дозагрузка LoadMore, боковая панель активностей ActivityBar / ActivityBarItem и навигация по истории HistoryNavigation. Числовой регулятор Stepper находится на странице Slider.`,usage:(0,S.jsx)(v,{use:[`LoadMore — явная дозагрузка со счётчиком, блокировкой и спиннером во время loading и скрытием кнопки при достижении total.`,`ActivityBar и ActivityBarItem — вертикальная иконочная полоса с нейтральной подсветкой активного раздела, бейджами и клавиатурным выбором.`,`HistoryNavigation — перемещение назад/вперёд с блокировкой на границах и списком посещений от новых к старым.`],avoid:[{text:`Классическая постраничная навигация с номерами страниц.`,instead:{label:`Pagination`,href:`/components/pagination`}},{text:`Автоматическая бесконечная подгрузка при прокрутке до края.`,instead:{label:`InfiniteScrollTrigger`,href:`/components/virtual-scroller`}},{text:`Числовой степпер с кнопками и шагом изменения.`,instead:{label:`Slider / Stepper`,href:`/components/slider`}}]}),example:(0,S.jsx)(f,{layout:`block`,code:`<HistoryNavigation
  entries={[
    { id: "overview", label: "Обзор" },
    { id: "tasks", label: "Задачи" },
    { id: "release", label: "Релиз" },
  ]}
  index={1}
  onNavigate={() => {}}
/>
<LoadMore loaded={20} total={40} onLoad={() => {}} />`,gpuiCode:E,children:(0,S.jsxs)(h,{gap:`sm`,children:[(0,S.jsx)(l,{entries:[{id:`overview`,label:`Обзор`},{id:`tasks`,label:`Задачи`},{id:`release`,label:`Релиз`}],index:1,onNavigate:()=>{}}),(0,S.jsx)(u,{loaded:20,total:40,onLoad:()=>{}})]})}),imports:(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(y,{from:`@chucky23/design-system/react`,names:[`LoadMore`,`ActivityBar`,`ActivityBarItem`,`HistoryNavigation`]}),(0,S.jsx)(y,{from:`@chucky23/design-system/icons`,names:[`FolderIcon`,`SearchIcon`,`SettingsIcon`]})]}),api:(0,S.jsx)(m,{items:[{name:`LoadMore`,props:[{name:`loaded`,type:`number`,required:!0,description:`Число уже загруженных элементов.`},{name:`total`,type:`number`,required:!0,description:`Общее число элементов; при loaded >= total кнопка скрывается.`},{name:`loading`,type:`boolean`,defaultValue:`false`,description:`Показывает Spinner и блокирует повторные нажатия.`}]},{name:`ActivityBar`,props:[{name:`items`,type:`readonly ActivityBarItemSpec[]`,required:!0,description:`Основные разделы в верхней части полосы.`},{name:`footerItems`,type:`readonly ActivityBarItemSpec[]`,defaultValue:`[]`,description:`Служебные разделы в нижней части полосы.`}]},{name:`HistoryNavigation`,props:[{name:`entries`,type:`readonly HistoryEntry[]`,required:!0,description:`Хронологический стек посещений.`},{name:`index`,type:`number`,required:!0,description:`Текущая позиция в стеке; кнопки на границах отключены.`}]}]}),related:(0,S.jsx)(g,{links:[{href:`/components/palettes`,label:`CommandPalette`,description:`Палитры команд, файлов и глобального поиска.`},{href:`/components/slider`,label:`Slider / Stepper`,description:`Ползунки и числовой степпер Stepper.`},{href:`/components/pagination`,label:`Pagination`,description:`Постраничное переключение реестра.`},{href:`/components/sidebar`,label:`Sidebar`,description:`Боковая навигация с группами и вложенностью.`}]}),children:[(0,S.jsx)(p,{id:`load-more`,label:`Дозагрузка списка (LoadMore)`,description:`Старт с 10 из 40, шаг +10 с задержкой 350 мс и спиннером во время loading. При 40 из 40 кнопка загрузки скрывается, а кнопка «Сбросить» позволяет повторить цикл.`,children:(0,S.jsx)(f,{code:C,gpuiCode:E,layout:`block`,children:(0,S.jsxs)(h,{gap:`sm`,children:[(0,S.jsxs)(b,{gap:`sm`,align:`center`,children:[(0,S.jsx)(u,{loaded:e.loaded,total:40,loading:e.loading,onLoad:e.handleLoad}),e.loaded>=40?(0,S.jsx)(a,{type:`button`,size:`xs`,tone:`neutral`,variant:`outline`,onClick:e.handleReset,children:`Сбросить`}):null]}),(0,S.jsxs)(d,{tone:`muted`,"data-testid":`load-more-status`,children:[`Загружено записей: `,e.loaded,` из 40`]})]})})}),(0,S.jsx)(p,{id:`activity-bar`,label:`Панель активностей (ActivityBar и ActivityBarItem)`,description:`Вертикальная иконочная полоса с нейтральной подсветкой активного раздела, бейджами и клавиатурной навигацией.`,children:(0,S.jsx)(f,{code:w,layout:`block`,children:(0,S.jsxs)(h,{gap:`sm`,children:[(0,S.jsx)(c,{items:[{id:`files`,label:`Файлы`,icon:(0,S.jsx)(i,{}),badge:3},{id:`search`,label:`Поиск`,icon:(0,S.jsx)(o,{})}],footerItems:[{id:`settings`,label:`Настройки`,icon:(0,S.jsx)(r,{})}],value:t,onSelect:n}),(0,S.jsx)(s,{icon:(0,S.jsx)(i,{}),label:`Отдельный пункт панели`,active:!0,badge:3}),(0,S.jsxs)(d,{tone:`muted`,"data-testid":`activity-bar-status`,children:[`Активный раздел: `,t]})]})})}),(0,S.jsx)(p,{id:`history-navigation`,label:`Навигация по истории (HistoryNavigation)`,description:`Переход назад и вперёд с отключением кнопок на границах и раскрываемым списком посещений.`,children:(0,S.jsx)(f,{code:T,layout:`block`,children:(0,S.jsxs)(h,{gap:`sm`,className:`min-h-44`,children:[(0,S.jsx)(l,{entries:A,index:O,onNavigate:k}),(0,S.jsxs)(d,{tone:`muted`,"data-testid":`history-status`,children:[`Текущий экран: `,A[O]?.label]})]})})})]})}export{O as default};