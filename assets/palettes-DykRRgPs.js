import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{ci as r}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{Av as i,Cu as a,Dc as o,Fh as s,Mh as c,Ph as l,Pr as u,bC as d,v_ as f}from"./chunk-C3GUITPO-D03fdxoB.js";import{Ea as p,Fn as m,Ki as h,et as g,fa as _,mi as v,ni as y,qa as b,vr as x}from"./index-C9Nott8Z.js";var S=e(t(),1),C=n(),w=`<GoToLine maxLines={240} onJump={(line, column) => console.log(line, column)} />
<JumpTo maxLines={240} onJump={(line, column) => console.log(line, column)} />`,T=`<CommandPalette
  commands={[
    { id: "open", label: "Открыть файл", group: "Файл", shortcut: "Meta+O" },
    { id: "save", label: "Сохранить файл", group: "Файл", shortcut: "Meta+S" },
  ]}
  recentIds={["save"]}
  onRun={(id) => console.log(id)}
/>`,E=`<CommandPalette
  commands={[
    { id: "build", label: "Собрать пакет", group: "Сборка" },
    { id: "lint", label: "Проверить стиль", group: "Сборка" },
  ]}
  recentIds={["build"]}
  onRun={(id) => console.log(id)}
/>`,D=`<QuickOpen
  files={["src/main.rs", "crates/anikin/src/lib.rs"]}
  recentFiles={["crates/anikin/src/lib.rs"]}
  onOpen={(path) => console.log(path)}
/>`,O=`<QuickSwitcher
  items={[
    { id: "current", label: "Спецификация", note: "Документ" },
    { id: "previous", label: "Токены дизайна", note: "Документ" },
  ]}
  onSwitch={(id) => console.log(id)}
/>`,k=`<SearchPalette
  search={(q) => [{ title: "Файлы", items: [{ id: "1", label: q || "tokens.json", note: "JSON" }] }]}
  onOpen={(id) => console.log(id)}
/>
<SpotlightSearch
  search={(q) => [{ title: "Команды", items: [{ id: "2", label: q || "Собрать пакет" }] }]}
  onOpen={(id) => console.log(id)}
/>`,A=`<QuickLauncher
  open={false}
  search={(q) => [{ title: "Запуск", items: [{ id: "1", label: q || "Терминал" }] }]}
  onOpen={(id) => console.log(id)}
  onClose={() => {}}
/>`,j=`use anikin_lab_gpui::prelude::{
    DsCommandPalette, DsGoToLine, DsJumpTo, DsPaletteCommand, DsQuickLauncher,
    DsQuickOpen, DsQuickSwitcher, DsQuickSwitcherItem, DsSearchPalette, DsSpotlightSearch,
};

let palette = DsCommandPalette::new(
    "commands",
    vec![DsPaletteCommand::new("save", "Сохранить", "Файл").shortcut("secondary-s")],
)
.recent(["save"]);`;function M(){let[e,t]=(0,S.useState)(`—`),[n,M]=(0,S.useState)(`—`),[N,P]=(0,S.useState)(`—`),[F,I]=(0,S.useState)(`—`),[L,R]=(0,S.useState)(`—`),[z,B]=(0,S.useState)(!1),V=e=>[{title:`Файлы`,items:[{id:`tokens`,label:`packages/anikin-lab/tokens.json`,note:`JSON`},{id:`palettes`,label:`packages/anikin-lab/src/components/palettes.tsx`,note:`TSX`}].filter(t=>e.trim().length===0||!!d(e,t.label))}];return(0,C.jsxs)(y,{kind:`component`,route:`/components/palettes`,description:`Готовые data-driven пресеты поверх того же визуального языка, что и низкоуровневый Command: передаёшь массив команд, файлов или результатов — получаешь нечёткий поиск, подсветку совпадений и недавние элементы.`,usage:(0,C.jsx)(b,{use:[`CommandPalette — готовый пресет команд с нечётким ранжированием (fuzzyMatch), подсветкой совпадений и группой недавних.`,`QuickOpen и QuickSwitcher — готовые пресеты быстрого открытия файла по пути и MRU-переключения между документами.`,`SearchPalette, SpotlightSearch и QuickLauncher — глобальный поиск с группами и модальный лаунчер поверх интерфейса.`,`GoToLine и JumpTo — ввод line и line:column с мгновенной проверкой диапазона 1..maxLines.`],avoid:[{text:`Нужна произвольная JSX-композиция групп, слотов, нестандартный рендер пунктов или собственный CommandDialog поверх cmdk.`,instead:{label:`Command`,href:`/components/command`}},{text:`Простой выбор одного значения внутри формы.`,instead:{label:`Select`,href:`/components/select`}},{text:`Пошаговый интерактивный тур по элементам экрана.`,instead:{label:`Tour`,href:`/components/tour`}}]}),example:(0,C.jsx)(m,{code:T,gpuiCode:j,layout:`block`,children:(0,C.jsxs)(_,{gap:`sm`,children:[(0,C.jsx)(u,{commands:[{id:`open`,label:`Открыть файл`,group:`Файл`,shortcut:`Meta+O`},{id:`save`,label:`Сохранить файл`,group:`Файл`,shortcut:`Meta+S`},{id:`theme`,label:`Переключить тему`,group:`Вид`,shortcut:`Meta+Shift+T`}],recentIds:[`save`],onRun:e=>M(e)}),(0,C.jsxs)(p,{tone:`muted`,"data-testid":`palette-command-status`,children:[`Последняя команда: `,n]})]})}),imports:(0,C.jsx)(x,{from:`@chucky23/design-system/react`,names:[`GoToLine`,`JumpTo`,`CommandPalette`,`QuickOpen`,`QuickSwitcher`,`SearchPalette`,`SpotlightSearch`,`QuickLauncher`,`fuzzyMatch`,`parseGoToLine`]}),api:(0,C.jsx)(g,{items:[{name:`GoToLine`,props:[{name:`maxLines`,type:`number`,required:!0,description:`Верхняя граница допустимого номера строки.`},{name:`onJump`,type:`(line: number, column?: number) => void`,description:`Вызывается при подтверждении корректного адреса.`}]},{name:`CommandPalette`,props:[{name:`commands`,type:`readonly CommandPaletteItem[]`,required:!0,description:`Полный набор команд с группами и сочетаниями клавиш.`},{name:`recentIds`,type:`readonly string[]`,defaultValue:`[]`,description:`Команды, поднимаемые в группу недавних до ввода запроса.`},{name:`onRun`,type:`(commandId: string) => void`,description:`Вызывается при выполнении команды кликом или клавишей Enter.`}]},{name:`QuickOpen`,props:[{name:`files`,type:`readonly string[]`,required:!0,description:`Список путей файлов для нечёткого поиска.`},{name:`recentFiles`,type:`readonly string[]`,defaultValue:`[]`,description:`Недавние пути, выводимые первыми до ввода.`}]},{name:`QuickSwitcher`,props:[{name:`items`,type:`readonly QuickSwitcherItem[]`,required:!0,description:`MRU-список: индекс 0 — текущий элемент, индекс 1 выделяется при открытии.`}]},{name:`SearchPalette`,props:[{name:`search`,type:`(query: string) => readonly SearchPaletteGroup[]`,required:!0,description:`Источник сгруппированных результатов глобального поиска.`}]}]}),related:(0,C.jsx)(v,{links:[{href:`/components/command`,label:`Command`,description:`Базовый композитный примитив командной палитры.`},{href:`/components/tour`,label:`Tour`,description:`Подсветка целей и пошаговые туры по экрану.`},{href:`/components/navigation-controls`,label:`LoadMore`,description:`Контролы навигации: LoadMore, Stepper, ActivityBar, HistoryNavigation.`}]}),children:[(0,C.jsx)(h,{id:`go-to-line`,label:`Переход к строке (GoToLine и JumpTo)`,description:`Разбирает форматы line и line:column, проверяет границы и переходит по Enter.`,children:(0,C.jsx)(m,{code:w,layout:`block`,children:(0,C.jsxs)(_,{gap:`sm`,children:[(0,C.jsx)(o,{maxLines:240,onJump:(e,n)=>t(n?`${e}:${n}`:String(e))}),(0,C.jsx)(a,{maxLines:120,placeholder:`Быстрый переход (1–120)`,onJump:(e,n)=>t(n?`${e}:${n}`:String(e))}),(0,C.jsxs)(p,{tone:`muted`,"data-testid":`goto-status`,children:[`Цель перехода: `,e]})]})})}),(0,C.jsx)(h,{id:`command-palette`,label:`Палитра команд (CommandPalette)`,description:`Ранжирует совпадения, выделяет найденные буквы и позволяет запускать команды с клавиатуры.`,children:(0,C.jsx)(m,{code:E,layout:`block`,children:(0,C.jsx)(u,{commands:[{id:`build`,label:`Собрать пакет`,group:`Сборка`},{id:`lint`,label:`Проверить стиль`,group:`Сборка`}],recentIds:[`build`],onRun:e=>M(e)})})}),(0,C.jsx)(h,{id:`quick-open`,label:`Быстрое открытие файла (QuickOpen)`,description:`Разделяет имя файла и каталог, поднимает недавние пути до ввода запроса.`,children:(0,C.jsx)(m,{code:D,layout:`block`,children:(0,C.jsxs)(_,{gap:`sm`,children:[(0,C.jsx)(l,{files:[`src/main.rs`,`crates/anikin/src/lib.rs`,`packages/anikin-lab/tokens.json`],recentFiles:[`crates/anikin/src/lib.rs`],onOpen:e=>P(e)}),(0,C.jsxs)(p,{tone:`muted`,"data-testid":`quick-open-status`,children:[`Открыт файл: `,N]})]})})}),(0,C.jsx)(h,{id:`quick-switcher`,label:`Быстрый переключатель MRU (QuickSwitcher)`,description:`Открывается с выделением предыдущего документа (индекс 1), чтобы Enter мгновенно возвращал назад.`,children:(0,C.jsx)(m,{code:O,layout:`block`,children:(0,C.jsxs)(_,{gap:`sm`,children:[(0,C.jsx)(s,{items:[{id:`spec`,label:`Спецификация архитектуры`,note:`Документ`},{id:`tokens`,label:`Токены дизайна`,note:`Документ`},{id:`sprint`,label:`Спринт 42`,note:`Проект`}],onSwitch:e=>I(e)}),(0,C.jsxs)(p,{tone:`muted`,"data-testid":`quick-switcher-status`,children:[`Переключение: `,F]})]})})}),(0,C.jsx)(h,{id:`search-palette`,label:`Глобальный поиск (SearchPalette, SpotlightSearch, QuickLauncher)`,description:`Группирует результаты поиска, подсвечивает совпадения и открывается поверх интерфейса в QuickLauncher.`,children:(0,C.jsx)(m,{code:k,layout:`block`,children:(0,C.jsxs)(_,{gap:`sm`,children:[(0,C.jsx)(f,{search:V,onOpen:e=>R(e)}),(0,C.jsx)(i,{search:V,placeholder:`Spotlight-поиск`,onOpen:e=>R(e)}),(0,C.jsxs)(p,{tone:`muted`,"data-testid":`search-palette-status`,children:[`Выбран результат: `,L]})]})})}),(0,C.jsx)(h,{id:`quick-launcher`,label:`Верхнеуровневый лаунчер (QuickLauncher)`,description:`Открывается поверх всех слоёв и закрывается по выбору, Escape или клику вне панели.`,children:(0,C.jsx)(m,{code:A,layout:`block`,children:(0,C.jsxs)(_,{gap:`sm`,children:[(0,C.jsx)(r,{type:`button`,size:`sm`,variant:`outline`,onClick:()=>B(!0),children:`Открыть QuickLauncher`}),(0,C.jsx)(c,{open:z,search:V,onOpen:e=>R(e),onClose:()=>B(!1)})]})})})]})}export{M as default};