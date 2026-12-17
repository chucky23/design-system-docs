import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Cn as t,En as n,Tn as r,ci as i,nr as a,wn as o}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{S as s}from"./chunk-KLJT7HNN-79x0l2wl.js";import{Fn as c,Q as l,Wa as u,Wi as d,_r as f,ei as p,et as m,fi as h,si as g}from"./index-CxmXYwmG.js";var _=e();function v(){return(0,_.jsxs)(p,{kind:`component`,route:`/components/popover`,description:`Небольшое окно у элемента: поле, список или пояснение. Бери его, когда правка короткая и уводить человека с экрана незачем.`,usage:(0,_.jsx)(u,{use:[`Небольшое поле, список или пояснение у элемента без перехода.`,`Фильтр или выбор, который закрывается щелчком мимо.`],avoid:[{text:`Подсказка без интерактивного содержимого.`,instead:{href:`/components/tooltip`,label:`Tooltip`}},{text:`Форма, которую нужно закончить или отменить.`,instead:{href:`/components/dialog`,label:`Dialog`}},{text:`Список действий.`,instead:{href:`/components/dropdown-menu`,label:`DropdownMenu`}}]}),example:(0,_.jsx)(c,{code:`<Popover>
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
    .content(|_state, _window, _cx| DsField::new("Срок задачи").control(div()));`,children:(0,_.jsx)(g,{})}),imports:(0,_.jsx)(f,{code:`import { Button, Input, Label, Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@chucky23/design-system/react"
import { FieldRecipe } from "@chucky23/design-system/recipes/field"`}),api:(0,_.jsx)(m,{items:[{name:`Popover`,props:[{name:`open`,type:`boolean`,description:`Управляемое состояние, вместе с onOpenChange.`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Начальное состояние без управления.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Вызывается при открытии и закрытии.`}]},{name:`PopoverContent`,props:[{name:`anchor`,type:`Element | RefObject<Element> | VirtualElement`,defaultValue:`триггер`,description:`Элемент, к которому привязано окно вместо триггера. Для поля ввода со списком добавь initialFocus={false} и finalFocus={false}.`},{name:`side`,type:`"top" | "bottom" | "left" | "right"`,defaultValue:`"bottom"`,description:`Сторона появления.`},{name:`align`,type:`"start" | "center" | "end"`,defaultValue:`"start"`,description:`Выравнивание вдоль триггера.`},{name:`sideOffset`,type:`number`,defaultValue:`4`,description:`Отступ от якоря в пикселях.`},{name:`alignOffset`,type:`number`,defaultValue:`0`,description:`Сдвиг вдоль якоря в пикселях.`}]},{name:`PopoverTrigger, PopoverClose`,props:[{name:`render`,type:`ReactElement`,description:`Элемент вместо кнопки по умолчанию: render={<Button />}.`}]}]}),related:(0,_.jsx)(h,{links:[{href:`/components/document-editor/callouts#api-doccallout`,label:`DocCallout`,description:`Заметка или предупреждение в тексте документа, которое всегда видно при чтении.`},{href:`/components/dropdown-menu`,label:`DropdownMenu`,description:`Список действий у кнопки.`},{href:`/components/tooltip`,label:`Tooltip`,description:`Короткая подсказка без интерактивного содержимого.`},{href:`/components/dialog`,label:`Dialog`,description:`Окно, которое прерывает работу.`}]}),children:[(0,_.jsx)(d,{id:`open`,label:`Открытие по кнопке`,description:`Когда значение правят на месте, например срок задачи. Окно закрывается щелчком снаружи, Escape или PopoverClose.`,children:(0,_.jsx)(c,{code:`<Popover>
  <PopoverTrigger render={<Button tone="neutral" variant="outline" />}>Срок</PopoverTrigger>
  <PopoverContent className="flex w-44 flex-col gap-3">
    <FieldRecipe label="Дата" htmlFor="due-date">
      <Input id="due-date" defaultValue="12.11.2026" />
    </FieldRecipe>
    <PopoverClose render={<Button size="xs" className="self-end" />}>Применить</PopoverClose>
  </PopoverContent>
</Popover>`,children:(0,_.jsxs)(t,{children:[(0,_.jsx)(n,{render:(0,_.jsx)(i,{tone:`neutral`,variant:`outline`}),children:`Срок`}),(0,_.jsxs)(r,{className:`flex w-44 flex-col gap-3`,children:[(0,_.jsx)(s,{label:`Дата`,htmlFor:`due-date`,children:(0,_.jsx)(a,{id:`due-date`,defaultValue:`12.11.2026`})}),(0,_.jsx)(o,{render:(0,_.jsx)(i,{size:`xs`,className:`self-end`}),children:`Применить`})]})]})})}),(0,_.jsx)(d,{id:`side`,label:`Стороны`,description:`Когда окно не должно закрывать соседний элемент: side и align выбирают место, у края экрана окно переворачивается.`,children:(0,_.jsxs)(c,{code:`<Popover>
  <PopoverTrigger render={<Button tone="neutral" variant="outline" />}>Справа</PopoverTrigger>
  <PopoverContent side="right" align="start">Окно справа от кнопки.</PopoverContent>
</Popover>
<Popover>
  <PopoverTrigger render={<Button tone="neutral" variant="outline" />}>Сверху</PopoverTrigger>
  <PopoverContent side="top" align="center">Окно над кнопкой.</PopoverContent>
</Popover>`,children:[(0,_.jsxs)(t,{children:[(0,_.jsx)(n,{render:(0,_.jsx)(i,{tone:`neutral`,variant:`outline`}),children:`Справа`}),(0,_.jsx)(r,{side:`right`,align:`start`,children:`Окно справа от кнопки.`})]}),(0,_.jsxs)(t,{children:[(0,_.jsx)(n,{render:(0,_.jsx)(i,{tone:`neutral`,variant:`outline`}),children:`Сверху`}),(0,_.jsx)(r,{side:`top`,align:`center`,children:`Окно над кнопкой.`})]})]})}),(0,_.jsx)(d,{id:`extended-overlays`,label:`Расширенные всплывающие и встроенные панели (DropdownPanel, InlinePopup, HoverCard, FloatingToolbar, Callout, Peek)`,description:`Выпадающие и встроенные панели с удержанием цикла Tab и возвратом фокуса триггеру, карточка по наведению HoverCard без перехвата фокуса, панель над выделением FloatingToolbar и раскрывающиеся в потоке Callout и Peek.`,children:(0,_.jsx)(c,{layout:`block`,code:`import { Button, Callout, DropdownPanel, FloatingToolbar, HoverCard, InlinePopup, Peek } from "@chucky23/design-system/react"

function AnchoredOverlays() {
  return (
    <>
      <DropdownPanel trigger={<Button variant="outline">Панель</Button>}>
        <Button size="sm" variant="outline">Готово</Button>
      </DropdownPanel>
      <InlinePopup triggerLabel="Подробнее">
        <Button size="sm" variant="outline">Закрыть</Button>
      </InlinePopup>
      <HoverCard trigger={<span>@anikin</span>} content={<span>Профиль участника</span>} />
      <FloatingToolbar actions={[{ id: "bold", label: "Жирный" }]} />
      <Callout title="Подробности"><span>Встроенное пояснение</span></Callout>
      <Peek title="Предпросмотр"><span>Фрагмент текста</span></Peek>
    </>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::{
  DsCallout, DsDropdownPanel, DsFloatingToolbar, DsFloatingToolbarAction, DsHoverCard, DsInlinePopup, DsPeek,
};

let panel = DsDropdownPanel::new("panel");
let inline = DsInlinePopup::new("inline");
let card = DsHoverCard::new("user-card");
let bar = DsFloatingToolbar::new("sel-bar").action(DsFloatingToolbarAction::new("bold", "Жирный"));
let callout = DsCallout::new("details", "Подробности");
let peek = DsPeek::new("preview", "Предпросмотр");`,children:(0,_.jsx)(l,{})})})]})}export{v as default};