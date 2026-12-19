import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{ci as r,nr as i}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{AS as a,Ff as o,YS as s,ic as c}from"./chunk-C3GUITPO-D03fdxoB.js";import{Ea as l,Fn as u,Ki as d,et as f,fa as p,mi as m,ni as h,qa as g,vr as _,vs as v,yi as y}from"./index-C9Nott8Z.js";var b=e(t(),1),x=n(),S=`<WizardForm
  steps={[
    { key: "account", title: "Профиль", description: "Укажите название рабочего пространства" },
    { key: "confirm", title: "Подтверждение", description: "Проверьте введённые данные" },
  ]}
  step={0}
  ready={true}
  onStepChange={() => {}}
  onFinish={() => {}}
/>`,C=`<MultiStepForm
  steps={[
    { key: "basics", title: "Основные данные" },
    { key: "review", title: "Проверка" },
  ]}
  defaultStep={0}
  ready={true}
  onFinish={() => {}}
/>`,w=`use anikin_lab_gpui::prelude::{DsMultiStepForm, DsWizardForm, DsWizardStep};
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
);`;function T(){let[e,t]=(0,b.useState)(0),[n,T]=(0,b.useState)(!1),[E,D]=(0,b.useState)(``),[O,k]=(0,b.useState)(0),[A,j]=(0,b.useState)(0),[M,N]=(0,b.useState)(0),P=s(e,2,n);return(0,x.jsxs)(h,{kind:`component`,route:`/components/wizard-form`,description:`Пошаговые формы WizardForm и MultiStepForm: индикатор шагов с нейтральным выделением, блокировка «Далее» при ready=false, возврат «Назад» и однократный вызов onFinish по кнопке «Готово».`,usage:(0,x.jsx)(g,{use:[`Настройка нового рабочего пространства или многоэтапная форма с проверкой готовности каждого шага.`,`Передавайте ready={false}, пока обязательные поля текущего шага не заполнены.`,`Используйте MultiStepForm или WizardForm в управляемом режиме с onStepChange и onFinish.`],avoid:[{text:`Простая одноэкранная форма из нескольких секций.`,instead:{label:`Form`,href:`/components/form-structure`}}]}),example:(0,x.jsx)(u,{layout:`block`,code:`<WizardForm
  steps={[
    { key: "workspace", title: "Пространство", description: "Название и регион" },
    { key: "done", title: "Запуск", description: "Создание проекта" },
  ]}
  step={0}
  ready
  onStepChange={() => {}}
  onFinish={() => {}}
/>`,children:(0,x.jsx)(a,{steps:[{key:`workspace`,title:`Пространство`,description:`Название и регион`},{key:`done`,title:`Запуск`,description:`Создание проекта`}],step:0,ready:!0,onStepChange:()=>{},onFinish:()=>{},children:(0,x.jsx)(l,{tone:`muted`,children:`Заполни параметры первого шага и переходи к запуску.`})})}),imports:(0,x.jsx)(_,{from:`@chucky23/design-system/react`,names:[`WizardForm`,`MultiStepForm`,`canAdvanceWizardStep`,`FormField`,`Input`,`Button`]}),api:(0,x.jsx)(f,{items:[{name:`WizardForm / MultiStepForm`,props:[{name:`steps`,type:`readonly WizardStep[]`,required:!0,description:`Список шагов (минимум два шага).`},{name:`step`,type:`number`,description:`Текущий индекс шага (0-based) в управляемом режиме.`},{name:`ready`,type:`boolean`,defaultValue:`true`,description:`Разрешает переход «Далее» или завершение «Готово».`},{name:`onStepChange`,type:`(nextStep: number) => void`,description:`Вызывается при переходе «Далее» или возврате «Назад».`},{name:`onFinish`,type:`() => void`,description:`Вызывается один раз по кнопке «Готово» на последнем шаге.`}]}]}),related:(0,x.jsx)(m,{links:[{href:`/components/form-structure`,label:`Form`,description:`Секции, поля, FieldArray, DirtyIndicator и FormActions.`}]}),children:[(0,x.jsx)(d,{id:`wizard-form`,label:`Пошаговый мастер (WizardForm)`,description:`Активный шаг выделяется нейтральной поверхностью --selected и рамкой --border-strong без теней. При ready=false кнопка «Далее» отключена.`,children:(0,x.jsx)(u,{code:S,gpuiCode:w,layout:`block`,children:(0,x.jsxs)(p,{gap:`sm`,children:[(0,x.jsxs)(y,{gap:`sm`,align:`center`,wrap:!0,children:[(0,x.jsx)(r,{type:`button`,size:`sm`,variant:`outline`,"data-testid":`wizard-toggle-ready`,onClick:()=>T(e=>!e),children:n?`Снять готовность`:`Отметить шаг готовым`}),(0,x.jsxs)(l,{tone:`muted`,"data-testid":`wizard-status`,children:[`Шаг `,e+1,` из 2 · `,P?`переход доступен`:n?`готов к завершению`:`нужно заполнить поле`,O>0?` · завершено: ${O}`:``]})]}),(0,x.jsx)(a,{steps:[{key:`profile`,title:`Профиль`,description:`Заполните название или переключите готовность шага.`},{key:`confirm`,title:`Подтверждение`,description:`Проверьте данные и нажмите «Готово».`}],step:e,ready:n,onStepChange:t,onFinish:()=>k(e=>e+1),children:e===0?(0,x.jsx)(c,{label:`Название пространства`,htmlFor:`wiz-name`,children:(0,x.jsx)(i,{id:`wiz-name`,className:v({kind:`key-long`}),value:E,onChange:e=>{let t=e.target.value;D(t),T(t.trim().length>0)},placeholder:`Anikin Lab`})}):(0,x.jsxs)(l,{tone:`muted`,children:[`Пространство: `,E||`Без названия`,` — готово к созданию.`]})})]})})}),(0,x.jsx)(d,{id:`multi-step-form`,label:`Многошаговая форма (MultiStepForm)`,description:`Обёртка поверх WizardForm с общим контрактом шагов, возврата и завершения.`,children:(0,x.jsx)(u,{code:C,layout:`block`,children:(0,x.jsxs)(p,{gap:`sm`,children:[(0,x.jsx)(o,{steps:[{key:`basics`,title:`Основные данные`,description:`Параметры проекта`},{key:`review`,title:`Проверка`,description:`Итоговая сводка`}],step:A,ready:!0,onStepChange:j,onFinish:()=>N(e=>e+1),children:(0,x.jsxs)(l,{tone:`muted`,children:[`Содержимое шага `,A+1]})}),(0,x.jsxs)(l,{tone:`muted`,"data-testid":`multistep-status`,children:[`Шаг `,A+1,` из 2`,M>0?` · завершено: ${M}`:``]})]})})})]})}export{T as default};