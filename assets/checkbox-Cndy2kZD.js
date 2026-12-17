import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Nt as r}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{bw as i}from"./chunk-CXMEKEBD-CYCBH3h7.js";import{S as a}from"./chunk-KLJT7HNN-79x0l2wl.js";import{Et as o,Fn as s,Wa as c,Wi as l,_r as u,ei as d,et as f,fi as p}from"./index-zicqrgCX.js";var m=e(t(),1),h=n();function g(){let[e,t]=(0,m.useState)(`indeterminate`),[n,g]=(0,m.useState)([!0,!1,!1]),_=n.filter(Boolean).length,v=_>0&&_<n.length;return(0,h.jsxs)(d,{kind:`component`,route:`/components/checkbox`,description:`Флажок для выбора с подтверждением: значение применяется кнопкой «Сохранить», а не сразу. Мгновенную настройку делает Switch.`,usage:(0,h.jsx)(c,{use:[`Согласие или признак, который применяется кнопкой «Сохранить».`,`Несколько независимых вариантов из списка.`,`Выбор строк таблицы, в том числе частичный: indeterminate.`],avoid:[{text:`Настройка, которая применяется сразу.`,instead:{href:`/components/switch`,label:`Switch`}},{text:`Один вариант из нескольких.`,instead:{href:`/components/radio-group`,label:`RadioGroup`}}]}),example:(0,h.jsxs)(s,{layout:`stack`,code:`<Checkbox defaultChecked>Закрыть автоматически через 30 минут</Checkbox>
<Checkbox description="Задача закрывается сама без ответа">Автозакрытие</Checkbox>
<Checkbox indeterminate>Все сервисы</Checkbox>
<Checkbox disabled>Недоступный вариант</Checkbox>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let auto_close = DsCheckbox::new("auto-close")
    .checked(true)
    .label("Закрыть автоматически через 30 минут")
    .description("Задача закрывается сама без ответа");
let all_services = DsCheckbox::new("all-services")
    .state(DsCheckboxState::Indeterminate)
    .label("Все сервисы")
    .on_change(|next_state, _window, _cx| {
        let _ = next_state;
    });
let disabled = DsCheckbox::new("disabled-option")
    .disabled(true)
    .label("Недоступный вариант");`,children:[(0,h.jsx)(i,{defaultChecked:!0,children:`Закрыть автоматически через 30 минут`}),(0,h.jsx)(i,{description:`Задача закрывается сама без ответа`,children:`Автозакрытие`}),(0,h.jsx)(i,{indeterminate:e===`indeterminate`,checked:e===`checked`,onCheckedChange:e=>t(e?`checked`:`unchecked`),children:`Все сервисы`}),(0,h.jsx)(i,{disabled:!0,children:`Недоступный вариант`})]}),imports:(0,h.jsx)(u,{code:`import { Checkbox, Label } from "@chucky23/design-system/react"
import { FieldRecipe } from "@chucky23/design-system/recipes"`}),api:(0,h.jsx)(f,{items:[{name:`Checkbox`,props:[{name:`children`,type:`ReactNode`,description:`Подпись. Без неё подпись даёт внешний Label с htmlFor.`},{name:`description`,type:`ReactNode`,description:`Пояснение под подписью, связано через aria-describedby. Нужна подпись children.`},{name:`checked`,type:`boolean`,description:`Управляемое состояние, вместе с onCheckedChange.`},{name:`defaultChecked`,type:`boolean`,description:`Начальное состояние без управления.`},{name:`onCheckedChange`,type:`(checked: boolean) => void`,description:`Вызывается при смене состояния.`},{name:`indeterminate`,type:`boolean`,defaultValue:`false`,description:`Смешанное состояние: выбрана часть вариантов.`},{name:`disabled`,type:`boolean`,description:`Отключает флажок, по умолчанию наследуется от формы.`}]}]}),related:(0,h.jsx)(p,{links:[{href:`/components/switch`,label:`Switch`,description:`Настройка с немедленным действием.`},{href:`/components/radio-group`,label:`RadioGroup`,description:`Один вариант из нескольких.`},{href:`/components/label`,label:`Label`,description:`Внешняя подпись флажка.`},{href:`/components/field-help`,label:`FieldHelp`,description:`Справка рядом с подписью.`}]}),children:[(0,h.jsx)(l,{id:`external-label`,label:`Внешняя подпись`,description:`Когда подпись стоит отдельно от флажка, например в другой колонке. Щелчок по Label переключает значение.`,children:(0,h.jsxs)(s,{code:`<Checkbox id="notify" />
<Label htmlFor="notify">Уведомить дежурную команду</Label>`,children:[(0,h.jsx)(i,{id:`checkbox-notify`}),(0,h.jsx)(r,{htmlFor:`checkbox-notify`,children:`Уведомить дежурную команду`})]})}),(0,h.jsx)(l,{id:`states`,label:`Состояния`,description:`Когда флажок нельзя менять или без него форму не отправить: ошибку под флажком выводит FieldRecipe.`,children:(0,h.jsxs)(s,{layout:`stack`,code:`<Checkbox disabled defaultChecked>Отключённый и выбранный</Checkbox>
<FieldRecipe label="Условия" error="Нужно согласие">
  <Checkbox id="terms">Принимаю условия</Checkbox>
</FieldRecipe>`,children:[(0,h.jsx)(i,{disabled:!0,defaultChecked:!0,children:`Отключённый и выбранный`}),(0,h.jsx)(a,{label:`Условия`,error:`Нужно согласие`,children:(0,h.jsx)(i,{id:`checkbox-terms`,children:`Принимаю условия`})})]})}),(0,h.jsx)(l,{id:`mixed`,label:`Выбрать все`,description:`Когда список можно отметить целиком. Родитель смешанный, пока отмечена часть вариантов.`,children:(0,h.jsxs)(s,{layout:`stack`,code:`import { useState } from "react"

function ServicePicker() {
  const [items, setItems] = useState([true, false, false])
  const selected = items.filter(Boolean).length
  return (
    <>
      <Checkbox indeterminate={selected > 0 && selected < items.length} checked={selected === items.length}
        onCheckedChange={(next) => setItems(items.map(() => next))}>Все сервисы</Checkbox>
      {items.map((value, index) => (
        <Checkbox key={index} checked={value}
          onCheckedChange={(next) => setItems(items.map((v, i) => (i === index ? next : v)))}>
          Сервис {index + 1}
        </Checkbox>
      ))}
    </>
  )
}`,children:[(0,h.jsx)(i,{indeterminate:v,checked:_===n.length,onCheckedChange:e=>{g(n.map(()=>e))},children:`Все сервисы`}),n.map((e,t)=>(0,h.jsxs)(i,{checked:e,onCheckedChange:e=>g(n.map((n,r)=>r===t?e:n)),children:[`Сервис `,t+1]},t))]})}),(0,h.jsx)(l,{id:`group`,label:`Группа флажков и карточки (CheckboxGroup, CheckboxCard)`,description:`CheckboxGroup агрегирует состояние родительского флажка (checked / indeterminate / unchecked) и переключает все доступные дочерние варианты. CheckboxCard делает кликабельной всю карточку с описанием и выделением --selected + --border-strong.`,children:(0,h.jsx)(s,{layout:`block`,code:`import { CheckboxCard, CheckboxGroup } from "@chucky23/design-system/react"

<>
  <CheckboxGroup
    selectAllLabel="Все права"
    defaultValue={["read"]}
    options={[
      { value: "read", label: "Чтение" },
      { value: "write", label: "Запись" },
    ]}
  />
  <CheckboxCard label="Автозапуск" description="Запускать проверки при сохранении" defaultChecked />
</>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsCheckboxCard, DsCheckboxGroup, DsCheckboxGroupItem};

let group = DsCheckboxGroup::new("rights")
  .select_all_label("Все права")
  .item(DsCheckboxGroupItem::new("read", "Чтение"))
  .item(DsCheckboxGroupItem::new("write", "Запись"));
let card = DsCheckboxCard::new("autorun", "Автозапуск").checked(true);`,children:(0,h.jsx)(o,{})})})]})}export{g as default};