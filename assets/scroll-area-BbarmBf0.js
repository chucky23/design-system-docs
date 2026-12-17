import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,Vi as n,Wa as r,Wi as i,_r as a,ei as o,et as s,fi as c}from"./index-zicqrgCX.js";var l=e();function u(){return(0,l.jsxs)(o,{kind:`component`,route:`/components/scroll-area`,description:`Своя область с прокруткой внутри экрана: журнал в панели, широкая таблица. Прокручивается и с клавиатуры.`,usage:(0,l.jsx)(r,{use:[`Своя область с прокруткой внутри экрана: список в панели, широкая таблица.`],avoid:[{text:`Прокрутка всей страницы: её держит оболочка.`,instead:{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`}},{text:`Список во всплывающем окне: Select и Command прокручиваются сами.`,instead:{href:`/components/select`,label:`Select`}}]}),example:(0,l.jsx)(t,{fragment:!0,layout:`block`,code:`<ScrollArea className="h-40 rounded-md border border-border" aria-label="Журнал проверок">
  <List>
    {entries.map((entry) => <ListItem key={entry}>{entry}</ListItem>)}
  </List>
</ScrollArea>`,children:(0,l.jsx)(n,{})}),imports:(0,l.jsx)(a,{from:`@chucky23/design-system/react`,names:[`ScrollArea`,`List`,`ListItem`]}),api:(0,l.jsx)(s,{items:[{name:`ScrollArea`,props:[{name:`orientation`,type:`"vertical" | "horizontal" | "both"`,defaultValue:`"vertical"`,description:`Оси прокрутки.`},{name:`scrollbar`,type:`"native" | "overlay"`,defaultValue:`"native"`,description:`Полоса браузера или накладная полоса с показом при наведении и прокрутке.`},{name:`tabIndex`,type:`number`,defaultValue:`0`,description:`Область получает фокус и прокручивается с клавиатуры.`},{name:`aria-label`,type:`string`,description:`Имя области. С ним область получает role group.`},{name:`aria-labelledby`,type:`string`,description:`Идентификатор элемента с именем области.`}]}]}),related:(0,l.jsx)(c,{links:[{href:`/components/resizable`,label:`Resizable`,description:`Панели с изменяемой шириной, каждая со своей прокруткой.`},{href:`/components/table`,label:`Table`,description:`Таблица прокручивается по горизонтали сама.`}]}),children:[(0,l.jsx)(i,{id:`overlay`,label:`Накладная полоса`,description:`Наведи указатель на список или начни прокрутку. Бегунок появится поверх содержимого, ширина списка сохранится.`,children:(0,l.jsx)(t,{fragment:!0,layout:`block`,code:`<ScrollArea scrollbar="overlay" className="h-[200px] w-80" aria-label="Список с накладной полосой">
  <ul role="list" className="m-0 list-none p-0">
    {rows.map((row) => (
      <li className="border-b border-border px-3 py-2 text-sm" key={row}>{row}</li>
    ))}
  </ul>
</ScrollArea>`,children:(0,l.jsx)(n,{scrollbar:`overlay`})})}),(0,l.jsx)(i,{id:`scrollbar`,label:`Полоса браузера`,description:`Перетащи бегунок, чтобы сдвинуть список. Момент появления полосы зависит от настроек браузера и системы. Объект ref указывает на прокручиваемую область.`,children:(0,l.jsx)(t,{fragment:!0,layout:`block`,code:`const viewport = useRef<HTMLDivElement>(null)

return (
  <ScrollArea ref={viewport} className="h-[200px] w-80" aria-label="Список с полосой браузера">
    <ul role="list" className="m-0 list-none p-0">
      {rows.map((row) => (
        <li className="border-b border-border px-3 py-2 text-sm" key={row}>{row}</li>
      ))}
    </ul>
  </ScrollArea>
)`,children:(0,l.jsx)(n,{scrollbar:`native`})})}),(0,l.jsx)(i,{id:`both`,label:`Две оси`,description:`Когда строки длиннее панели, например журнал с регионом и задержкой: orientation=both прокручивает по двум осям.`,children:(0,l.jsx)(t,{layout:`block`,code:`<ScrollArea orientation="both" className="h-40" aria-label="Широкий журнал">…</ScrollArea>`,children:(0,l.jsx)(n,{orientation:`both`})})}),(0,l.jsx)(i,{id:`fade`,label:`Затухание края`,description:`Затухание показывает, где список продолжается. Прокрутите журнал до конца: нижняя граница станет чёткой, а сверху останется переход.`,children:(0,l.jsx)(t,{layout:`block`,code:`const entries = Array.from({ length: 20 }, (_, i) => "Проверка №" + (i + 1))

function BuildLog() {
  return (
    <ScrollArea className="h-40 rounded-md border border-border" aria-label="Журнал проверок">
      <List>
        {entries.map((entry) => <ListItem key={entry}>{entry}</ListItem>)}
      </List>
    </ScrollArea>
  )
}`,children:(0,l.jsx)(n,{fade:!0})})})]})}export{u as default};