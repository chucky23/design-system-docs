import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{ci as t}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{_h as n}from"./chunk-7G5QIKRF-C6bEEIH8.js";import{Fn as r,Rs as i,Wa as a,Wi as o,_r as s,ei as c,et as l,fi as u,nn as d,rn as f}from"./index-CxmXYwmG.js";var p=e();function m(){return(0,p.jsxs)(c,{kind:`component`,route:`/components/detail-panel`,description:`Панель справа со свойствами задачи или другой записи: заголовок, кнопка удаления и секции. Бери её на экране, который не собран из типа экрана.`,usage:(0,p.jsx)(a,{use:[`Свойства сущности справа на экране, который не собран из типа экрана.`],avoid:[{text:`Инспектор реестра или документа: его рисует тип экрана.`,instead:{href:`/screens/registry`,label:`Реестр`}},{text:`Форма вне коллекции.`,instead:{href:`/components/sheet`,label:`Sheet`}}]}),example:(0,p.jsx)(r,{fragment:!0,layout:`block`,code:`import { useState } from "react"

function TaskPanel() {
  const [open, setOpen] = useState(false)
  return (
    <DetailPanel open={open} onOpenChange={setOpen} title="Задача TASK-128" onDelete={requestDelete}>
      <DetailPanelSection title="Свойства">
        <DetailPanelProperties>
          <PropertyField label="Статус"><StatusTag status="progress" label="В работе" /></PropertyField>
          <PropertyField label="Приоритет">P1</PropertyField>
          <PropertyField label="Исполнитель">anikin</PropertyField>
        </DetailPanelProperties>
      </DetailPanelSection>
      <DetailPanelSection title="Описание">
        <p>Перенести проверку токена в шлюз API и убрать повторный запрос из клиента.</p>
      </DetailPanelSection>
    </DetailPanel>
  )
}`,children:(0,p.jsx)(f,{})}),imports:(0,p.jsx)(s,{code:`import {
  DetailPanel,
  DetailPanelProperties,
  DetailPanelSection,
} from "@chucky23/design-system/extended/detail-panel"
import { Button, PropertyField, StatusTag } from "@chucky23/design-system/react"`}),api:(0,p.jsx)(l,{items:[{name:`DetailPanel`,props:[{name:`presentation`,type:`"sheet" | "inline"`,defaultValue:`"sheet"`,description:`Во встроенном режиме шапка остаётся на месте при прокрутке тела.`},{name:`className`,type:`string`,description:`Классы встроенной панели. Ими можно задать высоту и ширину области.`},{name:`actions`,type:`ReactNode`,description:`Действия в шапке встроенной панели.`},{name:`open`,type:`boolean`,description:`Обязателен для sheet. Управляет открытием панели.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Обязателен для sheet. Вызывается при открытии и закрытии панели.`},{name:`title`,type:`string`,required:!0,description:`Заголовок панели, он же имя для скринридера.`},{name:`onDelete`,type:`() => void`,description:`Кнопка удаления в шапке. Без неё кнопки нет. Подтверждение запрашивает приложение.`},{name:`children`,type:`ReactNode`,required:!0,description:`Секции панели.`}]},{name:`DetailPanelSection`,props:[{name:`title`,type:`string`,required:!0,description:`Подпись секции над разделителем.`},{name:`headingLevel`,type:`2 | 3 | 4 | 5 | 6`,defaultValue:`3 в DetailPanel, иначе 4`,description:`Уровень заголовка: на один ниже заголовка панели или инспектора.`}]},{name:`DetailPanelProperties`,props:[{name:`className`,type:`string`,description:`Строки PropertyField с разделителями между ними.`}]},{name:`PropertyField`,props:[{name:`label`,type:`string`,required:!0,description:`Подпись свойства.`},{name:`hint`,type:`ReactNode`,description:`Пояснение под значением. Связывается с полем через aria-describedby.`}]}]}),related:(0,p.jsx)(u,{links:[{href:`/screens/registry`,label:`Реестр`,description:`Выбранную запись показывает инспектор экрана.`},{href:`/screens/board`,label:`Доска`,description:`Инспектор карточки рядом с колонками.`},{href:`/components/sheet`,label:`Sheet`,description:`Панель общего назначения.`},{href:`/components/comment`,label:`Comment`,description:`Ветка комментариев в секции панели.`}]}),children:[(0,p.jsx)(o,{id:`inline`,label:`Постоянная панель`,description:`У каждой области собственные заголовок и прокрутка. Включите показ всех символов и прокрутите список.`,children:(0,p.jsx)(r,{code:`<DetailPanel presentation="inline" title="Структура" className="h-40 w-80">
  <ul><li>fn render</li><li>struct Theme</li></ul>
</DetailPanel>`,children:(0,p.jsx)(f,{inline:!0})})}),(0,p.jsx)(o,{id:`open`,label:`Открытие по кнопке`,description:`Когда детали открывают из кнопки на отдельной странице. На экранах коллекций роль панели играет инспектор типа экрана.`,children:(0,p.jsx)(r,{code:`import { useState } from "react"

function TaskDetails() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Открыть детали</Button>
      <DetailPanel open={open} onOpenChange={setOpen} title="Задача TASK-128" onDelete={() => setOpen(false)}>
        <DetailPanelSection title="Свойства">
          <DetailPanelProperties>
            <PropertyField label="Статус"><StatusTag status="progress" label="В работе" /></PropertyField>
          </DetailPanelProperties>
        </DetailPanelSection>
      </DetailPanel>
    </>
  )
}`,children:(0,p.jsx)(d,{})})}),(0,p.jsx)(o,{id:`properties`,label:`Свойства`,description:`Когда у записи много свойств: PropertyField ставит подпись и значение в строку. Значением может быть текст, статус или кнопка.`,children:(0,p.jsxs)(r,{layout:`stack`,code:`<PropertyField label="Статус"><StatusTag status="progress" label="В работе" /></PropertyField>
<PropertyField label="Срок" hint="Виден исполнителю">12.11.2026</PropertyField>
<PropertyField label="Действие"><Button size="xs" tone="neutral" variant="outline">Назначить</Button></PropertyField>`,children:[(0,p.jsx)(n,{label:`Статус`,children:(0,p.jsx)(i,{status:`progress`,label:`В работе`})}),(0,p.jsx)(n,{label:`Срок`,hint:`Виден исполнителю`,children:`12.11.2026`}),(0,p.jsx)(n,{label:`Действие`,children:(0,p.jsx)(t,{size:`xs`,tone:`neutral`,variant:`outline`,children:`Назначить`})})]})})]})}export{m as default};