import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ko as t,ci as n,di as r,eo as i,fi as a,li as o,mi as s,pi as c,qo as l}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{Fn as u,Na as d,Wa as f,Wi as p,_r as m,ei as h,et as g,fi as _,wa as v}from"./index-CxmXYwmG.js";var y=e();function b(){return(0,y.jsxs)(h,{kind:`component`,route:`/components/tooltip`,description:`Короткая подсказка к кнопке-значку или сокращённой подписи. Видна при наведении и фокусе с клавиатуры, внутри нет кнопок и ссылок.`,usage:(0,y.jsx)(f,{use:[`Имя кнопки-значка и её сочетание клавиш.`,`Полный текст сокращённой подписи.`],avoid:[{text:`Ссылки, кнопки или поле внутри подсказки.`,instead:{href:`/components/popover`,label:`Popover`}},{text:`Сведения, без которых не выполнить задачу: их пишут на экране.`}]}),example:(0,y.jsx)(u,{code:`<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<IconButton label="Скопировать ссылку" variant="outline"><CopyIcon /></IconButton>} />
    <TooltipContent>Скопировать ссылку</TooltipContent>
  </Tooltip>
  <Tooltip>
    <TooltipTrigger render={<Button tone="neutral" variant="outline" aria-keyshortcuts="Meta+K" />}>Найти</TooltipTrigger>
    <TooltipContent shortcut="Meta+K">Поиск</TooltipContent>
  </Tooltip>
</TooltipProvider>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

// В обработчике .tooltip(|window, cx| ...) интерактивного элемента:
let tooltip = DsTooltip::new("Поиск")
    .shortcut("⌘K")
    .build(window, cx);`,children:(0,y.jsx)(d,{})}),imports:(0,y.jsx)(m,{code:`import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  Button,
  IconButton,
} from "@chucky23/design-system/react"
import {
  CopyIcon,
  SearchIcon,
  SettingsIcon,
} from "@chucky23/design-system/icons"`}),api:(0,y.jsx)(g,{items:[{name:`TooltipProvider`,props:[{name:`delay`,type:`number`,defaultValue:`400`,description:`Миллисекунды до первой подсказки. Соседняя подсказка после уже открытой появляется сразу.`},{name:`closeDelay`,type:`number`,defaultValue:`0`,description:`Миллисекунды до закрытия после ухода курсора.`}]},{name:`Tooltip`,props:[{name:`open, defaultOpen, onOpenChange`,type:`boolean, boolean, (open: boolean) => void`,description:`Управление открытием. Фокус после закрытия окна или меню подсказку не открывает.`},{name:`trackCursorAxis`,type:`"none" | "x" | "y" | "both"`,defaultValue:`"none"`,description:`Оси следования за указателем при наведении. Клавиатурный фокус привязывает подсказку к триггеру.`}]},{name:`TooltipTrigger`,props:[{name:`render`,type:`ReactElement`,description:`Элемент-триггер: render={<IconButton />}.`},{name:`delay`,type:`number`,description:`Задержка наведения отдельного триггера в миллисекундах. При раннем уходе указателя подсказка отменяется.`}]},{name:`TooltipContent`,props:[{name:`shortcut`,type:`string`,description:`Сочетание в формате aria-keyshortcuts: показывается справа от текста. Клавишу назначает приложение.`},{name:`side`,type:`"top" | "bottom" | "left" | "right"`,defaultValue:`"top"`,description:`Сторона появления.`},{name:`align`,type:`"start" | "center" | "end"`,defaultValue:`"center"`,description:`Выравнивание вдоль триггера.`},{name:`sideOffset`,type:`number`,defaultValue:`4`,description:`Отступ от триггера в пикселях.`},{name:`alignOffset`,type:`number`,defaultValue:`0`,description:`Сдвиг вдоль триггера в пикселях.`}]}]}),related:(0,y.jsx)(_,{links:[{href:`/components/key-hint`,label:`KeyHint`,description:`Как выводится сочетание в подсказке.`},{href:`/components/popover`,label:`Popover`,description:`Окно с интерактивным содержимым.`},{href:`/components/button`,label:`Button`,description:`IconButton требует подпись, подсказка её дублирует.`}]}),children:[(0,y.jsx)(p,{id:`icon-buttons`,label:`Кнопки-значки`,description:`Когда у кнопки нет текста: подсказка называет действие глазами, подпись IconButton — для скринридера.`,children:(0,y.jsx)(u,{code:`<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<IconButton label="Настройки" variant="outline"><SettingsIcon /></IconButton>} />
    <TooltipContent>Настройки</TooltipContent>
  </Tooltip>
  <Tooltip>
    <TooltipTrigger render={<IconButton label="Скопировать" variant="outline"><CopyIcon /></IconButton>} />
    <TooltipContent>Скопировать</TooltipContent>
  </Tooltip>
</TooltipProvider>`,children:(0,y.jsxs)(c,{children:[(0,y.jsxs)(r,{children:[(0,y.jsx)(s,{render:(0,y.jsx)(o,{label:`Настройки`,variant:`outline`,children:(0,y.jsx)(l,{})})}),(0,y.jsx)(a,{children:`Настройки`})]}),(0,y.jsxs)(r,{children:[(0,y.jsx)(s,{render:(0,y.jsx)(o,{label:`Скопировать`,variant:`outline`,children:(0,y.jsx)(i,{})})}),(0,y.jsx)(a,{children:`Скопировать`})]})]})})}),(0,y.jsx)(p,{id:`shortcut`,label:`Сочетание клавиш`,description:`Когда у действия есть сочетание клавиш: IconButton объявляет его через aria-keyshortcuts, подсказка показывает.`,children:(0,y.jsx)(u,{code:`<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<IconButton label="Поиск" aria-keyshortcuts="Meta+K"><SearchIcon /></IconButton>} />
    <TooltipContent shortcut="Meta+K">Поиск</TooltipContent>
  </Tooltip>
</TooltipProvider>`,children:(0,y.jsx)(c,{children:(0,y.jsxs)(r,{children:[(0,y.jsx)(s,{render:(0,y.jsx)(o,{label:`Поиск`,"aria-keyshortcuts":`Meta+K`,children:(0,y.jsx)(t,{})})}),(0,y.jsx)(a,{shortcut:`Meta+K`,children:`Поиск`})]})})})}),(0,y.jsx)(p,{id:`follow-pointer`,label:`Следование за указателем`,description:`Подсказка появляется через 200 мс наведения. При переходе к кнопке клавишей Tab подсказка остаётся у кнопки.`,children:(0,y.jsx)(u,{code:`<Tooltip trackCursorAxis="both">
  <TooltipTrigger delay={200} render={<Button tone="neutral" variant="outline" />}>Поиск по рабочей области</TooltipTrigger>
  <TooltipContent shortcut="Meta+K"><strong>Поиск</strong></TooltipContent>
</Tooltip>`,children:(0,y.jsxs)(r,{trackCursorAxis:`both`,children:[(0,y.jsx)(s,{delay:200,render:(0,y.jsx)(n,{tone:`neutral`,variant:`outline`}),children:`Поиск по рабочей области`}),(0,y.jsx)(a,{shortcut:`Meta+K`,children:(0,y.jsx)(v,{as:`strong`,tone:`strong`,className:`text-xs`,children:`Поиск`})})]})})}),(0,y.jsx)(p,{id:`sides`,label:`Стороны`,description:`Когда подсказка сверху закрыла бы соседнюю строку или заголовок: side выбирает другую сторону.`,children:(0,y.jsx)(u,{code:`<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<Button tone="neutral" variant="outline" />}>Снизу</TooltipTrigger>
    <TooltipContent side="bottom">Подсказка снизу</TooltipContent>
  </Tooltip>
  <Tooltip>
    <TooltipTrigger render={<Button tone="neutral" variant="outline" />}>Справа</TooltipTrigger>
    <TooltipContent side="right">Подсказка справа</TooltipContent>
  </Tooltip>
</TooltipProvider>`,children:(0,y.jsxs)(c,{children:[(0,y.jsxs)(r,{children:[(0,y.jsx)(s,{render:(0,y.jsx)(n,{tone:`neutral`,variant:`outline`}),children:`Снизу`}),(0,y.jsx)(a,{side:`bottom`,children:`Подсказка снизу`})]}),(0,y.jsxs)(r,{children:[(0,y.jsx)(s,{render:(0,y.jsx)(n,{tone:`neutral`,variant:`outline`}),children:`Справа`}),(0,y.jsx)(a,{side:`right`,children:`Подсказка справа`})]})]})})})]})}export{b as default};