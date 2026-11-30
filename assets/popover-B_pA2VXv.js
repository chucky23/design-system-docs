import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{fi as t,za as n}from"./chunk-TOQQD6WL-Dgp9weOj.js";import{a as r,i,o as a,r as o}from"./chunk-4QXXKRFQ-C5kAQ6nX.js";import{S as s}from"./chunk-3H2H6XYV-DaQAOnDK.js";import{Ct as c,Ht as l,N as u,Pt as d,gn as f,lt as p,tr as m,zt as h}from"./index-BnIMcdRg.js";var g=e();function _(){return(0,g.jsxs)(d,{kind:`component`,route:`/components/popover`,description:`Небольшое окно у элемента: поле, список или пояснение. Бери его, когда правка короткая и уводить человека с экрана незачем.`,usage:(0,g.jsx)(m,{use:[`Небольшое поле, список или пояснение у элемента без перехода.`,`Фильтр или выбор, который закрывается щелчком мимо.`],avoid:[{text:`Подсказка без интерактивного содержимого.`,instead:{href:`/components/tooltip`,label:`Tooltip`}},{text:`Форма, которую нужно закончить или отменить.`,instead:{href:`/components/dialog`,label:`Dialog`}},{text:`Список действий.`,instead:{href:`/components/dropdown-menu`,label:`DropdownMenu`}}]}),example:(0,g.jsx)(p,{code:`<Popover>
  <PopoverTrigger render={<Button tone="neutral" variant="outline" />}>Параметры</PopoverTrigger>
  <PopoverContent>
    <Label htmlFor="due">Срок задачи</Label>
    <Input id="due" defaultValue="12.11.2026" />
  </PopoverContent>
</Popover>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, px};

let popover = DsPopover::new("task-params")
    .width(px(260.0))
    .trigger(
        DsButton::new("params-trigger")
            .label("Параметры")
            .variant(DsButtonVariant::Outline),
    )
    .content(|_state, _window, _cx| DsField::new("Срок задачи").control(div()));`,children:(0,g.jsx)(h,{})}),imports:(0,g.jsx)(c,{code:`import { Button, Input, Label, Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@chucky23/design-system/react"
import { FieldRecipe } from "@chucky23/design-system/recipes/field"`}),api:(0,g.jsx)(u,{items:[{name:`Popover`,props:[{name:`open`,type:`boolean`,description:`Управляемое состояние, вместе с onOpenChange.`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Начальное состояние без управления.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Вызывается при открытии и закрытии.`}]},{name:`PopoverContent`,props:[{name:`anchor`,type:`Element | RefObject<Element> | VirtualElement`,defaultValue:`триггер`,description:`Элемент, к которому привязано окно вместо триггера. Для поля ввода со списком добавь initialFocus={false} и finalFocus={false}.`},{name:`side`,type:`"top" | "bottom" | "left" | "right"`,defaultValue:`"bottom"`,description:`Сторона появления.`},{name:`align`,type:`"start" | "center" | "end"`,defaultValue:`"start"`,description:`Выравнивание вдоль триггера.`},{name:`sideOffset`,type:`number`,defaultValue:`4`,description:`Отступ от якоря в пикселях.`},{name:`alignOffset`,type:`number`,defaultValue:`0`,description:`Сдвиг вдоль якоря в пикселях.`}]},{name:`PopoverTrigger, PopoverClose`,props:[{name:`render`,type:`ReactElement`,description:`Элемент вместо кнопки по умолчанию: render={<Button />}.`}]}]}),related:(0,g.jsx)(l,{links:[{href:`/components/dropdown-menu`,label:`DropdownMenu`,description:`Список действий у кнопки.`},{href:`/components/tooltip`,label:`Tooltip`,description:`Короткая подсказка без интерактивного содержимого.`},{href:`/components/dialog`,label:`Dialog`,description:`Окно, которое прерывает работу.`}]}),children:[(0,g.jsx)(f,{id:`open`,label:`Открытие по кнопке`,description:`Когда значение правят на месте, например срок задачи. Окно закрывается щелчком снаружи, Escape или PopoverClose.`,children:(0,g.jsx)(p,{code:`<Popover>
  <PopoverTrigger render={<Button tone="neutral" variant="outline" />}>Срок</PopoverTrigger>
  <PopoverContent className="flex w-40 max-w-[var(--available-width)] flex-col gap-3">
    <FieldRecipe label="Дата" htmlFor="due-date">
      <Input id="due-date" defaultValue="12.11.2026" />
    </FieldRecipe>
    <PopoverClose render={<Button size="xs" className="self-start" />}>Применить</PopoverClose>
  </PopoverContent>
</Popover>`,children:(0,g.jsxs)(o,{children:[(0,g.jsx)(a,{render:(0,g.jsx)(n,{tone:`neutral`,variant:`outline`}),children:`Срок`}),(0,g.jsxs)(r,{className:`flex w-40 max-w-[var(--available-width)] flex-col gap-3`,children:[(0,g.jsx)(s,{label:`Дата`,htmlFor:`due-date`,children:(0,g.jsx)(t,{id:`due-date`,defaultValue:`12.11.2026`})}),(0,g.jsx)(i,{render:(0,g.jsx)(n,{size:`xs`,className:`self-start`}),children:`Применить`})]})]})})}),(0,g.jsx)(f,{id:`side`,label:`Стороны`,description:`Когда окно не должно закрывать соседний элемент: side и align выбирают место, у края экрана окно переворачивается.`,children:(0,g.jsxs)(p,{code:`<Popover>
  <PopoverTrigger render={<Button tone="neutral" variant="outline" />}>Справа</PopoverTrigger>
  <PopoverContent side="right" align="start">Окно справа от кнопки.</PopoverContent>
</Popover>
<Popover>
  <PopoverTrigger render={<Button tone="neutral" variant="outline" />}>Сверху</PopoverTrigger>
  <PopoverContent side="top" align="center">Окно над кнопкой.</PopoverContent>
</Popover>`,children:[(0,g.jsxs)(o,{children:[(0,g.jsx)(a,{render:(0,g.jsx)(n,{tone:`neutral`,variant:`outline`}),children:`Справа`}),(0,g.jsx)(r,{side:`right`,align:`start`,children:`Окно справа от кнопки.`})]}),(0,g.jsxs)(o,{children:[(0,g.jsx)(a,{render:(0,g.jsx)(n,{tone:`neutral`,variant:`outline`}),children:`Сверху`}),(0,g.jsx)(r,{side:`top`,align:`center`,children:`Окно над кнопкой.`})]})]})})]})}export{_ as default};