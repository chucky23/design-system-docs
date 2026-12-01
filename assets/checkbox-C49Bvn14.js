import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Nt as r}from"./chunk-PZGEDZXQ-BBVudHcp.js";import{Nt as i,UC as a}from"./chunk-BOBVFZBE-BmSrWAhl.js";import{$ as o,Fa as s,Fi as c,Kr as l,On as u,Tt as d,lr as f,ri as p}from"./index-anwOiMyD.js";var m=e(t(),1),h=n();function g(){let[e,t]=(0,m.useState)([!0,!1,!1]),n=e.filter(Boolean).length,g=n>0&&n<e.length;return(0,h.jsxs)(l,{kind:`component`,route:`/components/checkbox`,description:`Флажок для выбора с подтверждением: значение применяется кнопкой «Сохранить», а не сразу. Мгновенную настройку делает Switch.`,usage:(0,h.jsx)(s,{use:[`Согласие или признак, который применяется кнопкой «Сохранить».`,`Несколько независимых вариантов из списка.`,`Выбор строк таблицы, в том числе частичный: indeterminate.`],avoid:[{text:`Настройка, которая применяется сразу.`,instead:{href:`/components/switch`,label:`Switch`}},{text:`Один вариант из нескольких.`,instead:{href:`/components/radio-group`,label:`RadioGroup`}}]}),example:(0,h.jsxs)(u,{layout:`stack`,code:`<Checkbox defaultChecked>Закрыть автоматически через 30 минут</Checkbox>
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
    .label("Недоступный вариант");`,children:[(0,h.jsx)(a,{defaultChecked:!0,children:`Закрыть автоматически через 30 минут`}),(0,h.jsx)(a,{description:`Задача закрывается сама без ответа`,children:`Автозакрытие`}),(0,h.jsx)(a,{indeterminate:!0,children:`Все сервисы`}),(0,h.jsx)(a,{disabled:!0,children:`Недоступный вариант`})]}),imports:(0,h.jsx)(f,{from:`@chucky23/design-system/react`,names:[`Checkbox`,`Label`,`Body`]}),api:(0,h.jsx)(o,{items:[{name:`Checkbox`,props:[{name:`children`,type:`ReactNode`,description:`Подпись. Без неё подпись даёт внешний Label с htmlFor.`},{name:`description`,type:`ReactNode`,description:`Пояснение под подписью, связано через aria-describedby. Нужна подпись children.`},{name:`checked`,type:`boolean`,description:`Управляемое состояние, вместе с onCheckedChange.`},{name:`defaultChecked`,type:`boolean`,description:`Начальное состояние без управления.`},{name:`onCheckedChange`,type:`(checked: boolean) => void`,description:`Вызывается при смене состояния.`},{name:`indeterminate`,type:`boolean`,defaultValue:`false`,description:`Смешанное состояние: выбрана часть вариантов.`},{name:`disabled`,type:`boolean`,description:`Отключает флажок, по умолчанию наследуется от формы.`}]}]}),related:(0,h.jsx)(p,{links:[{href:`/components/switch`,label:`Switch`,description:`Настройка с немедленным действием.`},{href:`/components/radio-group`,label:`RadioGroup`,description:`Один вариант из нескольких.`},{href:`/components/label`,label:`Label`,description:`Внешняя подпись флажка.`},{href:`/components/field-help`,label:`FieldHelp`,description:`Справка рядом с подписью.`}]}),children:[(0,h.jsx)(c,{id:`external-label`,label:`Внешняя подпись`,description:`Когда подпись стоит отдельно от флажка, например в другой колонке. Щелчок по Label переключает значение.`,children:(0,h.jsxs)(u,{code:`<Checkbox id="notify" />
<Label htmlFor="notify">Уведомить дежурную команду</Label>`,children:[(0,h.jsx)(a,{id:`checkbox-notify`}),(0,h.jsx)(r,{htmlFor:`checkbox-notify`,children:`Уведомить дежурную команду`})]})}),(0,h.jsx)(c,{id:`states`,label:`Состояния`,description:`Когда флажок нельзя менять или без него форму не отправить: ошибку называет текст под флажком.`,children:(0,h.jsxs)(u,{layout:`stack`,code:`<Checkbox disabled defaultChecked>Отключённый и выбранный</Checkbox>
<Checkbox id="terms" aria-invalid="true" aria-describedby="terms-error">Принимаю условия</Checkbox>
<Body id="terms-error" tone="err">Нужно согласие</Body>`,children:[(0,h.jsx)(a,{disabled:!0,defaultChecked:!0,children:`Отключённый и выбранный`}),(0,h.jsx)(a,{id:`checkbox-terms`,"aria-invalid":`true`,"aria-describedby":`checkbox-terms-error`,children:`Принимаю условия`}),(0,h.jsx)(i,{id:`checkbox-terms-error`,tone:`err`,children:`Нужно согласие`})]})}),(0,h.jsx)(c,{id:`mixed`,label:`Выбрать все`,description:`Когда список можно отметить целиком. Родитель смешанный, пока отмечена часть вариантов.`,children:(0,h.jsxs)(u,{layout:`stack`,code:`import { useState } from "react"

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
}`,children:[(0,h.jsx)(a,{indeterminate:g,checked:n===e.length,onCheckedChange:n=>{t(e.map(()=>n))},children:`Все сервисы`}),e.map((n,r)=>(0,h.jsxs)(a,{checked:n,onCheckedChange:n=>t(e.map((e,t)=>t===r?n:e)),children:[`Сервис `,r+1]},r))]})}),(0,h.jsx)(c,{id:`group`,label:`Группа флажков и карточки (CheckboxGroup, CheckboxCard)`,description:`CheckboxGroup агрегирует состояние родительского флажка (checked / indeterminate / unchecked) и переключает все доступные дочерние варианты. CheckboxCard делает кликабельной всю карточку с описанием и выделением --selected + --border-strong.`,children:(0,h.jsx)(u,{layout:`block`,code:`import { CheckboxCard, CheckboxGroup } from "@chucky23/design-system/react"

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
let card = DsCheckboxCard::new("autorun", "Автозапуск").checked(true);`,children:(0,h.jsx)(d,{})})})]})}export{g as default};