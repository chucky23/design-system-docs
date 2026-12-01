import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Yr as r,ir as i}from"./chunk-PZGEDZXQ-q0OQ8wnO.js";import{Ns as a,bS as o,lf as s,tS as c}from"./chunk-AOYWLETM-D1gMLydD.js";import{$ as l,Fa as u,Fi as d,Kr as f,On as p,ci as m,ha as h,lr as g,os as _,ri as v,ta as y}from"./index-Dfj1zuQd.js";var b=e(t(),1),x=n(),S=`<WizardForm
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
);`;function T(){let[e,t]=(0,b.useState)(0),[n,T]=(0,b.useState)(!1),[E,D]=(0,b.useState)(``),[O,k]=(0,b.useState)(0),[A,j]=(0,b.useState)(0),[M,N]=(0,b.useState)(!1),[P,F]=(0,b.useState)(0),[I,L]=(0,b.useState)(0),R=o(A,2,M);return(0,x.jsxs)(f,{kind:`component`,route:`/components/wizard-form`,description:`Пошаговые формы WizardForm и MultiStepForm: индикатор шагов с нейтральным выделением, блокировка «Далее» при ready=false, возврат «Назад» и однократный вызов onFinish по кнопке «Готово».`,usage:(0,x.jsx)(u,{use:[`Настройка нового рабочего пространства или многоэтапная форма с проверкой готовности каждого шага.`,`Передавайте ready={false}, пока обязательные поля текущего шага не заполнены.`,`Используйте MultiStepForm или WizardForm в управляемом режиме с onStepChange и onFinish.`],avoid:[{text:`Простая одноэкранная форма из нескольких секций`,instead:{label:`Form`,href:`/components/form-structure`}}]}),example:(0,x.jsx)(p,{code:S,gpuiCode:w,layout:`block`,children:(0,x.jsxs)(y,{gap:`sm`,children:[(0,x.jsxs)(m,{gap:`sm`,align:`center`,wrap:!0,children:[(0,x.jsx)(r,{type:`button`,size:`sm`,variant:`outline`,"data-testid":`wizard-toggle-ready`,onClick:()=>T(e=>!e),children:n?`Снять готовность`:`Отметить шаг готовым`}),(0,x.jsxs)(h,{tone:`muted`,"data-testid":`wizard-status`,children:[`Шаг `,e+1,` из 2 · `,n?`готов к переходу`:`нужно заполнить поле`,O>0?` · завершено: ${O}`:``]})]}),(0,x.jsx)(c,{steps:[{key:`profile`,title:`Профиль`,description:`Заполните название или переключите готовность шага.`},{key:`confirm`,title:`Подтверждение`,description:`Проверьте данные и нажмите «Готово».`}],step:e,ready:n,onStepChange:t,onFinish:()=>k(e=>e+1),children:e===0?(0,x.jsx)(a,{label:`Название пространства`,htmlFor:`wiz-name`,children:(0,x.jsx)(i,{id:`wiz-name`,className:_({kind:`key-long`}),value:E,onChange:e=>{let t=e.target.value;D(t),T(t.trim().length>0)},placeholder:`Anikin Lab`})}):(0,x.jsxs)(h,{tone:`muted`,children:[`Пространство: `,E||`Без названия`,` — готово к созданию.`]})})]})}),imports:(0,x.jsx)(g,{from:`@chucky23/design-system/react`,names:[`WizardForm`,`MultiStepForm`,`canAdvanceWizardStep`,`FormField`,`Input`,`Button`]}),api:(0,x.jsx)(l,{items:[{name:`WizardForm / MultiStepForm`,props:[{name:`steps`,type:`readonly WizardStep[]`,required:!0,description:`Список шагов (минимум два шага).`},{name:`step`,type:`number`,description:`Текущий индекс шага (0-based) в управляемом режиме.`},{name:`ready`,type:`boolean`,defaultValue:`true`,description:`Разрешает переход «Далее» или завершение «Готово».`},{name:`onStepChange`,type:`(nextStep: number) => void`,description:`Вызывается при переходе «Далее» или возврате «Назад».`},{name:`onFinish`,type:`() => void`,description:`Вызывается один раз по кнопке «Готово» на последнем шаге.`}]}]}),related:(0,x.jsx)(v,{links:[{href:`/components/form-structure`,label:`Form`,description:`Секции, поля, FieldArray, DirtyIndicator и FormActions.`}]}),children:[(0,x.jsx)(d,{id:`wizard-form`,label:`Пошаговый мастер (WizardForm)`,description:`Активный шаг выделяется нейтральной поверхностью --selected и рамкой --border-strong без теней. При ready=false кнопка «Далее» отключена.`,children:(0,x.jsx)(p,{code:S,layout:`block`,children:(0,x.jsxs)(y,{gap:`sm`,children:[(0,x.jsxs)(m,{gap:`sm`,align:`center`,wrap:!0,children:[(0,x.jsx)(r,{type:`button`,size:`sm`,variant:`outline`,onClick:()=>N(e=>!e),children:M?`Заблокировать переход`:`Разрешить переход`}),(0,x.jsx)(h,{tone:`muted`,children:R?`Переход к следующему шагу доступен`:`Переход заблокирован до готовности`})]}),(0,x.jsx)(c,{steps:[{key:`access`,title:`Доступ`,description:`Проверка обязательных параметров.`},{key:`done`,title:`Завершение`,description:`Подтверждение запуска.`}],step:A,ready:M,onStepChange:j,onFinish:()=>j(0),children:(0,x.jsx)(h,{tone:`muted`,children:A===0?`Переключите готовность, чтобы активировать кнопку «Далее».`:`Все шаги пройдены.`})})]})})}),(0,x.jsx)(d,{id:`multi-step-form`,label:`Многошаговая форма (MultiStepForm)`,description:`Обёртка поверх WizardForm с общим контрактом шагов, возврата и завершения.`,children:(0,x.jsx)(p,{code:C,layout:`block`,children:(0,x.jsxs)(y,{gap:`sm`,children:[(0,x.jsx)(s,{steps:[{key:`basics`,title:`Основные данные`,description:`Параметры проекта`},{key:`review`,title:`Проверка`,description:`Итоговая сводка`}],step:P,ready:!0,onStepChange:F,onFinish:()=>L(e=>e+1),children:(0,x.jsxs)(h,{tone:`muted`,children:[`Содержимое шага `,P+1]})}),(0,x.jsxs)(h,{tone:`muted`,"data-testid":`multistep-status`,children:[`Шаг `,P+1,` из 2`,I>0?` · завершено: ${I}`:``]})]})})})]})}export{T as default};