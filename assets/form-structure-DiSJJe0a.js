import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{or as r,ti as i}from"./chunk-PLRC2EL5-CCXdulZN.js";import{As as a,Ec as o,Es as s,JS as c,KS as l,Lo as u,Ms as d,Os as f,Ts as p,ga as m,js as h,nx as g,wl as _,ws as v}from"./chunk-A3QK63JQ-BpvP45fo.js";import{$ as y,An as b,Ra as x,Ri as S,Yr as C,di as w,fr as T,ia as E,ls as D,oi as ee,va as O}from"./index-BAhkJEHU.js";var k=e(t(),1),A=n(),j={unsaved:`Не сохранено`,saving:`Сохранение`,saved:`Сохранено`,error:`Ошибка`,clean:`Без изменений`},M=`<Form onSubmit={() => {}}>
  <FormSection title="Профиль" description="Основные сведения участника.">
    <FormField label="Почта" htmlFor="demo-email" description="Для уведомлений">
      <Input id="demo-email" className={inputWidthVariants({ kind: "key-long" })} />
    </FormField>
  </FormSection>
  <FormActions placement="docked">
    <Button type="submit">Сохранить</Button>
  </FormActions>
</Form>`,N=`<FormSection title="Доступ" description="Настройки уведомлений команды.">
  <FormField label="Канал" htmlFor="section-channel">
    <Input id="section-channel" className={inputWidthVariants({ kind: "slug-medium" })} defaultValue="alerts-prod" />
  </FormField>
</FormSection>`,P=`<FormField htmlFor="demo-code">
  <FormLabel required>Код</FormLabel>
  <Input id="demo-code" className={inputWidthVariants({ kind: "number-4digit" })} placeholder="1234" />
  <FormDescription>Четыре цифры из письма</FormDescription>
</FormField>
<HelperText>Код действителен пять минут</HelperText>
<FormError>Неверный формат</FormError>
<ValidationMessage tone="success">Проверка пройдена</ValidationMessage>`,F=`<FormField htmlFor="label-demo-key">
  <FormLabel htmlFor="label-demo-key" required>Ключ проекта</FormLabel>
  <Input id="label-demo-key" className={inputWidthVariants({ kind: "slug-short" })} defaultValue="TM" />
</FormField>`,I=`<FormField htmlFor="desc-demo-slug">
  <FormLabel htmlFor="desc-demo-slug">Идентификатор</FormLabel>
  <Input id="desc-demo-slug" className={inputWidthVariants({ kind: "slug-medium" })} defaultValue="release-2026" />
  <FormDescription>Латиница, цифры и дефис</FormDescription>
</FormField>`,L=`<FormError>Неверный код подтверждения</FormError>
<ValidationMessage tone="warning">Срок действия истекает</ValidationMessage>
<ValidationMessage tone="success">Код подтверждён</ValidationMessage>`,R=`<FieldArray
  items={[{ id: "a", value: "alpha@anikin.lab" }]}
  getKey={(row) => row.id}
  renderItem={(row) => <Input defaultValue={row.value} aria-label="Адрес" />}
  onAdd={() => {}}
  onRemove={() => {}}
  onMove={() => {}}
/>`,z=`<InlineForm onSubmit={() => {}}>
  <FormField label="Тег" htmlFor="inline-demo-tag">
    <Input id="inline-demo-tag" className={inputWidthVariants({ kind: "slug-short" })} />
  </FormField>
  <Button type="submit">Добавить</Button>
</InlineForm>`,B=`<FormActions placement="floating">
  <Button type="button" size="sm" variant="outline">Сбросить</Button>
  <Button type="button" size="sm">Применить</Button>
</FormActions>`,V=`<DirtyIndicator status="unsaved" />
<DirtyIndicator status="saving" />
<DirtyIndicator status="saved" />
<DirtyIndicator status="error" />`,H=`use anikin_lab_gpui::prelude::{
    DsActionBarPlacement, DsButton, DsDirtyIndicator, DsDirtyState,
    DsFieldArray, DsForm, DsFormActions, DsFormField, DsFormSection, DsInlineForm,
};
use gpui::{div, ParentElement};

let form = DsForm::new("profile")
    .on_submit(|_, _| {})
    .child(
        DsFormSection::new("Профиль")
            .child(DsFormField::new("code", "Код").description("Четыре цифры").child(div())),
    )
    .child(DsDirtyIndicator::new("dirty").state(DsDirtyState::Unsaved))
    .child(
        DsFormActions::new()
            .placement(DsActionBarPlacement::Docked)
            .child(DsButton::new("save").label("Сохранить")),
    );
let _inline = DsInlineForm::new().child(div());
let _arr = DsFieldArray::new("rows").row("r1", div());`;function U(){let e=(0,k.useRef)(3),[t,n]=(0,k.useState)(0),[U,W]=(0,k.useState)(``),[G,K]=(0,k.useState)(!1),[q,J]=(0,k.useState)(!0),[Y,X]=(0,k.useState)([{id:`r1`,value:`team@anikin.lab`,error:`Проверьте домен`},{id:`r2`,value:`ops@anikin.lab`}]),[Z,Q]=(0,k.useState)(`unsaved`),[te,ne]=(0,k.useState)(0),[re,$]=(0,k.useState)(`Изменения ожидают подтверждения`);return(0,A.jsxs)(C,{kind:`component`,route:`/components/form-structure`,description:`Структурные компоненты форм: Form с отправкой по Cmd/Ctrl+Enter, FormSection, FormField, FormLabel, FormDescription, HelperText, FormError, ValidationMessage, FieldArray, DirtyIndicator, InlineForm и FormActions.`,usage:(0,A.jsx)(x,{use:[`Form и FormSection — единый вертикальный ритм, сводка ошибок и отправка по Cmd/Ctrl+Enter из любого поля.`,`FormField, FormLabel, FormDescription, HelperText, FormError и ValidationMessage — автоматическая связь aria-describedby и aria-invalid.`,`FieldArray — добавление, удаление и перестановка строк с сохранением ключей и ошибок.`,`DirtyIndicator, InlineForm и FormActions — индикатор несохранённых изменений, строчный ряд и панель команд формы.`],avoid:[{text:`Многошаговый процесс настройки с блокировкой следующего шага.`,instead:{label:`WizardForm`,href:`/components/wizard-form`}},{text:`Полноэкранная страница настроек приложения.`,instead:{label:`SettingsWorkspace`,href:`/screens/settings`}}]}),example:(0,A.jsx)(b,{layout:`block`,code:`<DirtyIndicator status="unsaved" />
<FormField label="Название проекта" htmlFor="hero-form-project">
  <Input id="hero-form-project" defaultValue="Anikin Lab" />
</FormField>`,children:(0,A.jsxs)(E,{gap:`sm`,children:[(0,A.jsx)(m,{status:`unsaved`}),(0,A.jsx)(a,{label:`Название проекта`,htmlFor:`hero-form-project`,children:(0,A.jsx)(r,{id:`hero-form-project`,defaultValue:`Anikin Lab`})})]})}),imports:(0,A.jsx)(T,{code:`import {
  Button,
  DirtyIndicator,
  FieldArray,
  Form,
  FormActions,
  FormDescription,
  FormError,
  FormField,
  FormLabel,
  FormSection,
  HelperText,
  InlineForm,
  Input,
  ValidationMessage,
  isFormDirty,
  moveFieldArrayItem,
} from "@chucky23/design-system/react"
import { inputWidthVariants } from "@chucky23/design-system/variants/input-width"`}),api:(0,A.jsx)(y,{items:[{name:`Form / FormSection / FormField`,props:[{name:`onSubmit`,type:`(event) => void`,description:`Вызывается при отправке формы и по Cmd/Ctrl+Enter из любого поля.`},{name:`errors`,type:`readonly FormErrorSummaryItem[]`,description:`Ошибки для сводки FormErrorSummary с переходом фокуса к полю.`},{name:`description / helperText`,type:`ReactNode`,description:`Пояснение под полем; при удалении полностью убирается из DOM и раскладки.`},{name:`error`,type:`ReactNode`,description:`Ошибка поля: ставит aria-invalid и связывает aria-describedby.`}]},{name:`FieldArray`,props:[{name:`items`,type:`readonly T[]`,required:!0,description:`Элементы динамического массива строк.`},{name:`getKey`,type:`(item: T, index: number) => string | number`,required:!0,description:`Стабильный ключ строки при перестановках и удалениях.`},{name:`onAdd`,type:`() => void`,description:`Добавляет новую строку массива.`},{name:`onRemove`,type:`(index: number) => void`,description:`Удаляет строку по индексу.`},{name:`onMove`,type:`(from: number, to: number) => void`,description:`Переставляет строку с сохранением значений и ошибок.`}]},{name:`DirtyIndicator / InlineForm / FormActions`,props:[{name:`status`,type:`"clean" | "unsaved" | "saving" | "saved" | "error"`,description:`Состояние сохранения; в состоянии clean индикатор не рендерится.`},{name:`placement`,type:`"docked" | "floating"`,defaultValue:`"docked"`,description:`Режим размещения панели FormActions без box-shadow.`}]}]}),related:(0,A.jsx)(ee,{links:[{href:`/components/wizard-form`,label:`WizardForm`,description:`Пошаговые формы WizardForm и MultiStepForm.`},{href:`/components/action-bars`,label:`ActionBar`,description:`Базовая панель действий для FormActions.`}]}),children:[(0,A.jsx)(S,{id:`form`,label:`Контейнер Form и секции FormSection`,description:`Form перехватывает Cmd+Enter и Ctrl+Enter из любого вложенного контрола и передаёт ошибки в FormErrorSummary.`,children:(0,A.jsx)(b,{code:M,gpuiCode:H,layout:`block`,children:(0,A.jsxs)(E,{gap:`sm`,children:[(0,A.jsxs)(v,{errors:G?[{fieldId:`struct-email`,message:`Укажите почту`}]:[],onSubmit:()=>{n(e=>e+1),K(U.trim().length===0)},children:[(0,A.jsx)(d,{title:`Профиль`,description:`Основные сведения участника команды. Нажмите Cmd/Ctrl+Enter в поле для отправки.`,children:(0,A.jsx)(a,{label:`Почта`,htmlFor:`struct-email`,required:!0,description:`Для уведомлений о сборках`,error:G?`Укажите почту`:void 0,children:(0,A.jsx)(r,{id:`struct-email`,className:D({kind:`key-long`}),value:U,onChange:e=>{W(e.target.value),e.target.value.trim().length>0&&K(!1)},placeholder:`name@anikin.lab`})})}),(0,A.jsxs)(p,{placement:`docked`,children:[(0,A.jsx)(i,{type:`button`,size:`sm`,variant:`outline`,onClick:()=>K(e=>!e),children:`Показать ошибку`}),(0,A.jsx)(i,{type:`submit`,size:`sm`,children:`Сохранить`})]})]}),(0,A.jsxs)(O,{tone:`muted`,"data-testid":`form-submit-status`,children:[`Отправок формы: `,t]})]})})}),(0,A.jsx)(S,{id:`form-section`,label:`Группировка полей (FormSection)`,description:`Объединяет связанные поля в семантический fieldset с общим заголовком, пояснением и единым вертикальным шагом.`,children:(0,A.jsx)(b,{code:N,layout:`block`,children:(0,A.jsx)(d,{title:`Доступ`,description:`Настройки уведомлений команды.`,children:(0,A.jsx)(a,{label:`Канал`,htmlFor:`section-channel`,children:(0,A.jsx)(r,{id:`section-channel`,className:D({kind:`slug-medium`}),defaultValue:`alerts-prod`})})})})}),(0,A.jsx)(S,{id:`form-field`,label:`Поле, подпись, пояснение и ошибки`,description:`Клик по FormLabel переводит фокус на контрол; удаление текста FormDescription или HelperText убирает элемент из дерева доступности и раскладки.`,children:(0,A.jsx)(b,{code:P,layout:`block`,children:(0,A.jsxs)(E,{gap:`sm`,children:[(0,A.jsx)(w,{gap:`sm`,align:`center`,children:(0,A.jsx)(i,{type:`button`,size:`sm`,variant:`outline`,"data-testid":`toggle-description`,onClick:()=>J(e=>!e),children:q?`Скрыть пояснение`:`Показать пояснение`})}),(0,A.jsxs)(a,{htmlFor:`struct-code`,children:[(0,A.jsx)(h,{htmlFor:`struct-code`,required:!0,children:`Код`}),(0,A.jsx)(r,{id:`struct-code`,className:D({kind:`number-4digit`}),placeholder:`1234`}),(0,A.jsx)(s,{children:q?`Четыре цифры из письма`:void 0})]}),(0,A.jsx)(o,{children:q?`Код действителен пять минут`:void 0}),(0,A.jsxs)(w,{gap:`md`,align:`center`,wrap:!0,children:[(0,A.jsx)(f,{children:`Неверный код подтверждения`}),(0,A.jsx)(g,{tone:`warning`,children:`Срок действия истекает`}),(0,A.jsx)(g,{tone:`success`,children:`Код подтверждён`})]})]})})}),(0,A.jsx)(S,{id:`form-label`,label:`Подпись поля (FormLabel)`,description:`Связывается с контролом через htmlFor или контекст FormField, фокусирует поле при активации и показывает метку обязательности required.`,children:(0,A.jsx)(b,{code:F,layout:`block`,children:(0,A.jsxs)(a,{htmlFor:`label-demo-key`,children:[(0,A.jsx)(h,{htmlFor:`label-demo-key`,required:!0,children:`Ключ проекта`}),(0,A.jsx)(r,{id:`label-demo-key`,className:D({kind:`slug-short`}),defaultValue:`TM`})]})})}),(0,A.jsx)(S,{id:`form-description`,label:`Пояснение (FormDescription и HelperText)`,description:`Связываются с контролом через aria-describedby и полностью удаляются из DOM при пустом тексте, не оставляя лишнего отступа.`,children:(0,A.jsx)(b,{code:I,layout:`block`,children:(0,A.jsxs)(a,{htmlFor:`desc-demo-slug`,children:[(0,A.jsx)(h,{htmlFor:`desc-demo-slug`,children:`Идентификатор`}),(0,A.jsx)(r,{id:`desc-demo-slug`,className:D({kind:`slug-medium`}),defaultValue:`release-2026`}),(0,A.jsx)(s,{children:`Латиница, цифры и дефис`})]})})}),(0,A.jsx)(S,{id:`form-error`,label:`Ошибки валидации (FormError и ValidationMessage)`,description:`Выводят сигнальные сообщения и работают в связке с FormErrorSummary для фокусировки неверного поля.`,children:(0,A.jsx)(b,{code:L,layout:`block`,children:(0,A.jsxs)(E,{gap:`xs`,children:[(0,A.jsx)(f,{children:`Неверный код подтверждения`}),(0,A.jsx)(g,{tone:`warning`,children:`Срок действия истекает`}),(0,A.jsx)(g,{tone:`success`,children:`Код подтверждён`})]})})}),(0,A.jsx)(S,{id:`field-array`,label:`Динамический список полей (FieldArray)`,description:`Добавление, удаление и перестановка строк сохраняют значения, стабильные ключи и ошибки валидации.`,children:(0,A.jsx)(b,{code:R,layout:`block`,children:(0,A.jsx)(u,{items:Y,getKey:e=>e.id,onAdd:()=>{let t=e.current;e.current+=1,X(e=>[...e,{id:`r${t}`,value:`user${t}@anikin.lab`}])},onRemove:e=>X(t=>t.filter((t,n)=>n!==e)),onMove:(e,t)=>X(n=>c(n,e,t)),renderItem:(e,t)=>(0,A.jsx)(a,{label:`Адрес ${e.id}`,htmlFor:`arr-${e.id}`,error:e.error,children:(0,A.jsx)(r,{id:`arr-${e.id}`,value:e.value,onChange:e=>{let n=e.target.value;X(e=>e.map((e,r)=>r===t?{...e,value:n}:e))}})})})})}),(0,A.jsx)(S,{id:`dirty-indicator`,label:`Индикатор изменений (DirtyIndicator)`,description:`Показывает цветную точку и подпись для состояний unsaved, saving, saved и error; в состоянии clean скрывается.`,children:(0,A.jsx)(b,{code:V,layout:`block`,children:(0,A.jsxs)(E,{gap:`sm`,children:[(0,A.jsx)(w,{gap:`xs`,wrap:!0,children:[`unsaved`,`saving`,`saved`,`error`,`clean`].map(e=>(0,A.jsx)(i,{type:`button`,size:`xs`,variant:Z===e?`soft`:`outline`,"data-testid":`dirty-btn-${e}`,onClick:()=>Q(e),children:j[e]},e))}),(0,A.jsx)(m,{status:Z}),(0,A.jsx)(O,{tone:`muted`,children:l(`clean`,Z)?`Состояние отличается от исходного`:`Изменений нет — индикатор скрыт`})]})})}),(0,A.jsx)(S,{id:`inline-form`,label:`Строчная форма (InlineForm)`,description:`Выравнивает поля и кнопки по нижнему краю и переносит элементы при узкой ширине.`,children:(0,A.jsx)(b,{code:z,layout:`block`,children:(0,A.jsxs)(E,{gap:`sm`,children:[(0,A.jsxs)(_,{onSubmit:()=>ne(e=>e+1),children:[(0,A.jsx)(a,{label:`Тег`,htmlFor:`inline-tag`,children:(0,A.jsx)(r,{id:`inline-tag`,className:D({kind:`slug-short`}),placeholder:`release`})}),(0,A.jsx)(i,{type:`submit`,size:`sm`,children:`Добавить`})]}),(0,A.jsxs)(O,{tone:`muted`,"data-testid":`inline-status`,children:[`Добавлений: `,te]})]})})}),(0,A.jsx)(S,{id:`form-actions`,label:`Панель действий формы (FormActions)`,description:`Построена на ActionBar: поддерживает закреплённый (docked) и плавающий (floating) режимы без теней.`,children:(0,A.jsx)(b,{code:B,layout:`block`,children:(0,A.jsxs)(E,{gap:`sm`,children:[(0,A.jsxs)(p,{placement:`floating`,children:[(0,A.jsx)(i,{type:`button`,size:`sm`,variant:`outline`,onClick:()=>$(`Изменения сброшены`),children:`Сбросить`}),(0,A.jsx)(i,{type:`button`,size:`sm`,onClick:()=>$(`Изменения применены`),children:`Применить`})]}),(0,A.jsx)(O,{tone:`muted`,children:re})]})})})]})}export{U as default};