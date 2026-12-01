import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Gn as r,Ir as i}from"./chunk-PZGEDZXQ-CRNDQzG1.js";import{Ns as a,bS as o,lf as s,tS as c}from"./chunk-PFQMYMZI-DLteYh4V.js";import{Dn as l,Gr as u,Pa as d,Pi as f,Q as p,cr as m,ea as h,ma as g,ni as _,si as v}from"./index-Duso4UOL.js";var y=e(t(),1),b=n(),x=`<WizardForm
  steps={[
    { key: "account", title: "Профиль", description: "Укажите название рабочего пространства" },
    { key: "confirm", title: "Подтверждение", description: "Проверьте введённые данные" },
  ]}
  step={0}
  ready={true}
  onStepChange={() => {}}
  onFinish={() => {}}
/>`,S=`<MultiStepForm
  steps={[
    { key: "basics", title: "Основные данные" },
    { key: "review", title: "Проверка" },
  ]}
  defaultStep={0}
  ready={true}
  onFinish={() => {}}
/>`,C=`use anikin_lab_gpui::prelude::{DsMultiStepForm, DsWizardForm, DsWizardStep};
use gpui::div;

let wizard = DsWizardForm::new(
    "setup",
    [
        DsWizardStep::new("profile", "Профиль").description("Имя пространства"),
        DsWizardStep::new("confirm", "Подтверждение"),
    ],
    0,
)
.ready(true)
.content(div())
.on_step(|_next, _, _| {})
.on_finish(|_, _| {});
let _multi = DsMultiStepForm::new(
    "multi",
    [DsWizardStep::new("a", "Шаг 1"), DsWizardStep::new("b", "Шаг 2")],
    0,
);`;function w(){let[e,t]=(0,y.useState)(0),[n,w]=(0,y.useState)(!1),[T,E]=(0,y.useState)(``),[D,O]=(0,y.useState)([]),[k,A]=(0,y.useState)(0),[j,M]=(0,y.useState)(0),[N,P]=(0,y.useState)(0);return(0,b.jsxs)(u,{kind:`component`,route:`/components/wizard-form`,description:`Пошаговые формы WizardForm и MultiStepForm: индикатор шагов с нейтральным выделением, блокировка «Далее» при ready=false, возврат «Назад» и однократный вызов onFinish по кнопке «Готово».`,usage:(0,b.jsx)(d,{use:[`Настройка нового рабочего пространства или многоэтапная форма с проверкой готовности каждого шага.`,`Передавайте ready={false}, пока обязательные поля текущего шага не заполнены.`,`Используйте MultiStepForm или WizardForm в управляемом режиме с onStepChange и onFinish.`],avoid:[{text:`Простая одноэкранная форма из нескольких секций`,instead:{label:`Form`,href:`/components/form-structure`}}]}),example:(0,b.jsx)(l,{code:x,layout:`block`,children:(0,b.jsxs)(h,{gap:`sm`,children:[(0,b.jsxs)(v,{gap:`sm`,align:`center`,wrap:!0,children:[(0,b.jsx)(i,{type:`button`,size:`sm`,variant:`outline`,"data-testid":`wizard-toggle-ready`,onClick:()=>w(e=>!e),children:n?`Установить ready=false`:`Установить ready=true`}),(0,b.jsxs)(g,{tone:`muted`,"data-testid":`wizard-status`,children:[`Шаг: `,e,` · ready: `,String(n),` · Переходы: [`,D.join(`, `),`] · Завершений: `,k]})]}),(0,b.jsx)(c,{steps:[{key:`profile`,title:`Профиль`,description:`Заполните название или переключите флаг ready.`},{key:`confirm`,title:`Подтверждение`,description:`Проверьте данные и нажмите «Готово».`}],step:e,ready:n,onStepChange:e=>{O(t=>[...t,e]),t(e)},onFinish:()=>A(e=>e+1),children:e===0?(0,b.jsx)(a,{label:`Название пространства`,htmlFor:`wiz-name`,children:(0,b.jsx)(r,{id:`wiz-name`,value:T,onChange:e=>{let t=e.target.value;E(t),w(t.trim().length>0)},placeholder:`Anikin Lab`})}):(0,b.jsxs)(g,{tone:`muted`,children:[`Пространство: `,T||`Без названия`,` — готово к созданию.`]})})]})}),imports:(0,b.jsx)(m,{from:`@chucky23/design-system/react`,names:[`WizardForm`,`MultiStepForm`,`canAdvanceWizardStep`,`FormField`,`Input`,`Button`]}),api:(0,b.jsx)(p,{items:[{name:`WizardForm / MultiStepForm`,props:[{name:`steps`,type:`readonly WizardStep[]`,required:!0,description:`Список шагов (минимум два шага).`},{name:`step`,type:`number`,description:`Текущий индекс шага (0-based) в управляемом режиме.`},{name:`ready`,type:`boolean`,defaultValue:`true`,description:`Разрешает переход «Далее» или завершение «Готово».`},{name:`onStepChange`,type:`(nextStep: number) => void`,description:`Вызывается при переходе «Далее» или возврате «Назад».`},{name:`onFinish`,type:`() => void`,description:`Вызывается один раз по кнопке «Готово» на последнем шаге.`}]}]}),related:(0,b.jsx)(_,{links:[{href:`/components/form-structure`,label:`Form`,description:`Секции, поля, FieldArray, DirtyIndicator и FormActions.`}]}),children:[(0,b.jsx)(f,{id:`wizard-form`,label:`Пошаговый мастер (WizardForm)`,description:`Активный шаг выделяется нейтральной поверхностью --selected и рамкой --border-strong без теней.`,children:(0,b.jsxs)(g,{tone:`muted`,children:[`При ready=false кнопка «Далее» отключена и не вызывает onStepChange; при ready=true переход выполняется один раз (canAdvanceWizardStep: `,String(o(e,2,n)),`).`]})}),(0,b.jsx)(f,{id:`multi-step-form`,label:`Многошаговая форма (MultiStepForm)`,description:`Обёртка поверх WizardForm с общим контрактом шагов, возврата и завершения.`,children:(0,b.jsx)(l,{code:S,layout:`block`,children:(0,b.jsxs)(h,{gap:`sm`,children:[(0,b.jsx)(s,{steps:[{key:`basics`,title:`Основные данные`,description:`Параметры проекта`},{key:`review`,title:`Проверка`,description:`Итоговая сводка`}],step:j,ready:!0,onStepChange:M,onFinish:()=>P(e=>e+1),children:(0,b.jsxs)(g,{tone:`muted`,children:[`Содержимое шага `,j+1]})}),(0,b.jsxs)(g,{tone:`muted`,"data-testid":`multistep-status`,children:[`MultiStep шаг: `,j,` · Завершений: `,N]})]})})}),(0,b.jsx)(f,{id:`gpui`,label:`Использование в GPUI`,description:`В нативном крейте доступны DsWizardForm, DsMultiStepForm, DsWizardStep и can_advance_wizard_step.`,children:(0,b.jsx)(l,{code:C,codeLanguage:`rust`,layout:`block`,defaultCodeOpen:!0,children:(0,b.jsx)(g,{tone:`muted`,children:`Кнопки «Назад» и «Далее» / «Готово» работают по тому же контракту готовности ready без теней и с нейтральным выделением активного шага.`})})})]})}export{w as default};