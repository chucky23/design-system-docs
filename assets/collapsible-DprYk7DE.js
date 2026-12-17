import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,Vt as n,Wa as r,Wi as i,_r as a,ei as o,et as s,fi as c}from"./index-CxmXYwmG.js";var l=e();function u(){return(0,l.jsx)(o,{kind:`component`,route:`/components/collapsible`,description:`Прячет детали до запроса: триггер раскрывает и сворачивает панель. Бери его для дополнительных параметров и технических сведений.`,usage:(0,l.jsx)(r,{use:[`Одна панель деталей, которую раскрывают по запросу: дополнительные параметры, технические сведения.`],avoid:[{text:`Несколько панелей, из которых открыта одна.`,instead:{href:`/components/disclosure-button-group`,label:`DisclosureButtonGroup`}},{text:`Ветки иерархии.`,instead:{href:`/components/tree-view`,label:`TreeView`}}]}),example:(0,l.jsx)(t,{code:`<Collapsible>
  <CollapsibleTrigger className="group">
    <ForwardIcon className="size-4 group-data-[panel-open]:rotate-90" />
    Детали инцидента
  </CollapsibleTrigger>
  <CollapsibleContent>
    <Body>Таймаут шлюза API в us-east-1, длительность 14 минут.</Body>
  </CollapsibleContent>
</Collapsible>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::div;

let section = DsCollapsible::new("incident-details", "Детали инцидента")
    .summary("14 мин")
    .open(is_open)
    .on_toggle(|next, _window, _cx| {
        let _ = next;
    })
    .child(div().child("Таймаут шлюза API в us-east-1, длительность 14 минут."));`,children:(0,l.jsx)(n,{})}),imports:(0,l.jsx)(a,{code:`import { Body, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@chucky23/design-system/react"
import { ForwardIcon } from "@chucky23/design-system/icons"`}),api:(0,l.jsx)(s,{items:[{name:`Collapsible`,props:[{name:`open`,type:`boolean`,description:`Раскрытие в управляемом режиме.`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Начальное состояние в неуправляемом режиме.`},{name:`onOpenChange`,type:`(open: boolean, eventDetails) => void`,description:`Вызывается при раскрытии и сворачивании.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Игнорирует действия пользователя.`}]},{name:`CollapsibleTrigger`,props:[{name:`render`,type:`ReactElement`,description:`Заменяет элемент триггера, например кнопкой. Триггер тогда не растягивается на строку.`}]},{name:`CollapsibleContent`,props:[{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Оставляет свёрнутую панель в дереве.`}]}]}),related:(0,l.jsx)(c,{links:[{href:`/components/disclosure-button-group`,label:`DisclosureButtonGroup`,description:`Ряд кнопок с одной открытой панелью.`},{href:`/components/tree-view`,label:`TreeView`,description:`Иерархия с раскрытием узлов.`}]}),children:(0,l.jsx)(i,{id:`nested`,label:`Вложенные блоки`,description:`Когда детали сами делятся на части: блок вкладывается в блок. Отступа у CollapsibleContent нет, уровень читается по значку и порядку.`,children:(0,l.jsx)(t,{code:`<Collapsible defaultOpen>
  <CollapsibleTrigger>Рабочие сервисы</CollapsibleTrigger>
  <CollapsibleContent>
    <Collapsible>
      <CollapsibleTrigger>api-gateway</CollapsibleTrigger>
      <CollapsibleContent>Исправен, p99 45 мс.</CollapsibleContent>
    </Collapsible>
    <Collapsible>
      <CollapsibleTrigger>auth-service</CollapsibleTrigger>
      <CollapsibleContent>Деградация, p99 340 мс.</CollapsibleContent>
    </Collapsible>
  </CollapsibleContent>
</Collapsible>`,children:(0,l.jsx)(n,{nested:!0})})})})}export{u as default};